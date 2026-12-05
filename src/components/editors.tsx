import { ActionForm } from "@/components/forms";
import type { PersonOption, FormState } from "@/lib/types";
import { formatIsoDate } from "@/lib/dates";
import { saveSyllabus, saveTopic } from "@/server/syllabus-actions";

export function SyllabusForm({
  syllabus,
  people,
}: {
  syllabus?: { id: string; title: string; course: string; room: string; note: string; ownerId: string };
  people: PersonOption[] | null;
}) {
  return (
    <ActionForm action={saveSyllabus}>
      {syllabus ? <input type="hidden" name="id" value={syllabus.id} /> : null}
      <label>
        Title
        <input name="title" required minLength={2} maxLength={80} defaultValue={syllabus?.title || ""} />
      </label>
      <label>
        Course
        <input name="course" required minLength={2} maxLength={80} defaultValue={syllabus?.course || ""} />
      </label>
      <label>
        Room
        <input name="room" maxLength={80} defaultValue={syllabus?.room || ""} />
      </label>
      <label>
        Note
        <textarea name="note" maxLength={500} defaultValue={syllabus?.note || ""} />
      </label>
      {people ? (
        <label>
          Owner
          <select name="ownerId" defaultValue={syllabus?.ownerId || people[0]?.id}>
            {people.map((person) => (
              <option key={person.id} value={person.id}>
                {person.name} ({person.email})
              </option>
            ))}
          </select>
        </label>
      ) : null}
      <button className="btn btn-ink" type="submit">
        {syllabus ? "Save syllabus" : "Create syllabus"}
      </button>
    </ActionForm>
  );
}

export function TopicForm({
  syllabusId,
  topic,
}: {
  syllabusId: string;
  topic?: { id: string; title: string; dueOn: Date; detail: string };
}) {
  return (
    <ActionForm action={saveTopic as (prev: FormState, formData: FormData) => Promise<FormState>}>
      <input type="hidden" name="syllabusId" value={syllabusId} />
      {topic ? <input type="hidden" name="id" value={topic.id} /> : null}
      <label>
        Topic
        <input name="title" required minLength={2} maxLength={80} defaultValue={topic?.title || ""} />
      </label>
      <label>
        Due date
        <input name="dueOn" type="date" required defaultValue={topic ? formatIsoDate(topic.dueOn) : ""} />
      </label>
      <label>
        Detail
        <textarea name="detail" maxLength={400} defaultValue={topic?.detail || ""} />
      </label>
      <button className="btn btn-ink" type="submit">
        {topic ? "Save topic" : "Add topic"}
      </button>
    </ActionForm>
  );
}
