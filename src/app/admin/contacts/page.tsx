import Link from "next/link";
import { prisma } from "@/lib/db";
import { formatStamp } from "@/lib/dates";
import { requirePermission } from "@/server/session";

export default async function ContactsPage() {
  await requirePermission("messages.read");
  const rows = await prisma.contactMessage.findMany({ orderBy: { createdAt: "desc" } });
  return (
    <>
      <h1>Messages</h1>
      <div className="table-wrap">
        <table className="grid-table">
          <thead>
            <tr>
              <th>When</th>
              <th>From</th>
              <th>Subject</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.id}>
                <td>{formatStamp(row.createdAt)}</td>
                <td>{row.email}</td>
                <td>
                  <Link href={`/admin/contacts/${row.id}`}>{row.subject}</Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {rows.length === 0 ? <p className="muted">No messages yet.</p> : null}
    </>
  );
}
