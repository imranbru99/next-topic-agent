import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Accessibility",
  description: "Keyboard access, contrast, the theme toggle, and the highlighted row on Next Topic.",
};

export default function AccessPage() {
  return (
    <article className="prose">
      <p className="kicker">Access</p>
      <h1>Using the grid with a keyboard</h1>
      <p>
        A skip link is the first control on each screen. It moves focus to the main content. Links, buttons, and fields
        show a visible focus ring. Forms use labels, not placeholder text alone.
      </p>
      <p>
        The highlighted row is yellow with dark ink in both light and night themes, so the filed topic is not signalled
        by colour alone: the standing column also says Filed, Skipped, or Later. The theme toggle is a button labelled
        Paper grid or Night grid.
      </p>
      <p>
        Motion is limited to smooth scrolling, and that scrolling is turned off when the browser asks for reduced
        motion. The month grid and tables scroll sideways on a narrow window instead of squeezing the text away.
      </p>
      <p>If a page fails to draw, the error screen names the problem in plain words and offers a try-again button.</p>
    </article>
  );
}
