import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="wrap page">
      <p className="kicker">Next Topic</p>
      <h1>That page is not on the grid</h1>
      <p>The address does not match a public page, a syllabus, or an office screen.</p>
      <Link className="btn btn-ink" href="/">
        Back to the grid
      </Link>
    </main>
  );
}
