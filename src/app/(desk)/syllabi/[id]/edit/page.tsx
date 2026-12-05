import { notFound } from "next/navigation";
import { SyllabusForm } from "@/components/editors";
import { canWriteSyllabus } from "@/lib/access";
import { listPeople, getSyllabus } from "@/lib/records";
import { can } from "@/lib/permissions";
import { requireUser } from "@/server/session";

export default async function EditSyllabusPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const user = await requireUser();
  const syllabus = await getSyllabus(user, id);
  if (!syllabus || !canWriteSyllabus(user, syllabus.ownerId)) notFound();
  const people = can(user, "syllabi.write.all") ? await listPeople() : null;
  return (
    <>
      <h1>Edit {syllabus.title}</h1>
      <SyllabusForm syllabus={syllabus} people={people} />
    </>
  );
}
