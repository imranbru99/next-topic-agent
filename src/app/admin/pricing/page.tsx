import { Flash } from "@/components/bits";
import { prisma } from "@/lib/db";
import { one } from "@/lib/types";
import { deletePlan, savePlan } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export default async function PricingAdminPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string; error?: string }>;
}) {
  await requirePermission("content.write");
  const query = await searchParams;
  const plans = await prisma.pricingPlan.findMany({ orderBy: { sortOrder: "asc" } });
  return (
    <>
      <h1>Pricing</h1>
      <Flash saved={one(query.saved)} error={one(query.error)} />
      <p>Prices are listed only. This site has no checkout.</p>
      {plans.map((plan) => (
        <form key={plan.id} action={savePlan} className="card fields">
          <input type="hidden" name="id" value={plan.id} />
          <label>
            Name
            <input name="name" defaultValue={plan.name} />
          </label>
          <label>
            Price
            <input name="price" defaultValue={plan.price} />
          </label>
          <label>
            Period
            <input name="period" defaultValue={plan.period} />
          </label>
          <label>
            Description
            <textarea name="description" defaultValue={plan.description} />
          </label>
          <label>
            Features, separated by |
            <textarea name="features" defaultValue={plan.features} />
          </label>
          <label>
            Sort
            <input name="sortOrder" type="number" defaultValue={plan.sortOrder} />
          </label>
          <label className="check">
            <input type="checkbox" name="highlighted" defaultChecked={plan.highlighted} />
            Highlight this card
          </label>
          <button className="btn btn-ink" type="submit">
            Save {plan.name}
          </button>
        </form>
      ))}
      {plans.map((plan) => (
        <form key={`${plan.id}-delete`} action={deletePlan}>
          <input type="hidden" name="id" value={plan.id} />
          <label className="check">
            <input type="checkbox" name="confirm" />
            Remove {plan.name}
          </label>
          <button className="btn btn-ghost" type="submit">
            Remove
          </button>
        </form>
      ))}
      <form action={savePlan} className="card fields">
        <h2>Add a plan</h2>
        <label>
          Name
          <input name="name" required />
        </label>
        <label>
          Price
          <input name="price" required />
        </label>
        <label>
          Period
          <input name="period" defaultValue="month" />
        </label>
        <label>
          Description
          <textarea name="description" />
        </label>
        <label>
          Features, separated by |
          <textarea name="features" />
        </label>
        <label>
          Sort
          <input name="sortOrder" type="number" defaultValue="0" />
        </label>
        <button className="btn btn-ink" type="submit">
          Add plan
        </button>
      </form>
    </>
  );
}
