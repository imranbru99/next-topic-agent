import Link from "next/link";
import { StandingPill } from "@/components/bits";
import { formatIsoDate } from "@/lib/dates";
import { topicStanding } from "@/lib/next-due";
import { listSyllabi } from "@/lib/records";
import { requireUser } from "@/server/session";

export default async function ExportPage() {
  const user = await requireUser();
  const rows = await listSyllabi(user);
  return (
    <>
      <div className="row-actions">
        <h1>CSV</h1>
        <Link className="btn btn-ink" href="/api/syllabi/export">
          Download CSV
        </Link>
      </div>
      <p>The file lists every topic you can see, with its standing and the filed topic on that syllabus.</p>
      <div className="table-wrap">
        <table className="grid-table">
          <thead>
            <tr>
              <th>Syllabus</th>
              <th>Topic</th>
              <th>Due</th>
              <th>Standing</th>
              <th>Filed topic</th>
            </tr>
          </thead>
          <tbody>
            {rows.flatMap((syllabus) =>
              syllabus.topics.map((topic) => {
                const standing = topicStanding(topic, syllabus);
                return (
                  <tr key={topic.id} className={standing === "filed" ? "row-next" : undefined}>
                    <td>{syllabus.title}</td>
                    <td>{topic.title}</td>
                    <td>{formatIsoDate(topic.dueOn)}</td>
                    <td>
                      <StandingPill standing={standing} />
                    </td>
                    <td>{syllabus.filedTopic}</td>
                  </tr>
                );
              }),
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}
