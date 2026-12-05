import Link from "next/link";
import { formatIsoDate, monthKey, monthTitle, shiftMonth } from "@/lib/dates";

const HEADS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export function MonthGrid({
  month,
  items,
}: {
  month: Date;
  items: { date: Date; title: string; href: string; filed: boolean }[];
}) {
  const year = month.getUTCFullYear();
  const monthIndex = month.getUTCMonth();
  const firstDow = new Date(Date.UTC(year, monthIndex, 1)).getUTCDay();
  const count = new Date(Date.UTC(year, monthIndex + 1, 0)).getUTCDate();
  const cells: Array<number | null> = [];
  for (let i = 0; i < firstDow; i += 1) cells.push(null);
  for (let day = 1; day <= count; day += 1) cells.push(day);
  const prev = monthKey(shiftMonth(month, -1));
  const next = monthKey(shiftMonth(month, 1));

  return (
    <section className="stack">
      <div className="row-actions">
        <h2 style={{ margin: 0 }}>{monthTitle(month)}</h2>
        <Link className="btn btn-ghost" href={`/grid?month=${prev}`}>
          Previous
        </Link>
        <Link className="btn btn-ghost" href={`/grid?month=${next}`}>
          Next
        </Link>
      </div>
      <div className="cal" aria-label={monthTitle(month)}>
        {HEADS.map((label) => (
          <div key={label} className="cal-head">
            {label}
          </div>
        ))}
        {cells.map((day, index) => {
          if (!day) return <div key={`e-${index}`} className="cal-cell empty" />;
          const stamp = formatIsoDate(new Date(Date.UTC(year, monthIndex, day)));
          const hits = items.filter((item) => formatIsoDate(item.date) === stamp);
          return (
            <div key={stamp} className="cal-cell">
              <strong>{day}</strong>
              {hits.map((item) => (
                <Link key={`${item.href}-${item.title}`} href={item.href} className={item.filed ? "chip-filed" : undefined}>
                  {item.title}
                </Link>
              ))}
            </div>
          );
        })}
      </div>
    </section>
  );
}
