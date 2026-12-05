import Link from "next/link";
import { prisma } from "@/lib/db";
import { BOUNDARY, FILED_EXAMPLE } from "@/lib/next-due";

export default async function HomePage() {
  let quotes: { id: string; name: string; role: string; quote: string }[] = [];
  try {
    quotes = await prisma.testimonial.findMany({
      where: { published: true },
      orderBy: { sortOrder: "asc" },
      select: { id: true, name: true, role: true, quote: true },
    });
  } catch {
    quotes = [];
  }

  return (
    <div className="stack">
      <section className="stack">
        <p className="kicker">Grid paper · one highlighted row</p>
        <h1>The next topic is the soonest date still ahead.</h1>
        <p className="lede">
          A syllabus lists topics and the day each one is due. NEXT_DUE reads that list, skips every date before today,
          and files the topic whose due date is the soonest day that is today or later. On the seeded Year 8 grid that
          name is {FILED_EXAMPLE}.
        </p>
        <div className="row-actions">
          <Link className="btn btn-ink" href="/register">
            Open a desk
          </Link>
          <Link className="btn btn-ghost" href="/how-next-due-works">
            How NEXT_DUE files
          </Link>
        </div>
      </section>

      <section className="hero-grid stack" aria-label="Worked example">
        <h2>Worked example</h2>
        <p>
          Checked on the day the install is seeded. Fractions is two days ago, so it is skipped. Essays is three days
          ahead. Graphs is ten days ahead. The highlighted row is the filed topic.
        </p>
        <div className="table-wrap">
          <table className="grid-table">
            <thead>
              <tr>
                <th>Topic</th>
                <th>Due, relative to the seed run</th>
                <th>Standing</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Fractions</td>
                <td>2 days ago</td>
                <td>Skipped</td>
              </tr>
              <tr className="row-next">
                <td>Essays</td>
                <td>3 days ahead</td>
                <td>Filed</td>
              </tr>
              <tr>
                <td>Graphs</td>
                <td>10 days ahead</td>
                <td>Later</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="muted">{BOUNDARY}</p>
      </section>

      <section className="stats">
        <article className="card">
          <p className="kicker">Rule</p>
          <h3>Today or later</h3>
          <p>A due date of today can be filed. A due date of yesterday cannot.</p>
        </article>
        <article className="card">
          <p className="kicker">Flag</p>
          <h3>dueEnabled</h3>
          <p>When the flag is off, NEXT_DUE leaves the filed topic where it is.</p>
        </article>
        <article className="card">
          <p className="kicker">Paper</p>
          <h3>One row</h3>
          <p>The rest of the grid stays plain. Only the filed topic is highlighted.</p>
        </article>
      </section>

      {quotes.length ? (
        <section className="stack">
          <h2>From the desk</h2>
          <div className="plans">
            {quotes.map((quote) => (
              <blockquote key={quote.id} className="card">
                <p className="quote">{quote.quote}</p>
                <p className="muted">
                  {quote.name}, {quote.role}
                </p>
              </blockquote>
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
