import { notFound } from "next/navigation";
import { Flash } from "@/components/bits";
import { prisma } from "@/lib/db";
import { isAdmin } from "@/lib/permissions";
import { one } from "@/lib/types";
import { saveRole } from "@/server/admin-actions";
import { requireDesk } from "@/server/session";

export default async function RolePage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ saved?: string; error?: string }>;
}) {
  const actor = await requireDesk();
  const { id } = await params;
  const query = await searchParams;
  const role = await prisma.role.findUnique({
    where: { id },
    include: { permissions: true },
  });
  if (!role) notFound();
  const permissions = await prisma.permission.findMany({ orderBy: { key: "asc" } });
  const held = new Set(role.permissions.map((row) => row.permissionId));
  const admin = isAdmin(actor);
  return (
    <>
      <h1>{role.name}</h1>
      <Flash saved={one(query.saved)} error={one(query.error)} />
      {admin ? (
        <form action={saveRole} className="stack">
          <input type="hidden" name="id" value={role.id} />
          <label>
            Description
            <textarea name="description" defaultValue={role.description} />
          </label>
          <fieldset className="fields">
            <legend>Permissions</legend>
            {permissions.map((permission) => (
              <label key={permission.id} className="check">
                <input type="checkbox" name="permissionId" value={permission.id} defaultChecked={held.has(permission.id)} />
                {permission.name} — {permission.description}
              </label>
            ))}
          </fieldset>
          <button className="btn btn-ink" type="submit">
            Save role
          </button>
        </form>
      ) : (
        <div className="stack">
          <p>Staff accounts cannot edit roles. The list below is read only.</p>
          <p>{role.description}</p>
          <ul className="clean">
            {permissions
              .filter((permission) => held.has(permission.id))
              .map((permission) => (
                <li key={permission.id}>
                  {permission.name}. {permission.description}
                </li>
              ))}
          </ul>
        </div>
      )}
    </>
  );
}
