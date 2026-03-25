"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useCallback } from "react";

export default function Filters() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const currentBeds = searchParams.get("beds") || "";
  const currentMaxRent = searchParams.get("maxRent") || "";

  const updateFilter = useCallback(
    (key: string, value: string) => {
      const params = new URLSearchParams(searchParams.toString());
      if (value) {
        params.set(key, value);
      } else {
        params.delete(key);
      }
      router.push(`/?${params.toString()}`);
    },
    [router, searchParams]
  );

  return (
    <div className="flex flex-wrap gap-4 items-center">
      <div>
        <label className="block text-xs font-medium text-gray-500 mb-1">
          Bedrooms
        </label>
        <select
          value={currentBeds}
          onChange={(e) => updateFilter("beds", e.target.value)}
          className="border border-gray-300 rounded-lg px-3 py-2 text-sm bg-white"
        >
          <option value="">Any</option>
          <option value="0">Studio</option>
          <option value="1">1 Bed</option>
          <option value="2">2 Beds</option>
          <option value="3">3+ Beds</option>
        </select>
      </div>
      <div>
        <label className="block text-xs font-medium text-gray-500 mb-1">
          Max Rent
        </label>
        <select
          value={currentMaxRent}
          onChange={(e) => updateFilter("maxRent", e.target.value)}
          className="border border-gray-300 rounded-lg px-3 py-2 text-sm bg-white"
        >
          <option value="">Any</option>
          <option value="1000">Under $1,000</option>
          <option value="1500">Under $1,500</option>
          <option value="2000">Under $2,000</option>
          <option value="2500">Under $2,500</option>
          <option value="3000">Under $3,000</option>
        </select>
      </div>
    </div>
  );
}
