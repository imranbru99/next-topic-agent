import { SyllabusForm } from "@/components/editors";
import { listPeople } from "@/lib/records";
import { can } from "@/lib/permissions";
import { requireUser } from "@/server/session";

export default async function NewSyllabusPage() {
  const user = await requireUser();
  const people = can(user, "syllabi.write.all") ? await listPeople() : null;
  return (
    <>
      <h1>New syllabus</h1>
      <p>Name the course, then add topics with due dates. NEXT_DUE files a topic only after the list exists.</p>
      <SyllabusForm people={people} />
    </>
  );
}
