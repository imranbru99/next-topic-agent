import type { Prisma } from "@prisma/client";
import { canReadSyllabus } from "@/lib/access";
import { prisma } from "@/lib/db";
import { can } from "@/lib/permissions";
import type { SessionUser } from "@/lib/types";

export const syllabusInclude = {
  owner: true,
  enteredBy: true,
  topics: { orderBy: [{ dueOn: "asc" as const }, { title: "asc" as const }] },
} satisfies Prisma.SyllabusInclude;

export type SyllabusRecord = Prisma.SyllabusGetPayload<{ include: typeof syllabusInclude }>;

export function syllabusWhere(user: SessionUser): Prisma.SyllabusWhereInput {
  if (can(user, "syllabi.read.all")) return {};
  return { ownerId: user.id };
}

export async function listSyllabi(user: SessionUser) {
  return prisma.syllabus.findMany({
    where: syllabusWhere(user),
    include: syllabusInclude,
    orderBy: [{ title: "asc" }],
  });
}

export async function getSyllabus(user: SessionUser, id: string) {
  const row = await prisma.syllabus.findUnique({ where: { id }, include: syllabusInclude });
  if (!row) return null;
  if (!canReadSyllabus(user, row.ownerId)) return null;
  return row;
}

export async function listPeople() {
  return prisma.user.findMany({
    where: { active: true },
    select: { id: true, name: true, email: true },
    orderBy: { name: "asc" },
  });
}

export function matchesQuery(row: SyllabusRecord, query: string) {
  if (!query) return true;
  const hay = [row.title, row.course, row.room, row.owner.name, row.owner.email, row.filedTopic, ...row.topics.map((topic) => topic.title)]
    .join(" ")
    .toLowerCase();
  return hay.includes(query.toLowerCase());
}
