import { notFound } from "next/navigation";
import { Flash } from "@/components/bits";
import { UserEditor } from "@/components/user-editor";
import { prisma } from "@/lib/db";
import { isAdmin } from "@/lib/permissions";
import { one } from "@/lib/types";
import { deleteUser } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export default async function UserPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ saved?: string; error?: string }>;
}) {
  const actor = await requirePermission("users.read");
  const { id } = await params;
  const query = await searchParams;
  const user = await prisma.user.findUnique({ where: { id }, include: { role: true } });
  if (!user) notFound();
  const roles = await prisma.role.findMany({ orderBy: { name: "asc" } });
  const admin = isAdmin(actor);
  const locked = !admin && user.role.name === "ADMIN";
  return (
    <>
      <h1>{user.name}</h1>
      <Flash saved={one(query.saved)} error={one(query.error)} />
      {locked ? (
        <p>Staff accounts cannot edit an admin.</p>
      ) : (
        <UserEditor user={user} roles={roles} allowAdminRole={admin} />
      )}
      {admin && actor.id !== user.id ? (
        <form action={deleteUser} className="card stack">
          <p>Deleting this account removes its syllabi. Staff cannot use this form.</p>
          <input type="hidden" name="id" value={user.id} />
          <label className="check">
            <input type="checkbox" name="confirm" />
            Delete {user.email}
          </label>
          <button className="btn btn-ghost" type="submit">
            Delete account
          </button>
        </form>
      ) : null}
    </>
  );
}
