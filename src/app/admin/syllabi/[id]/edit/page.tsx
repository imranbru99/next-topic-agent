import { notFound } from "next/navigation";
import { SyllabusForm } from "@/components/editors";
import { prisma } from "@/lib/db";
import { listPeople } from "@/lib/records";
import { requirePermission } from "@/server/session";

export default async function AdminEditSyllabusPage({ params }: { params: Promise<{ id: string }> }) {
  await requirePermission("syllabi.write.all");
  const { id } = await params;
  const syllabus = await prisma.syllabus.findUnique({ where: { id } });
  if (!syllabus) notFound();
  const people = await listPeople();
  return (
    <>
      <h1>Edit {syllabus.title}</h1>
      <SyllabusForm syllabus={syllabus} people={people} />
    </>
  );
}
