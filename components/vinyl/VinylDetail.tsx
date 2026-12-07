/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import Icon from "@/components/Icon";
import type { VinylRecordWithTracks } from "@/types";

function duration(seconds: number | null) {
  if (!seconds) return "—";
  return `${Math.floor(seconds / 60)}:${(seconds % 60).toString().padStart(2, "0")}`;
}

export default function VinylDetail({
  record,
}: {
  record: VinylRecordWithTracks;
}) {
  const multiDisc = record.tracks.some((track) => track.discNumber > 1);
  return (
    <>
      <Link className="back-link" href="/vinyl">
        <Icon name="arrow-left" /> Back to the collection
      </Link>
      <article className="record-detail">
        <div className="record-cover">
          {record.coverUrl ? (
            <img
              src={record.coverUrl}
              alt={`${record.title} by ${record.artist}`}
            />
          ) : (
            <div className="vinyl-placeholder">
              <span className="decorative-record" aria-hidden="true">
                <span />
              </span>
            </div>
          )}
        </div>
        <div className="record-info">
          <p className="eyebrow">FROM THE COLLECTION / VINYL</p>
          <h1>{record.title}</h1>
          <p className="record-artist">{record.artist}</p>
          <div className="collection-stats">
            {record.year && (
              <span>
                <strong>{record.year}</strong> released
              </span>
            )}
            <span>
              <strong>{record.trackCount}</strong> tracks
            </span>
          </div>
          {record.tracks.length > 0 ? (
            <table className="record-tracklist">
              <caption className="sr-only">
                Track listing for {record.title}
              </caption>
              <thead>
                <tr>
                  <th scope="col">NO.</th>
                  <th scope="col">TRACK LISTING</th>
                  <th scope="col">TIME</th>
                </tr>
              </thead>
              <tbody>
                {record.tracks.map((track) => (
                  <tr key={track.id}>
                    <td>
                      {multiDisc
                        ? `${track.discNumber}.${track.trackNumber}`
                        : String(track.trackNumber).padStart(2, "0")}
                    </td>
                    <td>{track.title}</td>
                    <td>{duration(track.duration)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p className="body-copy" style={{ marginTop: 32 }}>
              The track listing hasn’t been added for this record yet.
            </p>
          )}
        </div>
      </article>
    </>
  );
}
