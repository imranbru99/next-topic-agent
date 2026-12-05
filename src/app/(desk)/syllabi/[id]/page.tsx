import Link from "next/link";
import { notFound } from "next/navigation";
import { Flash } from "@/components/bits";
import { PrintButton } from "@/components/print-button";
import { TopicTable } from "@/components/topic-table";
import { prisma } from "@/lib/db";
import { dayOffset, formatIsoDate, formatStamp, offsetLabel } from "@/lib/dates";
import { JOB_TYPE } from "@/lib/next-due";
import { getSyllabus } from "@/lib/records";
import { dueEnabled } from "@/lib/settings";
import { one } from "@/lib/types";
import { canWriteSyllabus } from "@/lib/access";
import { fileSyllabusNow, removeSyllabus } from "@/server/syllabus-actions";
import { requireUser } from "@/server/session";

export default async function SyllabusPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ saved?: string; error?: string }>;
}) {
  const { id } = await params;
  const query = await searchParams;
  const user = await requireUser();
  const syllabus = await getSyllabus(user, id);
  if (!syllabus) notFound();
  const enabled = await dueEnabled();
  const jobs = await prisma.job.findMany({
    where: { type: JOB_TYPE },
    orderBy: { createdAt: "desc" },
    take: 30,
  });
  const latest = jobs.find((job) => {
    try {
      return (JSON.parse(job.payload) as { syllabusId?: string }).syllabusId === syllabus.id;
    } catch {
      return false;
    }
  });
  const writable = canWriteSyllabus(user, syllabus.ownerId);

  return (
    <>
      <p className="kicker">{syllabus.course}</p>
      <div className="row-actions">
        <h1 style={{ margin: 0 }}>{syllabus.title}</h1>
        <PrintButton />
        {writable ? (
          <Link className="btn btn-ghost" href={`/syllabi/${syllabus.id}/edit`}>
            Edit
          </Link>
        ) : null}
        {writable ? (
          <Link className="btn btn-ghost" href={`/syllabi/${syllabus.id}/topics/new`}>
            Add topic
          </Link>
        ) : null}
      </div>
      <Flash saved={one(query.saved)} error={one(query.error)} extra={query.saved ? "The syllabus was updated." : ""} />
      <p>
        {syllabus.owner.name} · {syllabus.room || "No room"} · {enabled ? "dueEnabled is on" : "dueEnabled is off"}
      </p>
      {syllabus.note ? <p>{syllabus.note}</p> : null}
      {syllabus.filedTopic ? (
        <p>
          Filed topic <span className="filed-name">{syllabus.filedTopic}</span>
          {syllabus.filedDueOn ? (
            <span>
              {" "}
              {formatIsoDate(syllabus.filedDueOn)} ({offsetLabel(dayOffset(syllabus.filedDueOn))})
            </span>
          ) : null}
          {syllabus.filedAt ? <span className="muted"> · filed {formatStamp(syllabus.filedAt)}</span> : null}
        </p>
      ) : (
        <p>No topic is filed. Dates before today will be skipped when NEXT_DUE runs.</p>
      )}
      <TopicTable syllabus={syllabus} linkTopics={writable} />
      {writable ? (
        <form action={fileSyllabusNow}>
          <input type="hidden" name="syllabusId" value={syllabus.id} />
          <button className="btn btn-quiet" type="submit">
            Run NEXT_DUE
          </button>
        </form>
      ) : null}
      {latest ? (
        <section className="card">
          <h2>Latest job</h2>
          <p>
            {latest.status} · {formatStamp(latest.createdAt)}
          </p>
          <p>{latest.result || latest.lastError || "Waiting in the queue."}</p>
        </section>
      ) : null}
      {writable ? (
        <form action={removeSyllabus} className="card stack">
          <input type="hidden" name="id" value={syllabus.id} />
          <label className="check">
            <input type="checkbox" name="confirm" />
            Remove this syllabus and its topics
          </label>
          <button className="btn btn-ghost" type="submit">
            Remove syllabus
          </button>
        </form>
      ) : null}
    </>
  );
}
