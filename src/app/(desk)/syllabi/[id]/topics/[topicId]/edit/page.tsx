import { notFound } from "next/navigation";
import { Flash } from "@/components/bits";
import { TopicForm } from "@/components/editors";
import { canWriteSyllabus } from "@/lib/access";
import { getSyllabus } from "@/lib/records";
import { one } from "@/lib/types";
import { removeTopic } from "@/server/syllabus-actions";
import { requireUser } from "@/server/session";

export default async function EditTopicPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string; topicId: string }>;
  searchParams: Promise<{ error?: string }>;
}) {
  const { id, topicId } = await params;
  const query = await searchParams;
  const user = await requireUser();
  const syllabus = await getSyllabus(user, id);
  if (!syllabus || !canWriteSyllabus(user, syllabus.ownerId)) notFound();
  const topic = syllabus.topics.find((row) => row.id === topicId);
  if (!topic) notFound();
  return (
    <>
      <h1>Edit {topic.title}</h1>
      <Flash error={one(query.error)} />
      <TopicForm syllabusId={syllabus.id} topic={topic} />
      <form action={removeTopic} className="card stack">
        <input type="hidden" name="id" value={topic.id} />
        <label className="check">
          <input type="checkbox" name="confirm" />
          Remove this topic
        </label>
        <button className="btn btn-ghost" type="submit">
          Remove topic
        </button>
      </form>
    </>
  );
}
