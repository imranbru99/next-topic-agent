import Link from "next/link";
import { TopicTable } from "@/components/topic-table";
import { dayOffset, formatIsoDate, offsetLabel } from "@/lib/dates";
import { listSyllabi } from "@/lib/records";
import { dueEnabled } from "@/lib/settings";
import { requireUser } from "@/server/session";

export default async function DeskPage() {
  const user = await requireUser();
  const [rows, enabled] = await Promise.all([listSyllabi(user), dueEnabled()]);
  const filed = rows.filter((row) => row.filedTopic);
  return (
    <>
      <p className="kicker">Today</p>
      <h1>{user.name.split(" ")[0]}’s grid</h1>
      <p>
        {enabled
          ? "dueEnabled is on. NEXT_DUE will write the filed topic."
          : "dueEnabled is off. NEXT_DUE will leave the filed topic unchanged."}
      </p>
      <div className="stats">
        <article className="card stat">
          <span className="muted">Syllabi</span>
          <strong>{rows.length}</strong>
        </article>
        <article className="card stat">
          <span className="muted">Filed</span>
          <strong>{filed.length}</strong>
        </article>
        <article className="card stat">
          <span className="muted">Topics</span>
          <strong>{rows.reduce((sum, row) => sum + row.topics.length, 0)}</strong>
        </article>
      </div>
      {rows.length === 0 ? (
        <p>
          No syllabus yet. <Link href="/syllabi/new">Open one</Link> and add topics with due dates.
        </p>
      ) : (
        rows.map((row) => (
          <section key={row.id} className="stack">
            <div className="row-actions">
              <h2 style={{ margin: 0 }}>
                <Link href={`/syllabi/${row.id}`}>{row.title}</Link>
              </h2>
              <span className="muted">
                {row.course}
                {row.room ? ` · ${row.room}` : ""}
              </span>
            </div>
            {row.filedTopic ? (
              <p>
                Filed topic <span className="filed-name">{row.filedTopic}</span>
                {row.filedDueOn ? (
                  <span className="muted">
                    {" "}
                    {formatIsoDate(row.filedDueOn)} ({offsetLabel(dayOffset(row.filedDueOn))})
                  </span>
                ) : null}
              </p>
            ) : (
              <p className="muted">No topic is filed yet. Run NEXT_DUE on the syllabus.</p>
            )}
            <TopicTable syllabus={row} />
          </section>
        ))
      )}
    </>
  );
}
