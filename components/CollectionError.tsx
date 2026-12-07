"use client";

import Link from "next/link";
import Icon from "@/components/Icon";

export default function CollectionError() {
  return (
    <>
      <header className="collection-heading">
        <div>
          <h1>Couldn’t load this collection</h1>
          <p className="body-copy">
            There was a problem getting the collection data. You can try again
            or head back to the homepage.
          </p>
        </div>
      </header>
      <div className="empty-state">
        <button
          type="button"
          className="button button-dark"
          onClick={() => window.location.reload()}
        >
          Try again <Icon name="refresh" />
        </button>
        <div style={{ marginTop: 22 }}>
          <Link className="text-link" href="/">
            Back to home
          </Link>
        </div>
      </div>
    </>
  );
}
