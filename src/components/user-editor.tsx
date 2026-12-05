import { ActionForm } from "@/components/forms";
import type { FormState } from "@/lib/types";
import { saveUser } from "@/server/admin-actions";

export function UserEditor({
  user,
  roles,
  allowAdminRole,
}: {
  user?: {
    id: string;
    name: string;
    email: string;
    phone: string;
    address: string;
    roleId: string;
    active: boolean;
    notifyOnFile: boolean;
  };
  roles: { id: string; name: string }[];
  allowAdminRole: boolean;
}) {
  const choices = roles.filter((role) => allowAdminRole || role.name !== "ADMIN");
  return (
    <ActionForm action={saveUser as (prev: FormState, formData: FormData) => Promise<FormState>}>
      {user ? <input type="hidden" name="id" value={user.id} /> : null}
      <label>
        Name
        <input name="name" required defaultValue={user?.name || ""} />
      </label>
      <label>
        Email
        <input name="email" type="email" required defaultValue={user?.email || ""} />
      </label>
      <label>
        Phone
        <input name="phone" defaultValue={user?.phone || ""} />
      </label>
      <label>
        Address
        <input name="address" defaultValue={user?.address || ""} />
      </label>
      <label>
        Role
        <select name="roleId" defaultValue={user?.roleId || choices[0]?.id}>
          {choices.map((role) => (
            <option key={role.id} value={role.id}>
              {role.name}
            </option>
          ))}
        </select>
      </label>
      <label>
        {user ? "New password (leave blank to keep)" : "Password"}
        <input name="password" type="password" autoComplete="new-password" required={!user} />
      </label>
      <label className="check">
        <input type="checkbox" name="active" defaultChecked={user ? user.active : true} />
        Active
      </label>
      <label className="check">
        <input type="checkbox" name="notifyOnFile" defaultChecked={user ? user.notifyOnFile : true} />
        Notify when a topic is filed
      </label>
      <button className="btn btn-ink" type="submit">
        {user ? "Save account" : "Create account"}
      </button>
    </ActionForm>
  );
}
