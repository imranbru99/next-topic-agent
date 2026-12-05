import { Flash } from "@/components/bits";
import { prisma } from "@/lib/db";
import { one } from "@/lib/types";
import { saveSettings } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export default async function SettingsAdminPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string; error?: string }>;
}) {
  await requirePermission("settings.write");
  const query = await searchParams;
  const rows = await prisma.setting.findMany();
  const map = new Map(rows.map((row) => [row.key, row.value]));
  return (
    <>
      <h1>Settings</h1>
      <Flash saved={one(query.saved)} error={one(query.error)} />
      <form action={saveSettings} className="fields">
        <label>
          Company name
          <input name="companyName" defaultValue={map.get("companyName") || "Next Topic"} />
        </label>
        <label>
          Support email
          <input name="supportEmail" type="email" defaultValue={map.get("supportEmail") || "hello@nexttopic.test"} />
        </label>
        <label>
          Desk name
          <input name="deskName" defaultValue={map.get("deskName") || "Grid desk"} />
        </label>
        <label className="check">
          <input type="checkbox" name="dueEnabled" defaultChecked={(map.get("dueEnabled") || "true") === "true"} />
          dueEnabled — NEXT_DUE may write the filed topic
        </label>
        <button className="btn btn-ink" type="submit">
          Save settings
        </button>
      </form>
    </>
  );
}
