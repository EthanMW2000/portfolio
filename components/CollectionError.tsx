"use client";

import Link from "next/link";

export default function CollectionError() {
  return (
    <>
      <header className="collection-heading">
        <div>
          <p className="eyebrow">A BRIEF INTERMISSION</p>
          <h1>
            Back in
            <br />
            <em>a moment.</em>
          </h1>
          <p className="body-copy">
            This collection couldn’t load right now. The rest of the site is
            still here to explore.
          </p>
        </div>
      </header>
      <div className="empty-state">
        <h2>Let’s give it another try.</h2>
        <p>A little pause doesn’t have to be the end of the story.</p>
        <button
          type="button"
          className="button button-dark"
          onClick={() => window.location.reload()}
        >
          Try again ↗
        </button>
        <div style={{ marginTop: 22 }}>
          <Link className="text-link" href="/">
            Back to the overview
          </Link>
        </div>
      </div>
    </>
  );
}
