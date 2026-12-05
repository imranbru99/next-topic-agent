import Link from "next/link";
import { dayOffset, formatIsoDate, offsetLabel } from "@/lib/dates";
import { isBeforeToday } from "@/lib/dates";
import { listSyllabi } from "@/lib/records";
import { requireUser } from "@/server/session";

export default async function SkippedPage() {
  const user = await requireUser();
  const rows = await listSyllabi(user);
  const skipped = rows.flatMap((syllabus) =>
    syllabus.topics.filter((topic) => isBeforeToday(topic.dueOn)).map((topic) => ({ syllabus, topic })),
  );
  return (
    <>
      <h1>Skipped</h1>
      <p>These due dates are before today. NEXT_DUE will not file them.</p>
      <div className="table-wrap">
        <table className="grid-table">
          <thead>
            <tr>
              <th>Topic</th>
              <th>Syllabus</th>
              <th>Due</th>
            </tr>
          </thead>
          <tbody>
            {skipped.map((row) => (
              <tr key={row.topic.id}>
                <td>{row.topic.title}</td>
                <td>
                  <Link href={`/syllabi/${row.syllabus.id}`}>{row.syllabus.title}</Link>
                </td>
                <td>
                  {formatIsoDate(row.topic.dueOn)} ({offsetLabel(dayOffset(row.topic.dueOn))})
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {skipped.length === 0 ? <p className="muted">No past due dates on the syllabi you can see.</p> : null}
    </>
  );
}
