"use client";

import { useState, useMemo } from "react";
import VinylCard from "./VinylCard";
import type { VinylRecord, VinylCollectionStats } from "@/types";

type SortBy = "recent" | "title" | "artist" | "year";

export default function VinylCollection({
  records,
  stats,
}: {
  records: VinylRecord[];
  stats: VinylCollectionStats;
}) {
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState<SortBy>("recent");
  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    return records
      .filter((record) =>
        `${record.title} ${record.artist}`.toLowerCase().includes(query),
      )
      .sort((a, b) => {
        if (sortBy === "title") return a.title.localeCompare(b.title);
        if (sortBy === "artist")
          return (
            a.artist.localeCompare(b.artist) || a.title.localeCompare(b.title)
          );
        if (sortBy === "year") return (b.year ?? 0) - (a.year ?? 0);
        return (
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
      });
  }, [records, search, sortBy]);
  return (
    <>
      <header className="collection-heading">
        <div>
          <p className="eyebrow">03 / VINYL COLLECTION</p>
          <h1>
            The listening
            <br />
            <em>room.</em>
          </h1>
          <p className="body-copy">
            Good records. Full albums. A growing collection of reasons to slow
            down and turn it up.
          </p>
          <div className="collection-stats">
            <span>
              <strong>{stats.totalRecords}</strong> records
            </span>
            <span>
              <strong>{stats.uniqueArtists}</strong> artists
            </span>
            <span>
              <strong>{stats.totalTracks}</strong> tracks
            </span>
          </div>
        </div>
        <div className="collection-aside">
          <span className="big-number">33⅓</span>
          <span className="eyebrow">A DIFFERENT KIND OF SCROLLING</span>
        </div>
      </header>
      <div className="collection-toolbar">
        <label className="record-search">
          <span aria-hidden="true">⌕</span>
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Find a record or an artist…"
            aria-label="Search records by title or artist"
          />
        </label>
        <label className="sort-control">
          On the shelf
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortBy)}
            aria-label="Sort records"
          >
            <option value="recent">Recently added</option>
            <option value="title">Album title A–Z</option>
            <option value="artist">Artist A–Z</option>
            <option value="year">Release year, newest first</option>
          </select>
        </label>
      </div>
      <p className="results-count" role="status" aria-live="polite">
        {String(filtered.length).padStart(2, "0")}{" "}
        {filtered.length === 1 ? "RECORD" : "RECORDS"}
        {search.trim() ? ` MATCHING “${search.trim()}”` : " ON THE SHELF"}
      </p>
      {filtered.length ? (
        <div className="vinyl-grid">
          {filtered.map((record, index) => (
            <VinylCard key={record.id} record={record} index={index} />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <p className="eyebrow">
            {search.trim() ? "NOT ON THIS SHELF" : "SIDE A"}
          </p>
          <h2>
            {search.trim()
              ? "Nothing in that groove."
              : "The shelves are waiting."}
          </h2>
          <p>
            {search.trim()
              ? "Try another album title or artist."
              : "The first records haven’t been added yet. Check back for a spin."}
          </p>
          {search.trim() && (
            <button
              type="button"
              className="button button-dark"
              onClick={() => setSearch("")}
            >
              Clear search <span aria-hidden="true">↗</span>
            </button>
          )}
        </div>
      )}
    </>
  );
}
