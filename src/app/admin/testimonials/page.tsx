import { Flash } from "@/components/bits";
import { prisma } from "@/lib/db";
import { one } from "@/lib/types";
import { deleteTestimonial, saveTestimonial } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export default async function TestimonialsPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string; error?: string }>;
}) {
  await requirePermission("content.write");
  const query = await searchParams;
  const rows = await prisma.testimonial.findMany({ orderBy: { sortOrder: "asc" } });
  return (
    <>
      <h1>Quotes</h1>
      <Flash saved={one(query.saved)} error={one(query.error)} />
      {rows.map((row) => (
        <form key={row.id} action={saveTestimonial} className="card fields">
          <input type="hidden" name="id" value={row.id} />
          <label>
            Name
            <input name="name" defaultValue={row.name} />
          </label>
          <label>
            Role
            <input name="role" defaultValue={row.role} />
          </label>
          <label>
            Quote
            <textarea name="quote" defaultValue={row.quote} />
          </label>
          <label>
            Sort
            <input name="sortOrder" type="number" defaultValue={row.sortOrder} />
          </label>
          <label className="check">
            <input type="checkbox" name="published" defaultChecked={row.published} />
            Published
          </label>
          <button className="btn btn-ink" type="submit">
            Save quote
          </button>
        </form>
      ))}
      {rows.map((row) => (
        <form key={`${row.id}-delete`} action={deleteTestimonial}>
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
      <form action={saveTestimonial} className="card fields">
        <h2>Add a quote</h2>
        <label>
          Name
          <input name="name" required />
        </label>
        <label>
          Role
          <input name="role" />
        </label>
        <label>
          Quote
          <textarea name="quote" required />
        </label>
        <label>
          Sort
          <input name="sortOrder" type="number" defaultValue="0" />
        </label>
        <label className="check">
          <input type="checkbox" name="published" defaultChecked />
          Published
        </label>
        <button className="btn btn-ink" type="submit">
          Add quote
        </button>
      </form>
    </>
  );
}
