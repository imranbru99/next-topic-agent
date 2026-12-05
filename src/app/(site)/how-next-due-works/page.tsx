import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "How NEXT_DUE works",
  description: "NEXT_DUE files the topic with the soonest due date that is today or later.",
};

export default function HowPage() {
  return (
    <article className="prose">
      <p className="kicker">NEXT_DUE</p>
      <h1>How a topic gets filed</h1>
      <p>
        NEXT_DUE is a job. It takes one syllabus. It reads every topic on that syllabus and compares each due date with
        today, using UTC calendar days.
      </p>
      <ol>
        <li>If the install flag dueEnabled is off, the job writes an audit note and leaves the filed topic unchanged.</li>
        <li>Topics whose due date is before today are skipped. They stay on the syllabus so you can still see them.</li>
        <li>Among topics due today or later, the job picks the soonest date.</li>
        <li>If two topics share that date, the one that sorts first by title is filed.</li>
        <li>The syllabus stores that title as the filed topic, plus the due date and the time of the run.</li>
        <li>If nothing is due today or later, the filed topic is cleared.</li>
      </ol>
      <p>
        On the seed run, Fractions is two days before today, Essays is three days ahead, and Graphs is ten days ahead.
        The job files Essays. You can run the same job from a syllabus, from the office button, or with{" "}
        <code>npm run jobs</code>.
      </p>
      <p>
        <Link href="/dates-before-today">Why past dates are skipped</Link>
      </p>
    </article>
  );
}
