/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import type { VinylRecord } from "@/types";

export default function VinylCard({
  record,
  index = 0,
}: {
  record: VinylRecord;
  index?: number;
}) {
  return (
    <Link
      href={`/vinyl/${encodeURIComponent(record.id)}`}
      className="vinyl-card"
    >
      <div className="vinyl-artwork">
        {record.coverUrl ? (
          <img
            src={record.coverUrl}
            alt={`${record.title} album artwork`}
            loading="lazy"
          />
        ) : (
          <div className="vinyl-placeholder" aria-label="No album artwork">
            <span className="decorative-record" aria-hidden="true">
              <span>ew.</span>
            </span>
          </div>
        )}
        {record.year && <span className="vinyl-year">{record.year}</span>}
      </div>
      <div className="vinyl-caption">
        <span className="vinyl-index">
          {String(index + 1).padStart(2, "0")}
        </span>
        <div>
          <h2>{record.title}</h2>
          <p>{record.artist}</p>
        </div>
      </div>
    </Link>
  );
}
