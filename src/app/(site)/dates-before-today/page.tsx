import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Dates before today",
  description: "NEXT_DUE skips due dates before today and files the soonest date that remains.",
};

export default function PastDatesPage() {
  return (
    <article className="prose">
      <p className="kicker">Past dates</p>
      <h1>Dates before today are skipped</h1>
      <p>
        A topic can stay on the syllabus after its due date. The desk does not delete it and does not pretend it is
        still next. NEXT_DUE simply refuses to file it.
      </p>
      <p>
        Fractions, due two days before the seed run, is the example. It is a real topic with a real date. When the job
        runs, Fractions is listed as skipped because the date is before today. Essays, three days ahead, is the soonest
        date that is still allowed, so Essays is filed. Graphs, ten days ahead, waits.
      </p>
      <p>
        A due date of today is allowed. “Today or later” includes the day the job runs. Tomorrow is later than today,
        so a topic due today would be filed ahead of Essays if one were on the list. The seed does not include a topic
        due today, which is why Essays wins.
      </p>
      <p>
        If you move the clock forward past Essays, a new NEXT_DUE run will skip Essays too and file Graphs, until Graphs
        is also in the past. Then the filed topic is cleared. Run the job again whenever the dates should be read
        against a new today.
      </p>
    </article>
  );
}
