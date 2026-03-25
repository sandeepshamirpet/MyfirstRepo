import { RentCafeUnit, AvailableHome } from "@/types/rentcafe";

const RENTCAFE_BASE_URL =
  "https://api.rentcafe.com/rentcafeapi.aspx";

interface FetchOptions {
  apiToken: string;
  propertyCode?: string;
  companyCode?: string;
}

export async function fetchAvailableUnits(
  options: FetchOptions
): Promise<AvailableHome[]> {
  const { apiToken, propertyCode, companyCode } = options;

  const params = new URLSearchParams({
    requestType: "apartmentavailability",
    APIToken: apiToken,
  });

  if (propertyCode) {
    params.set("propertyCode", propertyCode);
  } else if (companyCode) {
    params.set("companyCode", companyCode);
  } else {
    throw new Error(
      "Either propertyCode or companyCode must be provided"
    );
  }

  const url = `${RENTCAFE_BASE_URL}?${params.toString()}`;
  console.log(`[RentCafe] Fetching availability from API...`);

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(
      `RentCafe API error: ${response.status} ${response.statusText}`
    );
  }

  const data = await response.json();

  if (data?.Error) {
    throw new Error(`RentCafe API returned error: ${data.Error}`);
  }

  const units: RentCafeUnit[] = Array.isArray(data) ? data : [];
  console.log(`[RentCafe] Received ${units.length} units`);

  return units.map(transformUnit);
}

function transformUnit(unit: RentCafeUnit): AvailableHome {
  return {
    id: `${unit.PropertyId}-${unit.ApartmentName}`,
    propertyId: unit.PropertyId || "",
    propertyName: unit.PropertyName || "",
    floorplanId: unit.FloorplanId || "",
    floorplanName: unit.FloorplanName || "",
    unitName: unit.ApartmentName || "",
    beds: parseFloat(unit.Beds) || 0,
    baths: parseFloat(unit.Baths) || 0,
    sqft: parseInt(unit.SQFT, 10) || 0,
    minRent: parseFloat(unit.MinimumRent) || 0,
    maxRent: parseFloat(unit.MaximumRent) || 0,
    deposit: parseFloat(unit.Deposit) || 0,
    availableDate: unit.AvailableDate || "",
    unitImages: Array.isArray(unit.UnitImageURLs)
      ? unit.UnitImageURLs
      : unit.UnitImageURLs
        ? [unit.UnitImageURLs]
        : [],
    floorplanImage: unit.FloorplanImageURL || "",
    virtualTourUrl: unit.VirtualTourURL || "",
    specials: unit.Specials || "",
    amenities: unit.Amenities
      ? unit.Amenities.split(",").map((a) => a.trim()).filter(Boolean)
      : [],
    applyUrl: unit.ApplyOnlineURL || "",
    address: {
      street: unit.PropertyAddress || "",
      city: unit.PropertyCity || "",
      state: unit.PropertyState || "",
      zip: unit.PropertyZip || "",
      latitude: parseFloat(unit.PropertyLatitude) || 0,
      longitude: parseFloat(unit.PropertyLongitude) || 0,
    },
    lastUpdated: new Date().toISOString(),
  };
}
