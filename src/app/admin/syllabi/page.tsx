import Link from "next/link";
import { formatIsoDate } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { requirePermission } from "@/server/session";

export default async function AdminSyllabiPage() {
  await requirePermission("syllabi.read.all");
  const rows = await prisma.syllabus.findMany({
    include: { owner: true, topics: true },
    orderBy: { title: "asc" },
  });
  return (
    <>
      <div className="row-actions">
        <h1>Syllabi</h1>
        <Link className="btn btn-ink" href="/admin/syllabi/new">
          New syllabus
        </Link>
      </div>
      <div className="table-wrap">
        <table className="grid-table">
          <thead>
            <tr>
              <th>Syllabus</th>
              <th>Course</th>
              <th>Owner</th>
              <th>Filed topic</th>
              <th>Due</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.id}>
                <td>
                  <Link href={`/admin/syllabi/${row.id}`}>{row.title}</Link>
                </td>
                <td>{row.course}</td>
                <td>{row.owner.email}</td>
                <td>{row.filedTopic || "—"}</td>
                <td>{row.filedDueOn ? formatIsoDate(row.filedDueOn) : "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
