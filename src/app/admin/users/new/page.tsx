import { UserEditor } from "@/components/user-editor";
import { prisma } from "@/lib/db";
import { isAdmin } from "@/lib/permissions";
import { requirePermission } from "@/server/session";

export default async function NewUserPage() {
  const actor = await requirePermission("users.write");
  const roles = await prisma.role.findMany({ orderBy: { name: "asc" } });
  return (
    <>
      <h1>New account</h1>
      <UserEditor roles={roles} allowAdminRole={isAdmin(actor)} />
    </>
  );
}
