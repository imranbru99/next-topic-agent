import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Answers about NEXT_DUE, skipped dates, dueEnabled, and who can edit roles.",
};

const ITEMS = [
  {
    q: "Which topic does NEXT_DUE file?",
    a: "The one whose due date is the soonest date that is today or later. Dates before today are skipped.",
  },
  {
    q: "Why is Essays filed on the seed syllabus?",
    a: "Fractions is two days before the seed run, so it is skipped. Essays is three days ahead. Graphs is ten days ahead. Essays is the soonest date that is still allowed.",
  },
  {
    q: "Does a topic due today count?",
    a: "Yes. Today is included. Only dates before today are skipped.",
  },
  {
    q: "What does dueEnabled do?",
    a: "When it is off, NEXT_DUE records that it skipped the write and does not change the filed topic.",
  },
  {
    q: "Can staff delete a user or edit a role?",
    a: "No. Those server actions check for an admin. A staff account is sent to the forbidden page.",
  },
  {
    q: "Does the desk grade the work?",
    a: "No. It stores names and dates. It does not score, assign new homework, or write to families.",
  },
  {
    q: "Where do dates come from?",
    a: "You type a calendar day. The seed sets Fractions, Essays, and Graphs relative to the day the seed runs.",
  },
  {
    q: "How do I run the queue without the button?",
    a: "From the project folder, npm run jobs processes due NEXT_DUE jobs.",
  },
];

export default function FaqPage() {
  return (
    <article className="stack">
      <div className="prose">
        <p className="kicker">FAQ</p>
        <h1>Short answers</h1>
      </div>
      {ITEMS.map((item) => (
        <section key={item.q} className="card">
          <h2>{item.q}</h2>
          <p>{item.a}</p>
        </section>
      ))}
    </article>
  );
}
