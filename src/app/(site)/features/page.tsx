import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Features",
  description: "Syllabi, due dates, NEXT_DUE, a highlighted row, CSV export, and an office for roles and jobs.",
};

export default function FeaturesPage() {
  return (
    <article className="prose">
      <p className="kicker">Features</p>
      <h1>What the desk keeps</h1>
      <ul className="clean">
        <li>A syllabus with a course, a room, a note, and an owner.</li>
        <li>Topics with a title, a due date, and a short detail.</li>
        <li>NEXT_DUE, which files the soonest date that is today or later.</li>
        <li>A dueEnabled flag. Off means the job does not rewrite the filed topic.</li>
        <li>One highlighted row for the filed topic, on paper or night grid.</li>
        <li>Lists for every topic, the filed rows, and the skipped past dates.</li>
        <li>A month grid of due dates.</li>
        <li>A CSV of topics, standings, and the filed name.</li>
        <li>Notices when a new topic is filed, if the owner asked for them.</li>
        <li>ADMIN, STAFF, and USER. Staff cannot edit roles or delete accounts.</li>
        <li>A journal, contact messages, pricing cards, quotes, and a media register.</li>
        <li>An audit log and a job queue you can run from the office or from npm run jobs.</li>
      </ul>
      <p>There is no card checkout, no file upload, no outbound email, and no live model call. Messages stay in the database.</p>
    </article>
  );
}
