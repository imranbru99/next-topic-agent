"use client";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body style={{ fontFamily: "Segoe UI, sans-serif", background: "#f4f7fb", color: "#1a2332", padding: "2rem" }}>
        <main id="main">
          <h1>Next Topic could not finish this view</h1>
          <p>The syllabus is unchanged. The highlighted row is whatever NEXT_DUE last filed.</p>
          {error.digest ? <p>Reference {error.digest}</p> : null}
          <button type="button" onClick={() => reset()}>
            Try again
          </button>
        </main>
      </body>
    </html>
  );
}
