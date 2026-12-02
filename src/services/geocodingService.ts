import { CityLocation } from '../types/airQuality';

export const POPULAR_CITIES: CityLocation[] = [
  {
    id: 1264527,
    name: 'Chennai',
    admin1: 'Tamil Nadu',
    country: 'India',
    latitude: 13.0878,
    longitude: 80.2785,
    timezone: 'Asia/Kolkata',
  },
  {
    id: 1273865,
    name: 'Coimbatore',
    admin1: 'Tamil Nadu',
    country: 'India',
    latitude: 11.0055,
    longitude: 76.9661,
    timezone: 'Asia/Kolkata',
  },
  {
    id: 1277333,
    name: 'Bengaluru',
    admin1: 'Karnataka',
    country: 'India',
    latitude: 12.9719,
    longitude: 77.5937,
    timezone: 'Asia/Kolkata',
  },
  {
    id: 1273294,
    name: 'Delhi',
    admin1: 'Delhi',
    country: 'India',
    latitude: 28.6519,
    longitude: 77.2315,
    timezone: 'Asia/Kolkata',
  },
  {
    id: 1275339,
    name: 'Mumbai',
    admin1: 'Maharashtra',
    country: 'India',
    latitude: 19.0728,
    longitude: 72.8826,
    timezone: 'Asia/Kolkata',
  },
  {
    id: 1269843,
    name: 'Hyderabad',
    admin1: 'Telangana',
    country: 'India',
    latitude: 17.3841,
    longitude: 78.4564,
    timezone: 'Asia/Kolkata',
  },
  {
    id: 1275004,
    name: 'Kolkata',
    admin1: 'West Bengal',
    country: 'India',
    latitude: 22.5626,
    longitude: 88.363,
    timezone: 'Asia/Kolkata',
  },
  {
    id: 1259229,
    name: 'Pune',
    admin1: 'Maharashtra',
    country: 'India',
    latitude: 18.5196,
    longitude: 73.8553,
    timezone: 'Asia/Kolkata',
  },
];

export const DEFAULT_CITY: CityLocation = POPULAR_CITIES[0];

interface OpenMeteoGeocodingResult {
  id: number;
  name: string;
  admin1?: string;
  country?: string;
  latitude: number;
  longitude: number;
  timezone?: string;
}

interface OpenMeteoGeocodingResponse {
  results?: OpenMeteoGeocodingResult[];
}

export async function searchCities(query: string, signal?: AbortSignal): Promise<CityLocation[]> {
  const trimmed = query.trim();
  if (trimmed.length < 2) {
    return [];
  }

  const url = new URL('https://geocoding-api.open-meteo.com/v1/search');
  url.searchParams.set('name', trimmed);
  url.searchParams.set('count', '10');
  url.searchParams.set('language', 'en');
  url.searchParams.set('format', 'json');

  const response = await fetch(url.toString(), { signal });

  if (response.status === 429) {
    throw new Error('City search rate limit reached. Please wait a moment before searching again.');
  }

  if (!response.ok) {
    throw new Error(`Unable to search cities right now (HTTP ${response.status}).`);
  }

  const data: OpenMeteoGeocodingResponse = await response.json();

  if (!data.results || data.results.length === 0) {
    return [];
  }

  return data.results.map((item) => ({
    id: item.id,
    name: item.name,
    admin1: item.admin1,
    country: item.country ?? 'Unknown',
    latitude: item.latitude,
    longitude: item.longitude,
    timezone: item.timezone,
  }));
}
