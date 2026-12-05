import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description: "Next Topic is a syllabus desk that files the next due topic and skips dates before today.",
};

export default function AboutPage() {
  return (
    <article className="prose">
      <p className="kicker">About</p>
      <h1>A syllabus desk, not a gradebook</h1>
      <p>
        Next Topic is for a student or a teacher who already knows the work and wants one clear name: which topic is
        due next. Each syllabus belongs to one person. Each topic has a title and a calendar due date.
      </p>
      <p>
        The desk does not score essays, mark fractions right or wrong, or send a note home. It stores the list you
        typed and runs NEXT_DUE when you ask. The job writes a single filed topic. That name is the highlighted row on
        the grid.
      </p>
      <p>
        Dates are whole calendar days in UTC, counted from the moment the seed or the job runs. “Two days ago” and
        “three days ahead” are offsets from that day, not a fixed calendar printed in the source.
      </p>
      <p>
        Accounts are ADMIN, STAFF, and USER. Staff can keep the office, the journal, and the job queue. Staff cannot
        edit role permissions and cannot delete accounts. Those two actions stay with an admin, and the server actions
        refuse them even if a form is posted by hand.
      </p>
    </article>
  );
}
