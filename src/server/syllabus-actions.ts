"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { canWriteSyllabus } from "@/lib/access";
import { writeAudit } from "@/lib/audit";
import { prisma } from "@/lib/db";
import { noteHeld } from "@/lib/guard";
import { enqueueNextDue, processDueJobs } from "@/lib/jobs";
import { can } from "@/lib/permissions";
import type { FormState } from "@/lib/types";
import { cleanText, parseDue } from "@/lib/validators";
import { requireUser } from "@/server/session";

function refresh(path: string) {
  revalidatePath(path);
  revalidatePath("/desk");
  revalidatePath("/syllabi");
  revalidatePath("/topics");
  revalidatePath("/filed");
  revalidatePath("/skipped");
  revalidatePath("/grid");
  revalidatePath("/admin");
  revalidatePath("/admin/syllabi");
  revalidatePath("/admin/topics");
}

async function clearFiled(syllabusId: string) {
  await prisma.syllabus.update({
    where: { id: syllabusId },
    data: { filedTopic: "", filedDueOn: null, filedAt: null },
  });
}

export async function saveSyllabus(_prev: FormState, formData: FormData): Promise<FormState> {
  const actor = await requireUser();
  const id = String(formData.get("id") || "");
  const title = cleanText(formData.get("title"), 80);
  const course = cleanText(formData.get("course"), 80);
  const room = cleanText(formData.get("room"), 80);
  const note = cleanText(formData.get("note"), 500);
  if (title.length < 2) return { error: "Name the syllabus with at least two characters." };
  if (course.length < 2) return { error: "Name the course." };
  if (noteHeld(note) || noteHeld(title)) {
    await writeAudit(actor.id, "syllabus.hold", "Syllabus", id || null, "A note was not stored and was not shown.");
    redirect("/held");
  }

  if (id) {
    const existing = await prisma.syllabus.findUnique({ where: { id } });
    if (!existing || !canWriteSyllabus(actor, existing.ownerId)) {
      return { error: "That syllabus is not on your desk." };
    }
    let ownerId = existing.ownerId;
    if (can(actor, "syllabi.write.all")) {
      const requested = String(formData.get("ownerId") || existing.ownerId);
      const owner = await prisma.user.findUnique({ where: { id: requested } });
      if (!owner || !owner.active) return { error: "Choose an active owner." };
      ownerId = owner.id;
    }
    await prisma.syllabus.update({
      where: { id },
      data: { title, course, room, note, ownerId },
    });
    await writeAudit(actor.id, "syllabus.update", "Syllabus", id, `Updated “${title}”.`);
    refresh(`/syllabi/${id}`);
    redirect(`/syllabi/${id}?saved=1`);
  }

  if (!can(actor, "syllabi.write.own") && !can(actor, "syllabi.write.all")) redirect("/forbidden");
  let ownerId = actor.id;
  if (can(actor, "syllabi.write.all")) {
    const requested = String(formData.get("ownerId") || actor.id);
    const owner = await prisma.user.findUnique({ where: { id: requested } });
    if (!owner || !owner.active) return { error: "Choose an active owner." };
    ownerId = owner.id;
  }
  const created = await prisma.syllabus.create({
    data: { title, course, room, note, ownerId, enteredById: actor.id },
  });
  await writeAudit(actor.id, "syllabus.create", "Syllabus", created.id, `Opened “${title}”.`);
  refresh(`/syllabi/${created.id}`);
  redirect(`/syllabi/${created.id}?saved=1`);
}

export async function removeSyllabus(formData: FormData) {
  const actor = await requireUser();
  const id = String(formData.get("id") || "");
  if (formData.get("confirm") !== "on") redirect(`/syllabi/${id}?error=confirm`);
  const existing = await prisma.syllabus.findUnique({ where: { id } });
  if (!existing || !canWriteSyllabus(actor, existing.ownerId)) redirect("/forbidden");
  await prisma.syllabus.delete({ where: { id } });
  await writeAudit(actor.id, "syllabus.delete", "Syllabus", id, `Removed “${existing.title}”.`);
  refresh("/syllabi");
  redirect("/syllabi?saved=1");
}

