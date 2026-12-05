import { notFound } from "next/navigation";
import { Flash } from "@/components/bits";
import { prisma } from "@/lib/db";
import { formatStamp } from "@/lib/dates";
import { one } from "@/lib/types";
import { requeueJob } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export default async function JobPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ saved?: string }>;
}) {
  await requirePermission("jobs.read");
  const { id } = await params;
  const query = await searchParams;
  const job = await prisma.job.findUnique({ where: { id }, include: { createdBy: true } });
  if (!job) notFound();
  return (
    <>
      <h1>{job.type}</h1>
      <Flash saved={one(query.saved)} />
      <p>
        {job.status} · attempts {job.attempts} · {formatStamp(job.createdAt)}
      </p>
      <p>Queued by {job.createdBy?.email || "the seed"}.</p>
      <section className="card">
        <h2>Payload</h2>
        <p>{job.payload}</p>
        <h2>Result</h2>
        <p>{job.result || "No result yet."}</p>
        {job.lastError ? <p className="form-error">{job.lastError}</p> : null}
      </section>
      {job.status === "completed" || job.status === "failed" ? (
        <form action={requeueJob}>
          <input type="hidden" name="id" value={job.id} />
          <button className="btn btn-ghost" type="submit">
            Queue again
          </button>
        </form>
      ) : null}
    </>
  );
}
