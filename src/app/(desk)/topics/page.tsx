import Link from "next/link";
import { StandingPill } from "@/components/bits";
import { dayOffset, formatIsoDate, offsetLabel } from "@/lib/dates";
import { topicStanding, type Standing } from "@/lib/next-due";
import { listSyllabi, matchesQuery } from "@/lib/records";
import { one } from "@/lib/types";
import { requireUser } from "@/server/session";

export default async function TopicsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; standing?: string }>;
}) {
  const query = await searchParams;
  const user = await requireUser();
  const q = one(query.q).trim();
  const standingFilter = one(query.standing);
  const rows = (await listSyllabi(user)).filter((row) => matchesQuery(row, q));
  const topics = rows.flatMap((syllabus) =>
    syllabus.topics.map((topic) => ({
      syllabus,
      topic,
      standing: topicStanding(topic, syllabus),
    })),
  );
  const visible = topics.filter((row) => !standingFilter || row.standing === standingFilter);
  return (
    <>
      <h1>Topics</h1>
      <form className="filters" method="get">
        <label>
          Search
          <input name="q" defaultValue={q} />
        </label>
        <label>
          Standing
          <select name="standing" defaultValue={standingFilter}>
            <option value="">All</option>
            <option value="filed">Filed</option>
            <option value="skipped">Skipped</option>
            <option value="later">Later</option>
          </select>
        </label>
        <button className="btn btn-ghost" type="submit">
          Filter
        </button>
      </form>
      <div className="table-wrap">
        <table className="grid-table">
          <thead>
            <tr>
              <th>Topic</th>
              <th>Syllabus</th>
              <th>Due</th>
              <th>Standing</th>
            </tr>
          </thead>
          <tbody>
            {visible.map((row) => (
              <tr key={row.topic.id} className={row.standing === "filed" ? "row-next" : undefined}>
                <td>
                  <Link href={`/syllabi/${row.syllabus.id}/topics/${row.topic.id}/edit`}>{row.topic.title}</Link>
                </td>
                <td>
                  <Link href={`/syllabi/${row.syllabus.id}`}>{row.syllabus.title}</Link>
                </td>
                <td>
                  {formatIsoDate(row.topic.dueOn)} ({offsetLabel(dayOffset(row.topic.dueOn))})
                </td>
                <td>
                  <StandingPill standing={row.standing as Standing} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {visible.length === 0 ? <p className="muted">No topics in this filter.</p> : null}
    </>
  );
}