export async function saveTopic(_prev: FormState, formData: FormData): Promise<FormState> {
  const actor = await requireUser();
  const id = String(formData.get("id") || "");
  const syllabusId = String(formData.get("syllabusId") || "");
  const title = cleanText(formData.get("title"), 80);
  const detail = cleanText(formData.get("detail"), 400);
  const dueOn = parseDue(formData.get("dueOn"));
  if (title.length < 2) return { error: "Name the topic with at least two characters." };
  if (!dueOn) return { error: "Enter the due date as a calendar day." };
  if (noteHeld(detail) || noteHeld(title)) {
    await writeAudit(actor.id, "topic.hold", "Topic", id || null, "A note was not stored and was not shown.");
    redirect("/held");
  }

  const syllabus = await prisma.syllabus.findUnique({ where: { id: syllabusId }, include: { topics: true } });
  if (!syllabus || !canWriteSyllabus(actor, syllabus.ownerId)) {
    return { error: "That syllabus is not on your desk." };
  }
  const clash = syllabus.topics.find(
    (topic) => topic.title.toLowerCase() === title.toLowerCase() && topic.id !== id,
  );
  if (clash) return { error: "That syllabus already has a topic with this name." };

  if (id) {
    const topic = syllabus.topics.find((row) => row.id === id);
    if (!topic) return { error: "That topic is no longer on the syllabus." };
    await prisma.topic.update({ where: { id }, data: { title, detail, dueOn } });
    await clearFiled(syllabusId);
    await enqueueNextDue(syllabusId, actor.id);
    await writeAudit(actor.id, "topic.update", "Topic", id, `Updated ${title} on “${syllabus.title}”. Filed topic cleared.`);
    refresh(`/syllabi/${syllabusId}`);
    redirect(`/syllabi/${syllabusId}?saved=1`);
  }

  const created = await prisma.topic.create({
    data: { syllabusId, title, detail, dueOn },
  });
  await clearFiled(syllabusId);
  await enqueueNextDue(syllabusId, actor.id);
  await writeAudit(actor.id, "topic.create", "Topic", created.id, `Added ${title} to “${syllabus.title}”. Filed topic cleared.`);
  refresh(`/syllabi/${syllabusId}`);
  redirect(`/syllabi/${syllabusId}?saved=1`);
}

export async function removeTopic(formData: FormData) {
  const actor = await requireUser();
  const id = String(formData.get("id") || "");
  const topic = await prisma.topic.findUnique({ where: { id }, include: { syllabus: true } });
  if (!topic || !canWriteSyllabus(actor, topic.syllabus.ownerId)) redirect("/forbidden");
  if (formData.get("confirm") !== "on") redirect(`/syllabi/${topic.syllabusId}/topics/${id}/edit?error=confirm`);
  await prisma.topic.delete({ where: { id } });
  await clearFiled(topic.syllabusId);
  await enqueueNextDue(topic.syllabusId, actor.id);
  await writeAudit(actor.id, "topic.delete", "Topic", id, `Removed ${topic.title}. Filed topic cleared.`);
  refresh(`/syllabi/${topic.syllabusId}`);
  redirect(`/syllabi/${topic.syllabusId}?saved=1`);
}

export async function fileSyllabusNow(formData: FormData) {
  const actor = await requireUser();
  const syllabusId = String(formData.get("syllabusId") || "");
  const syllabus = await prisma.syllabus.findUnique({ where: { id: syllabusId } });
  if (!syllabus || !canWriteSyllabus(actor, syllabus.ownerId)) redirect("/forbidden");
  const created = await enqueueNextDue(syllabusId, actor.id);
  let jobId = created?.id ?? "";
  if (!jobId) {
    const pending = await prisma.job.findMany({ where: { type: "NEXT_DUE", status: "pending" } });
    jobId =
      pending.find((job) => {
        try {
          return (JSON.parse(job.payload) as { syllabusId?: string }).syllabusId === syllabusId;
        } catch {
          return false;
        }
      })?.id ?? "";
  }
  if (jobId) await processDueJobs(new Date(), jobId);
  await writeAudit(actor.id, "job.file", "Syllabus", syllabusId, `Ran NEXT_DUE for “${syllabus.title}”.`);
  refresh(`/syllabi/${syllabusId}`);
  revalidatePath("/admin/jobs");
  revalidatePath("/notifications");
  redirect(`/syllabi/${syllabusId}?saved=1`);
}
