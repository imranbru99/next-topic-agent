import Link from "next/link";
import { requirePermission } from "@/server/session";

export default async function AdminExportPage() {
  await requirePermission("export.syllabi");
  return (
    <>
      <h1>Export</h1>
      <p>Download every syllabus, topic, due date, standing, and filed topic on this install.</p>
      <Link className="btn btn-ink" href="/api/syllabi/export">
        Download CSV
      </Link>
    </>
  );
}
