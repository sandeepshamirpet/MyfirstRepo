import { Suspense } from "react";
import { loadAvailability } from "@/lib/data-store";
import HomeCard from "@/components/HomeCard";
import Filters from "@/components/Filters";

interface PageProps {
  searchParams: Promise<{ beds?: string; minRent?: string; maxRent?: string }>;
}

export const dynamic = "force-dynamic";

export default async function HomePage({ searchParams }: PageProps) {
  const params = await searchParams;
  const data = loadAvailability();

  let homes = data.homes;

  if (params.beds) {
    const beds = parseInt(params.beds, 10);
    homes = homes.filter((h) => h.beds === beds);
  }
  if (params.minRent) {
    const min = parseFloat(params.minRent);
    homes = homes.filter((h) => h.minRent >= min);
  }
  if (params.maxRent) {
    const max = parseFloat(params.maxRent);
    homes = homes.filter((h) => h.minRent <= max);
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Available Homes</h1>
        <p className="text-gray-600">
          {data.totalCount > 0
            ? `${homes.length} home${homes.length !== 1 ? "s" : ""} available`
            : "No availability data yet. Waiting for the next scheduled fetch."}
        </p>
        {data.lastFetched && (
          <p className="text-xs text-gray-400 mt-1">
            Last updated: {new Date(data.lastFetched).toLocaleString()}
          </p>
        )}
      </div>

      <div className="mb-6">
        <Suspense>
          <Filters />
        </Suspense>
      </div>

      {homes.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {homes.map((home) => (
            <HomeCard key={home.id} home={home} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 text-gray-500">
          <p className="text-lg font-medium">No homes match your filters</p>
          <p className="mt-1 text-sm">
            Try adjusting your search criteria
          </p>
        </div>
      )}
    </div>
  );
}
