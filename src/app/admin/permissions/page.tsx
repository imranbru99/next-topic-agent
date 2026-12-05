import { prisma } from "@/lib/db";
import { requireDesk } from "@/server/session";

export default async function PermissionsPage() {
  await requireDesk();
  const permissions = await prisma.permission.findMany({
    include: { roles: { include: { role: true } } },
    orderBy: { key: "asc" },
  });
  return (
    <>
      <h1>Permissions</h1>
      <p>users.delete and roles.write are held by ADMIN only on a fresh install.</p>
      <div className="table-wrap">
        <table className="grid-table">
          <thead>
            <tr>
              <th>Key</th>
              <th>Name</th>
              <th>Roles</th>
            </tr>
          </thead>
          <tbody>
            {permissions.map((permission) => (
              <tr key={permission.id}>
                <td>{permission.key}</td>
                <td>{permission.description}</td>
                <td>{permission.roles.map((row) => row.role.name).join(", ")}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
