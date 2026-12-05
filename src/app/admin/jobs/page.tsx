import Link from "next/link";
import { Flash } from "@/components/bits";
import { prisma } from "@/lib/db";
import { formatStamp } from "@/lib/dates";
import { one } from "@/lib/types";
import { enqueueSyllabus, processJobs } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export default async function JobsPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string; error?: string; processed?: string; completed?: string; failed?: string }>;
}) {
  await requirePermission("jobs.read");
  const query = await searchParams;
  const [jobs, syllabi] = await Promise.all([
    prisma.job.findMany({ orderBy: { createdAt: "desc" }, take: 50, include: { createdBy: true } }),
    prisma.syllabus.findMany({ orderBy: { title: "asc" }, select: { id: true, title: true } }),
  ]);
  const extra =
    query.processed !== undefined
      ? `Processed ${one(query.processed)}, completed ${one(query.completed)}, failed ${one(query.failed)}.`
      : "";
  return (
    <>
      <h1>Jobs</h1>
      <Flash saved={one(query.saved)} error={one(query.error)} extra={extra} />
      <form action={processJobs}>
        <button className="btn btn-quiet" type="submit">
          Run due jobs
        </button>
      </form>
      <form action={enqueueSyllabus} className="filters">
        <label>
          Syllabus
          <select name="syllabusId" required>
            {syllabi.map((row) => (
              <option key={row.id} value={row.id}>
                {row.title}
              </option>
            ))}
          </select>
        </label>
        <button className="btn btn-ink" type="submit">
          Queue NEXT_DUE
        </button>
      </form>
      <div className="table-wrap">
        <table className="grid-table">
          <thead>
            <tr>
              <th>When</th>
              <th>Type</th>
              <th>Status</th>
              <th>By</th>
            </tr>
          </thead>
          <tbody>
            {jobs.map((job) => (
              <tr key={job.id}>
                <td>
                  <Link href={`/admin/jobs/${job.id}`}>{formatStamp(job.createdAt)}</Link>
                </td>
                <td>{job.type}</td>
                <td>{job.status}</td>
                <td>{job.createdBy?.email || "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
