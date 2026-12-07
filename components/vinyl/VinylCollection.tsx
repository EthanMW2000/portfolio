"use client";

import { useState, useMemo } from "react";
import VinylCard from "./VinylCard";
import type { VinylRecord, VinylCollectionStats } from "@/types";
import Icon from "@/components/Icon";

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
          <p className="eyebrow">VINYL</p>
          <h1>My record collection</h1>
          <p className="body-copy">
            The records I own. Search by album or artist, or open a record for
            its track list.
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
      </header>
      <div className="collection-toolbar">
        <label className="record-search">
          <Icon name="search" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Find a record or an artist…"
            aria-label="Search records by title or artist"
          />
        </label>
        <label className="sort-control">
          Sort by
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
        {search.trim() ? ` MATCHING “${search.trim()}”` : " IN THE COLLECTION"}
      </p>
      {filtered.length ? (
        <div className="vinyl-grid">
          {filtered.map((record, index) => (
            <VinylCard key={record.id} record={record} index={index} />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <h2>{search.trim() ? "No records found" : "No records added yet"}</h2>
          <p>
            {search.trim()
              ? "Try another album title or artist."
              : "I haven’t added any records here yet."}
          </p>
          {search.trim() && (
            <button
              type="button"
              className="button button-dark"
              onClick={() => setSearch("")}
            >
              Clear search <Icon name="close" />
            </button>
          )}
        </div>
      )}
    </>
  );
}
