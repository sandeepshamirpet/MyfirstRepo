import { AvailableHome } from "@/types/rentcafe";

interface HomeCardProps {
  home: AvailableHome;
}

export default function HomeCard({ home }: HomeCardProps) {
  const imageUrl =
    home.unitImages[0] || home.floorplanImage || null;

  return (
    <a
      href={`/homes/${encodeURIComponent(home.id)}`}
      className="block bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow"
    >
      <div className="aspect-video bg-gray-200 relative">
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={`${home.floorplanName} - ${home.unitName}`}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-400 text-sm">
            No image available
          </div>
        )}
        {home.specials && (
          <span className="absolute top-2 left-2 bg-red-600 text-white text-xs font-semibold px-2 py-1 rounded">
            Special
          </span>
        )}
      </div>
      <div className="p-4">
        <div className="flex items-baseline justify-between mb-1">
          <h3 className="font-semibold text-lg text-gray-900">
            {home.floorplanName}
          </h3>
          <span className="text-blue-700 font-bold">
            ${home.minRent.toLocaleString()}
            {home.maxRent > home.minRent &&
              ` - $${home.maxRent.toLocaleString()}`}
            /mo
          </span>
        </div>
        <p className="text-sm text-gray-500 mb-2">Unit {home.unitName}</p>
        <div className="flex gap-4 text-sm text-gray-600">
          <span>{home.beds} Bed{home.beds !== 1 ? "s" : ""}</span>
          <span>{home.baths} Bath{home.baths !== 1 ? "s" : ""}</span>
          {home.sqft > 0 && <span>{home.sqft.toLocaleString()} sqft</span>}
        </div>
        <p className="text-xs text-gray-400 mt-2">
          Available{" "}
          {home.availableDate
            ? new Date(home.availableDate).toLocaleDateString()
            : "Now"}
        </p>
      </div>
    </a>
  );
}
