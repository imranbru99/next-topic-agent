export default function GuidePage() {
  return (
    <article className="prose">
      <p className="kicker">Guide</p>
      <h1>Using the desk</h1>
      <ol>
        <li>Open a syllabus and name the course and room.</li>
        <li>Add each topic with the calendar day it is due.</li>
        <li>Press Run NEXT_DUE. The job skips dates before today and files the soonest date that remains.</li>
        <li>The filed topic is the yellow row. Later topics stay on the paper.</li>
        <li>If you add, edit, or remove a topic, the filed name is cleared and a job is queued. Run it again.</li>
        <li>Download a CSV from the export page when you want the list outside the desk.</li>
        <li>Turn notices on in your profile if you want a line when the filed topic changes.</li>
      </ol>
      <p>
        The office can turn dueEnabled off. While it is off, NEXT_DUE finishes without writing a new filed topic. Staff
        can run the queue. Staff cannot edit roles or delete accounts.
      </p>
    </article>
  );
}
