import { writeAudit } from "@/lib/audit";
import { sameUtcDay } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { describeFiling, splitTopics } from "@/lib/next-due";
import { dueEnabled } from "@/lib/settings";

export function parseNextPayload(payload: string) {
  let parsed: { syllabusId?: string };
  try {
    parsed = JSON.parse(payload) as { syllabusId?: string };
  } catch {
    throw new Error("Job payload is not valid JSON.");
  }
  if (!parsed.syllabusId || typeof parsed.syllabusId !== "string") {
    throw new Error("Job payload is missing syllabusId.");
  }
  return { syllabusId: parsed.syllabusId };
}

export async function applyNextDue(syllabusId: string, actorId: string | null, today = new Date()) {
  const syllabus = await prisma.syllabus.findUnique({
    where: { id: syllabusId },
    include: { owner: true, topics: true },
  });
  if (!syllabus) throw new Error("That syllabus is no longer on the desk.");

  const parts = splitTopics(syllabus.topics, today);
  const enabled = await dueEnabled();
  const detail = describeFiling({
    email: syllabus.owner.email,
    title: syllabus.title,
    skipped: parts.skipped.map((topic) => topic.title),
    filed: enabled ? (parts.filed?.title ?? null) : null,
    later: parts.later.map((topic) => topic.title),
    enabled,
  });

  if (!enabled) {
    await writeAudit(actorId, "nextdue.skip", "Syllabus", syllabusId, detail);
    return detail;
  }

  const nextTitle = parts.filed?.title ?? "";
  const nextDue = parts.filed?.dueOn ?? null;
  const sameDue =
    (!syllabus.filedDueOn && !nextDue) ||
    (syllabus.filedDueOn && nextDue && sameUtcDay(syllabus.filedDueOn, nextDue));
  const changed = syllabus.filedTopic !== nextTitle || !sameDue;

  await prisma.syllabus.update({
    where: { id: syllabusId },
    data: {
      filedTopic: nextTitle,
      filedDueOn: nextDue,
      filedAt: new Date(),
    },
  });
  await writeAudit(actorId, "nextdue.write", "Syllabus", syllabusId, detail);

  if (changed && nextTitle && syllabus.owner.notifyOnFile && syllabus.owner.active) {
    await prisma.notification.create({
      data: {
        userId: syllabus.ownerId,
        title: "Next topic filed",
        body: `${syllabus.title}: ${nextTitle}`,
      },
    });
  }

  return detail;
}
