"use server";

import { redirect } from "next/navigation";
import { writeAudit } from "@/lib/audit";
import { prisma } from "@/lib/db";
import { noteHeld } from "@/lib/guard";
import type { FormState } from "@/lib/types";
import { cleanEmail, cleanText, validEmail } from "@/lib/validators";
import { getSessionUser } from "@/server/session";

export async function sendMessage(_prev: FormState, formData: FormData): Promise<FormState> {
  const name = cleanText(formData.get("name"), 80);
  const email = cleanEmail(formData.get("email"));
  const subject = cleanText(formData.get("subject"), 140);
  const message = cleanText(formData.get("message"), 4000);
  if (name.length < 2) return { error: "Enter your name." };
  if (!validEmail(email)) return { error: "Enter a valid email." };
  if (subject.length < 3) return { error: "Add a subject." };
  if (message.length < 12) return { error: "Write a message of at least a sentence." };
  if (noteHeld(message) || noteHeld(subject)) {
    const actor = await getSessionUser();
    await writeAudit(actor?.id ?? null, "message.hold", "ContactMessage", null, "A note was not stored and was not shown.");
    redirect("/held");
  }

  const actor = await getSessionUser();
  await prisma.contactMessage.create({
    data: { name, email, subject, message, userId: actor?.id ?? null },
  });
  await writeAudit(actor?.id ?? null, "message.create", "ContactMessage", null, `Message from ${email}: ${subject}`);
  redirect("/contact?saved=1");
}
