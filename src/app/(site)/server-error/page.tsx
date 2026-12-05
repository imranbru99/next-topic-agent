import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Server note",
  description: "What a failed page means on Next Topic.",
};

export default function ServerErrorPage() {
  return (
    <article className="prose">
      <p className="kicker">Server note</p>
      <h1>If a page fails</h1>
      <p>
        A failed render does not rewrite the filed topic. The syllabus, the due dates, and the highlighted row stay as
        NEXT_DUE last left them. The error screen offers a try again control. A failure of the root layout uses the
        same promise: the data is not edited from that screen.
      </p>
      <p>
        This page is the explanation. It is not an error itself. There is no /500 route. Use the office audit if you
        need to see what a job last wrote.
      </p>
    </article>
  );
}
