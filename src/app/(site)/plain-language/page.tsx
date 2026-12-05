import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Plain language",
  description: "A short explanation of Next Topic in everyday words.",
};

export default function PlainPage() {
  return (
    <article className="prose">
      <p className="kicker">Plain language</p>
      <h1>What this desk does, in short</h1>
      <p>You write topics. You give each topic a day it is due.</p>
      <p>The desk looks at those days. It ignores days that have already passed.</p>
      <p>It picks the closest day that is still today or in the future. It writes that topic’s name. That row turns yellow.</p>
      <p>On the sample list, Fractions has passed, Essays is next, and Graphs is later. The yellow name is Essays.</p>
      <p>If the office turns dueEnabled off, the desk does not change the yellow name.</p>
      <p>The desk does not mark your work. It only remembers which topic is next.</p>
    </article>
  );
}
