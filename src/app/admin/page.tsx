import Link from "next/link";
import { prisma } from "@/lib/db";
import { dueEnabled } from "@/lib/settings";

export default async function AdminHome() {
  const [syllabi, topics, people, pending, messages, enabled, filed] = await Promise.all([
    prisma.syllabus.count(),
    prisma.topic.count(),
    prisma.user.count(),
    prisma.job.count({ where: { status: "pending" } }),
    prisma.contactMessage.count(),
    dueEnabled(),
    prisma.syllabus.findMany({ where: { filedTopic: { not: "" } }, select: { title: true, filedTopic: true } }),
  ]);
  return (
    <>
      <h1>Office</h1>
      <p>{enabled ? "dueEnabled is on." : "dueEnabled is off. NEXT_DUE will not rewrite filed topics."}</p>
      <div className="stats">
        <article className="card stat">
          <span className="muted">Syllabi</span>
          <strong>{syllabi}</strong>
        </article>
        <article className="card stat">
          <span className="muted">Topics</span>
          <strong>{topics}</strong>
        </article>
        <article className="card stat">
          <span className="muted">People</span>
          <strong>{people}</strong>
        </article>
        <article className="card stat">
          <span className="muted">Jobs waiting</span>
          <strong>{pending}</strong>
        </article>
        <article className="card stat">
          <span className="muted">Messages</span>
          <strong>{messages}</strong>
        </article>
      </div>
      <section className="card">
        <h2>Filed topics</h2>
        {filed.length === 0 ? <p>None filed.</p> : null}
        <ul className="clean">
          {filed.map((row) => (
            <li key={row.title}>
              {row.title}: <span className="filed-name">{row.filedTopic}</span>
            </li>
          ))}
        </ul>
        <p>
          <Link href="/admin/jobs">Run the job queue</Link>
        </p>
      </section>
    </>
  );
}
