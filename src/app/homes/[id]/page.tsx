import { notFound } from "next/navigation";
import { loadAvailability } from "@/lib/data-store";

interface PageProps {
  params: Promise<{ id: string }>;
}

export const dynamic = "force-dynamic";

export default async function HomeDetailPage({ params }: PageProps) {
  const { id } = await params;
  const data = loadAvailability();
  const home = data.homes.find((h) => h.id === decodeURIComponent(id));

  if (!home) {
    notFound();
  }

  const imageUrl = home.unitImages[0] || home.floorplanImage || null;

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <a
        href="/"
        className="text-blue-600 hover:text-blue-800 text-sm mb-6 inline-block"
      >
        &larr; Back to all homes
      </a>

      {/* Hero Image */}
      <div className="aspect-video bg-gray-200 rounded-xl overflow-hidden mb-8">
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={`${home.floorplanName} - Unit ${home.unitName}`}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-400">
            No image available
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Details */}
        <div className="lg:col-span-2 space-y-6">
          <div>
            <h1 className="text-3xl font-bold mb-1">{home.floorplanName}</h1>
            <p className="text-gray-500">Unit {home.unitName}</p>
            {home.propertyName && (
              <p className="text-gray-600 mt-1">{home.propertyName}</p>
            )}
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="bg-white p-4 rounded-lg border border-gray-200 text-center">
              <p className="text-2xl font-bold text-blue-700">
                {home.beds}
              </p>
              <p className="text-xs text-gray-500">
                Bedroom{home.beds !== 1 ? "s" : ""}
              </p>
            </div>
            <div className="bg-white p-4 rounded-lg border border-gray-200 text-center">
              <p className="text-2xl font-bold text-blue-700">
                {home.baths}
              </p>
              <p className="text-xs text-gray-500">
                Bathroom{home.baths !== 1 ? "s" : ""}
              </p>
            </div>
            <div className="bg-white p-4 rounded-lg border border-gray-200 text-center">
              <p className="text-2xl font-bold text-blue-700">
                {home.sqft > 0 ? home.sqft.toLocaleString() : "—"}
              </p>
              <p className="text-xs text-gray-500">Sq Ft</p>
            </div>
            <div className="bg-white p-4 rounded-lg border border-gray-200 text-center">
              <p className="text-2xl font-bold text-blue-700">
                ${home.deposit > 0 ? home.deposit.toLocaleString() : "—"}
              </p>
              <p className="text-xs text-gray-500">Deposit</p>
            </div>
          </div>

          {/* Specials */}
          {home.specials && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <h2 className="font-semibold text-red-800 mb-1">
                Current Special
              </h2>
              <p className="text-red-700 text-sm">{home.specials}</p>
            </div>
          )}

          {/* Amenities */}
          {home.amenities.length > 0 && (
            <div>
              <h2 className="text-xl font-semibold mb-3">Amenities</h2>
              <div className="flex flex-wrap gap-2">
                {home.amenities.map((amenity) => (
                  <span
                    key={amenity}
                    className="bg-gray-100 text-gray-700 text-sm px-3 py-1 rounded-full"
                  >
                    {amenity}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Floor Plan Image */}
          {home.floorplanImage && (
            <div>
              <h2 className="text-xl font-semibold mb-3">Floor Plan</h2>
              <img
                src={home.floorplanImage}
                alt={`${home.floorplanName} floor plan`}
                className="max-w-md rounded-lg border border-gray-200"
              />
            </div>
          )}

          {/* Virtual Tour */}
          {home.virtualTourUrl && (
            <div>
              <h2 className="text-xl font-semibold mb-3">Virtual Tour</h2>
              <a
                href={home.virtualTourUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-blue-100 text-blue-700 font-medium px-4 py-2 rounded-lg hover:bg-blue-200 transition-colors"
              >
                Take a Virtual Tour
              </a>
            </div>
          )}

          {/* Location */}
          {home.address.street && (
            <div>
              <h2 className="text-xl font-semibold mb-3">Location</h2>
              <p className="text-gray-700">
                {home.address.street}
                <br />
                {home.address.city}, {home.address.state} {home.address.zip}
              </p>
              {home.address.latitude !== 0 && home.address.longitude !== 0 && (
                <a
                  href={`https://www.google.com/maps?q=${home.address.latitude},${home.address.longitude}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:text-blue-800 text-sm mt-2 inline-block"
                >
                  View on Google Maps
                </a>
              )}
            </div>
          )}
        </div>

        {/* Sidebar - Pricing & Apply */}
        <div className="space-y-4">
          <div className="bg-white p-6 rounded-xl border border-gray-200 sticky top-4">
            <p className="text-3xl font-bold text-blue-700 mb-1">
              ${home.minRent.toLocaleString()}
              {home.maxRent > home.minRent &&
                ` - $${home.maxRent.toLocaleString()}`}
            </p>
            <p className="text-sm text-gray-500 mb-4">per month</p>

            <p className="text-sm text-gray-600 mb-4">
              Available{" "}
              {home.availableDate
                ? new Date(home.availableDate).toLocaleDateString()
                : "Now"}
            </p>

            {home.applyUrl ? (
              <a
                href={home.applyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full bg-blue-700 text-white text-center font-semibold py-3 rounded-lg hover:bg-blue-800 transition-colors"
              >
                Apply Now
              </a>
            ) : (
              <button
                disabled
                className="block w-full bg-gray-300 text-gray-500 text-center font-semibold py-3 rounded-lg cursor-not-allowed"
              >
                Contact for Details
              </button>
            )}

            <p className="text-xs text-gray-400 mt-4 text-center">
              Last updated:{" "}
              {new Date(home.lastUpdated).toLocaleDateString()}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
