import { getAllRecords } from "@/lib/vinyl";
import VinylCollection from "@/components/vinyl/VinylCollection";

export default async function VinylPage() {
  const records = await getAllRecords();
  const stats = {
    totalRecords: records.length,
    totalTracks: records.reduce((sum, record) => sum + record.trackCount, 0),
    uniqueArtists: new Set(records.map((record) => record.artist)).size,
  };

  return <VinylCollection records={records} stats={stats} />;
}
