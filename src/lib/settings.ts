import { prisma } from "@/lib/db";
import { PRODUCT } from "@/lib/next-due";

export async function getSetting(key: string, fallback = "") {
  const row = await prisma.setting.findUnique({ where: { key } });
  return row?.value ?? fallback;
}

export async function dueEnabled() {
  return (await getSetting("dueEnabled", "true")) === "true";
}

export async function publicBrand() {
  const [companyName, supportEmail, deskName] = await Promise.all([
    getSetting("companyName", PRODUCT),
    getSetting("supportEmail", "hello@nexttopic.test"),
    getSetting("deskName", "Grid desk"),
  ]);
  return { companyName, supportEmail, deskName };
}
