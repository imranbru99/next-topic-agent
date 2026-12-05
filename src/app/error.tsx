"use client";

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main id="main" className="wrap page">
      <p className="kicker">Next Topic</p>
      <h1>This page did not open</h1>
      <p>
        The grid hit a problem while drawing this view. The filed topic was not rewritten from this screen. Next Topic
        files a name and a due date. It does not grade work.
      </p>
      {error.digest ? <p className="muted">Reference {error.digest}</p> : null}
      <button className="btn btn-ink" type="button" onClick={() => reset()}>
        Try again
      </button>
    </main>
  );
}
