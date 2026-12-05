import Link from "next/link";
import { TopicTable } from "@/components/topic-table";
import { listSyllabi } from "@/lib/records";
import { requireUser } from "@/server/session";

export default async function FiledPage() {
  const user = await requireUser();
  const rows = (await listSyllabi(user)).filter((row) => row.filedTopic);
  return (
    <>
      <h1>Filed row</h1>
      <p>Each syllabus highlights one row: the topic NEXT_DUE filed.</p>
      {rows.length === 0 ? <p className="muted">Nothing is filed yet.</p> : null}
      {rows.map((row) => (
        <section key={row.id} className="stack">
          <h2>
            <Link href={`/syllabi/${row.id}`}>{row.title}</Link>
          </h2>
          <p>
            Filed topic <span className="filed-name">{row.filedTopic}</span>
          </p>
          <TopicTable syllabus={row} />
        </section>
      ))}
    </>
  );
}
