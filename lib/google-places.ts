const PLACES_API_BASE = "https://places.googleapis.com/v1/places";

interface PlaceSearchResult {
  id: string;
  displayName: { text: string };
  formattedAddress: string;
  location: { latitude: number; longitude: number };
  primaryType?: string;
  rating?: number;
  userRatingCount?: number;
  internationalPhoneNumber?: string;
  websiteUri?: string;
  photos?: { name: string }[];
  editorialSummary?: { text: string };
}

interface NearbySearchResponse {
  places: PlaceSearchResult[];
}

export async function searchNearbyPlaces(
  lat: number,
  lng: number,
  radius: number = 5000,
  type?: string
): Promise<PlaceSearchResult[]> {
  const apiKey = process.env.GOOGLE_PLACES_API_KEY;
  if (!apiKey) return [];

  const body: Record<string, unknown> = {
    locationRestriction: {
      circle: {
        center: { latitude: lat, longitude: lng },
        radius,
      },
    },
    maxResultCount: 20,
    languageCode: "en",
  };

  if (type) {
    body.includedTypes = [type];
  }

  const response = await fetch(`${PLACES_API_BASE}:searchNearby`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Goog-Api-Key": apiKey,
      "X-Goog-FieldMask":
        "places.id,places.displayName,places.formattedAddress,places.location,places.primaryType,places.rating,places.userRatingCount,places.internationalPhoneNumber,places.websiteUri,places.photos,places.editorialSummary",
    },
    body: JSON.stringify(body),
  });

  if (!response.ok) return [];

  const data: NearbySearchResponse = await response.json();
  return data.places || [];
}

export async function getPlaceDetails(
  placeId: string
): Promise<PlaceSearchResult | null> {
  const apiKey = process.env.GOOGLE_PLACES_API_KEY;
  if (!apiKey) return null;

  const response = await fetch(`${PLACES_API_BASE}/${placeId}`, {
    headers: {
      "X-Goog-Api-Key": apiKey,
      "X-Goog-FieldMask":
        "id,displayName,formattedAddress,location,primaryType,rating,userRatingCount,internationalPhoneNumber,websiteUri,photos,editorialSummary",
    },
  });

  if (!response.ok) return null;
  return response.json();
}

export function getPlacePhotoUrl(
  photoReference: string,
  maxWidth: number = 400
): string {
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
  return `https://places.googleapis.com/v1/${photoReference}/media?maxWidthPx=${maxWidth}&key=${apiKey}`;
}
