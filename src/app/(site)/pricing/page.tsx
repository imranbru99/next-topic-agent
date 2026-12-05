import type { Metadata } from "next";
import Link from "next/link";
import { prisma } from "@/lib/db";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Listed prices for Next Topic. This site does not take payment.",
};

export default async function PricingPage() {
  const plans = await prisma.pricingPlan.findMany({ orderBy: { sortOrder: "asc" } });
  return (
    <div className="stack">
      <article className="prose">
        <p className="kicker">Pricing</p>
        <h1>Listed prices, no checkout</h1>
        <p>
          These cards describe how a desk can be arranged. This site does not charge a card, open a basket, or send an
          invoice. To ask about a room, use the contact form and the office will read it.
        </p>
      </article>
      <div className="plans">
        {plans.map((plan) => (
          <article key={plan.id} className={plan.highlighted ? "card plan highlight" : "card plan"}>
            <h2>{plan.name}</h2>
            <p className="price">
              {plan.price} <span>/ {plan.period}</span>
            </p>
            <p>{plan.description}</p>
            <ul className="clean">
              {plan.features.split("|").map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
      <p>
        <Link className="btn btn-ink" href="/contact">
          Write to the desk
        </Link>
      </p>
    </div>
  );
}
