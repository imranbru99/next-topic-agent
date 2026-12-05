import Link from "next/link";
import { Flash } from "@/components/bits";
import { listSyllabi, matchesQuery } from "@/lib/records";
import { one } from "@/lib/types";
import { requireUser } from "@/server/session";

export default async function SyllabiPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; saved?: string; error?: string }>;
}) {
  const query = await searchParams;
  const user = await requireUser();
  const q = one(query.q).trim();
  const rows = (await listSyllabi(user)).filter((row) => matchesQuery(row, q));
  return (
    <>
      <div className="row-actions">
        <h1>Syllabi</h1>
        <Link className="btn btn-ink" href="/syllabi/new">
          New syllabus
        </Link>
      </div>
      <Flash saved={one(query.saved)} error={one(query.error)} />
      <form className="filters" method="get">
        <label>
          Search
          <input name="q" defaultValue={q} placeholder="Course, topic, or owner" />
        </label>
        <button className="btn btn-ghost" type="submit">
          Filter
        </button>
      </form>
      <div className="table-wrap">
        <table className="grid-table">
          <thead>
            <tr>
              <th>Syllabus</th>
              <th>Course</th>
              <th>Owner</th>
              <th>Filed topic</th>
              <th>Topics</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.id}>
                <td>
                  <Link href={`/syllabi/${row.id}`}>{row.title}</Link>
                </td>
                <td>{row.course}</td>
                <td>{row.owner.name}</td>
                <td>{row.filedTopic || "—"}</td>
                <td>{row.topics.length}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {rows.length === 0 ? <p className="muted">Nothing matches that filter.</p> : null}
    </>
  );
}
