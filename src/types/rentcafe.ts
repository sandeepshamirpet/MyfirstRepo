export interface RentCafeUnit {
  PropertyId: string;
  FloorplanId: string;
  FloorplanName: string;
  ApartmentId: string;
  ApartmentName: string;
  Beds: string;
  Baths: string;
  SQFT: string;
  MinimumRent: string;
  MaximumRent: string;
  Deposit: string;
  AvailableDate: string;
  UnitImageURLs: string[];
  FloorplanImageURL: string;
  VirtualTourURL: string;
  UnitStatus: string;
  Specials: string;
  Amenities: string;
  ApplyOnlineURL: string;
  PropertyName: string;
  PropertyAddress: string;
  PropertyCity: string;
  PropertyState: string;
  PropertyZip: string;
  PropertyLatitude: string;
  PropertyLongitude: string;
}

export interface AvailableHome {
  id: string;
  propertyId: string;
  propertyName: string;
  floorplanId: string;
  floorplanName: string;
  unitName: string;
  beds: number;
  baths: number;
  sqft: number;
  minRent: number;
  maxRent: number;
  deposit: number;
  availableDate: string;
  unitImages: string[];
  floorplanImage: string;
  virtualTourUrl: string;
  specials: string;
  amenities: string[];
  applyUrl: string;
  address: {
    street: string;
    city: string;
    state: string;
    zip: string;
    latitude: number;
    longitude: number;
  };
  lastUpdated: string;
}

export interface AvailabilityData {
  homes: AvailableHome[];
  lastFetched: string;
  totalCount: number;
}
