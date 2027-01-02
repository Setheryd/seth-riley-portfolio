"use client";

import Link from "next/link";

export default function ErrorPage({ reset }) {
  return (
    <main id="main" className="section status-page">
      <p className="kicker">Error</p>
      <h1>This view failed to load</h1>
      <p className="lede">The page hit an error. You can try again, or go back to the start.</p>
      <p className="actions">
        <button type="button" className="btn btn-primary" onClick={() => reset()}>Try again</button>
        <Link className="btn" href="/">Back home</Link>
      </p>
    </main>
  );
}
