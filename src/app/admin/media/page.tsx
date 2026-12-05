import { Flash } from "@/components/bits";
import { prisma } from "@/lib/db";
import { one } from "@/lib/types";
import { deleteMedia, saveMedia } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export default async function MediaPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string; error?: string }>;
}) {
  await requirePermission("content.write");
  const query = await searchParams;
  const rows = await prisma.mediaAsset.findMany({ orderBy: { name: "asc" } });
  return (
    <>
      <h1>Media register</h1>
      <p>Paths are recorded here. This desk does not upload files.</p>
      <Flash saved={one(query.saved)} error={one(query.error)} />
      {rows.map((row) => (
        <form key={row.id} action={saveMedia} className="card fields">
          <input type="hidden" name="id" value={row.id} />
          <label>
            Name
            <input name="name" defaultValue={row.name} />
          </label>
          <label>
            Path
            <input name="path" defaultValue={row.path} />
          </label>
          <label>
            MIME
            <input name="mime" defaultValue={row.mime} />
          </label>
          <label>
            Note
            <textarea name="note" defaultValue={row.note} />
          </label>
          <button className="btn btn-ink" type="submit">
            Save
          </button>
        </form>
      ))}
      {rows.map((row) => (
        <form key={`${row.id}-delete`} action={deleteMedia}>
          <input type="hidden" name="id" value={row.id} />
          <label className="check">
            <input type="checkbox" name="confirm" />
            Remove {row.name}
          </label>
          <button className="btn btn-ghost" type="submit">
            Remove
          </button>
        </form>
      ))}
      <form action={saveMedia} className="card fields">
        <h2>Add a path</h2>
        <label>
          Name
          <input name="name" required />
        </label>
        <label>
          Path
          <input name="path" required />
        </label>
        <label>
          MIME
          <input name="mime" defaultValue="image/svg+xml" />
        </label>
        <label>
          Note
          <textarea name="note" />
        </label>
        <button className="btn btn-ink" type="submit">
          Add path
        </button>
      </form>
    </>
  );
}
