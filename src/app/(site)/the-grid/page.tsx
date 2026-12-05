import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "The grid",
  description: "Next Topic draws topics on grid paper and highlights only the filed row.",
};

export default function GridPage() {
  return (
    <article className="prose">
      <p className="kicker">The grid</p>
      <h1>Grid paper, one highlighted row</h1>
      <p>
        The page background is graph paper: a fine blue grid with a stronger line every five squares. Light mode is
        pale paper. Night mode keeps the same squares on a dark sheet. A toggle in the bar switches them and remembers
        the choice in this browser.
      </p>
      <p>
        Tables sit on that paper. Ordinary rows use the paper colour. The filed topic uses a yellow band, the same
        yellow as a highlighter on a school grid. If NEXT_DUE has not filed a name, no row is highlighted.
      </p>
      <p>
        On the seeded syllabus the yellow row is Essays. Fractions stays on the paper because its date is already past.
        Graphs stays on the paper because a later date is not the next one. The mark beside the product name is the
        same idea in miniature: a three-by-three grid with the middle row filled.
      </p>
    </article>
  );
}
