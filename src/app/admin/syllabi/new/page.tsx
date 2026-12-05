import { SyllabusForm } from "@/components/editors";
import { listPeople } from "@/lib/records";
import { requirePermission } from "@/server/session";

export default async function AdminNewSyllabusPage() {
  await requirePermission("syllabi.write.all");
  const people = await listPeople();
  return (
    <>
      <h1>New syllabus</h1>
      <SyllabusForm people={people} />
    </>
  );
}
