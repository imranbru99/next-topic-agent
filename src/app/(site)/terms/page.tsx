import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms",
  description: "Terms for using the Next Topic syllabus desk.",
};

export default function TermsPage() {
  return (
    <article className="prose">
      <p className="kicker">Terms</p>
      <h1>How to use this desk</h1>
      <p>
        Next Topic is a local syllabus desk. You are responsible for the topic names and due dates you enter. The filed
        topic is a reading of those dates against today. It is not a deadline from a school, an exam board, or a
        teacher unless you typed it that way.
      </p>
      <p>
        Do not use the desk to store another person’s private notes without a reason they would recognise. Staff may
        edit syllabi. Staff may not edit roles or delete accounts. Trying to do so through a form is refused.
      </p>
      <p>
        Pricing cards are descriptions. They are not an offer that this website can complete, because there is no
        checkout. The journal is general explanation, not advice about a particular pupil.
      </p>
      <p>The software is published by Imran Ahmed. Questions can go to me@imrandev.bd.</p>
    </article>
  );
}
