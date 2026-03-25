import { NextRequest, NextResponse } from "next/server";
import { loadAvailability } from "@/lib/data-store";

/**
 * GET /api/availability
 *
 * Returns cached availability data.
 * Supports optional query params for filtering:
 *   ?beds=2       - filter by bedroom count
 *   ?minRent=1000 - minimum rent
 *   ?maxRent=2000 - maximum rent
 */
export async function GET(request: NextRequest) {
  const data = loadAvailability();

  const params = request.nextUrl.searchParams;
  const bedsFilter = params.get("beds");
  const minRentFilter = params.get("minRent");
  const maxRentFilter = params.get("maxRent");

  let filtered = data.homes;

  if (bedsFilter) {
    const beds = parseInt(bedsFilter, 10);
    filtered = filtered.filter((h) => h.beds === beds);
  }

  if (minRentFilter) {
    const min = parseFloat(minRentFilter);
    filtered = filtered.filter((h) => h.minRent >= min);
  }

  if (maxRentFilter) {
    const max = parseFloat(maxRentFilter);
    filtered = filtered.filter((h) => h.minRent <= max);
  }

  return NextResponse.json({
    homes: filtered,
    totalCount: filtered.length,
    lastFetched: data.lastFetched,
  });
}
