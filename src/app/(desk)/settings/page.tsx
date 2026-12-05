import { ActionForm } from "@/components/forms";
import { Flash } from "@/components/bits";
import { one } from "@/lib/types";
import { changePassword } from "@/server/account-actions";

export default async function SettingsPage({ searchParams }: { searchParams: Promise<{ saved?: string }> }) {
  const query = await searchParams;
  return (
    <>
      <h1>Password</h1>
      <Flash saved={one(query.saved)} extra={query.saved ? "Password updated." : ""} />
      <ActionForm action={changePassword}>
        <label>
          Current password
          <input name="current" type="password" required autoComplete="current-password" />
        </label>
        <label>
          New password
          <input name="next" type="password" required minLength={8} maxLength={72} autoComplete="new-password" />
        </label>
        <button className="btn btn-ink" type="submit">
          Change password
        </button>
      </ActionForm>
    </>
  );
}
