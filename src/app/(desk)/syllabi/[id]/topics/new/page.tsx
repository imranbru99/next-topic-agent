import { notFound } from "next/navigation";
import { TopicForm } from "@/components/editors";
import { canWriteSyllabus } from "@/lib/access";
import { getSyllabus } from "@/lib/records";
import { requireUser } from "@/server/session";

export default async function NewTopicPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const user = await requireUser();
  const syllabus = await getSyllabus(user, id);
  if (!syllabus || !canWriteSyllabus(user, syllabus.ownerId)) notFound();
  return (
    <>
      <h1>Add a topic to {syllabus.title}</h1>
      <p>Saving clears the filed topic and queues NEXT_DUE. Run the job to highlight the new next row.</p>
      <TopicForm syllabusId={syllabus.id} />
    </>
  );
}
