import Link from "next/link";
import { prisma } from "@/lib/db";
import { requireDesk } from "@/server/session";

export default async function RolesPage() {
  await requireDesk();
  const roles = await prisma.role.findMany({
    include: { permissions: true, users: true },
    orderBy: { name: "asc" },
  });
  return (
    <>
      <h1>Roles</h1>
      <p>ADMIN, STAFF, and USER. Staff cannot change which permissions a role holds.</p>
      <div className="table-wrap">
        <table className="grid-table">
          <thead>
            <tr>
              <th>Role</th>
              <th>People</th>
              <th>Permissions</th>
            </tr>
          </thead>
          <tbody>
            {roles.map((role) => (
              <tr key={role.id}>
                <td>
                  <Link href={`/admin/roles/${role.id}`}>{role.name}</Link>
                </td>
                <td>{role.users.length}</td>
                <td>{role.permissions.length}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
