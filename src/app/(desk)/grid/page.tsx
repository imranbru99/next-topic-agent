import { MonthGrid } from "@/components/month-grid";
import { parseMonth } from "@/lib/dates";
import { topicStanding } from "@/lib/next-due";
import { listSyllabi } from "@/lib/records";
import { one } from "@/lib/types";
import { requireUser } from "@/server/session";

export default async function GridPage({ searchParams }: { searchParams: Promise<{ month?: string }> }) {
  const query = await searchParams;
  const user = await requireUser();
  const month = parseMonth(one(query.month));
  const rows = await listSyllabi(user);
  const items = rows.flatMap((syllabus) =>
    syllabus.topics.map((topic) => ({
      date: topic.dueOn,
      title: topic.title,
      href: `/syllabi/${syllabus.id}`,
      filed: topicStanding(topic, syllabus) === "filed",
    })),
  );
  return (
    <>
      <h1>Month grid</h1>
      <p>Due dates for the syllabi you can see. A yellow chip is the filed topic.</p>
      <MonthGrid month={month} items={items} />
    </>
  );
}
