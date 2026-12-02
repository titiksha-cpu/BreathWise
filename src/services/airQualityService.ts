import { AirQualityData, CityLocation, HourlyForecastPoint } from '../types/airQuality';
import { calculateIndicativeAQI, getAQICategory } from '../utils/aqiCalculator';

interface OpenMeteoAirQualityResponse {
  latitude: number;
  longitude: number;
  timezone: string;
  current?: {
    time?: string;
    pm2_5?: number | null;
    pm10?: number | null;
  };
  hourly?: {
    time?: string[];
    pm2_5?: Array<number | null>;
    pm10?: Array<number | null>;
  };
}

function formatHourLabel(isoTime: string): string {
  const match = isoTime.match(/T(\d{2}):(\d{2})/);
  if (!match) return isoTime;
  const hour24 = parseInt(match[1], 10);
  if (hour24 === 0) return '12 AM';
  if (hour24 === 12) return '12 PM';
  return hour24 < 12 ? `${hour24} AM` : `${hour24 - 12} PM`;
}

export function formatLocalTimestamp(isoTime: string | null): string {
  if (!isoTime) return 'Time unavailable';
  const match = isoTime.match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/);
  if (!match) return isoTime;

  const [, year, month, day, hourStr, minute] = match;
  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const monthLabel = monthNames[Math.max(0, Math.min(11, parseInt(month, 10) - 1))];
  const hour24 = parseInt(hourStr, 10);
  const period = hour24 >= 12 ? 'PM' : 'AM';
  const hour12 = hour24 % 12 === 0 ? 12 : hour24 % 12;

  return `${parseInt(day, 10)} ${monthLabel} ${year}, ${hour12}:${minute} ${period}`;
}

function sanitizeConcentration(value: unknown): number | null {
  if (typeof value !== 'number' || !Number.isFinite(value) || value < 0) {
    return null;
  }
  return Math.round(value * 10) / 10;
}

export async function fetchAirQualityForCity(
  city: CityLocation,
  signal?: AbortSignal
): Promise<AirQualityData> {
  const url = new URL('https://air-quality-api.open-meteo.com/v1/air-quality');
  url.searchParams.set('latitude', String(city.latitude));
  url.searchParams.set('longitude', String(city.longitude));
  url.searchParams.set('hourly', 'pm2_5,pm10');
  url.searchParams.set('current', 'pm2_5,pm10');
  url.searchParams.set('forecast_days', '2');
  url.searchParams.set('timezone', 'auto');

  const response = await fetch(url.toString(), { signal });

  if (response.status === 429) {
    const err = new Error('Open-Meteo API rate limit reached. Please wait a moment and retry.');
    (err as Error & { isRateLimit?: boolean }).isRateLimit = true;
    throw err;
  }

  if (!response.ok) {
    throw new Error(`Unable to fetch air-quality forecast (HTTP ${response.status}).`);
  }

  const payload: OpenMeteoAirQualityResponse = await response.json();

  if (!payload.hourly?.time || payload.hourly.time.length === 0) {
    throw new Error('Air-quality forecast data was unavailable for this location.');
  }

  const times = payload.hourly.time;
  const pm25Series = payload.hourly.pm2_5 ?? [];
  const pm10Series = payload.hourly.pm10 ?? [];

  const currentTimeStr = payload.current?.time ?? null;
  const currentHourPrefix = currentTimeStr ? currentTimeStr.slice(0, 13) : null;

  let startIndex = 0;
  if (currentHourPrefix) {
    const matchedIdx = times.findIndex((t) => t.startsWith(currentHourPrefix));
    if (matchedIdx !== -1) {
      startIndex = matchedIdx;
    }
  }

  const next24Count = Math.min(24, times.length - startIndex);
  const hourlyForecast: HourlyForecastPoint[] = [];

  for (let offset = 0; offset < next24Count; offset++) {
    const idx = startIndex + offset;
    const isoTime = times[idx];
    const pm25 = sanitizeConcentration(pm25Series[idx]);
    const pm10 = sanitizeConcentration(pm10Series[idx]);
    const { aqi } = calculateIndicativeAQI(pm25, pm10);
    const cat = getAQICategory(aqi);

    hourlyForecast.push({
      isoTime,
      hourLabel: formatHourLabel(isoTime),
      fullTimeLabel: formatLocalTimestamp(isoTime),
      pm25,
      pm10,
      aqi,
      category: cat ? cat.name : null,
      color: cat ? cat.color : '#64748B',
    });
  }

  const currentPm25 =
    sanitizeConcentration(payload.current?.pm2_5) ??
    sanitizeConcentration(pm25Series[startIndex]);
  const currentPm10 =
    sanitizeConcentration(payload.current?.pm10) ??
    sanitizeConcentration(pm10Series[startIndex]);

  const { aqi: currentAqi, pm25SubIndex, pm10SubIndex, dominantPollutant } = calculateIndicativeAQI(
    currentPm25,
    currentPm10
  );
  const category = getAQICategory(currentAqi);

  return {
    city,
    currentPm25,
    currentPm10,
    currentAqi,
    pm25SubIndex,
    pm10SubIndex,
    dominantPollutant,
    category,
    currentObservationTime: currentTimeStr ?? times[startIndex] ?? null,
    timezone: payload.timezone || city.timezone || 'Local Time',
    fetchedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
    hourlyForecast,
    isDemoMode: false,
  };
}

/**
 * Explicit demonstration mode fallback (only triggered when user explicitly opts in after a live API error).
 * Never mixed with live API responses.
 */
export function buildDemoAirQualityData(city: CityLocation): AirQualityData {
  const now = new Date();
  const baseHour = now.getHours();
  const demoPoints: HourlyForecastPoint[] = [];

  for (let i = 0; i < 24; i++) {
    const d = new Date(now.getTime() + i * 3600 * 1000);
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    const hh = String(d.getHours()).padStart(2, '0');
    const isoTime = `${yyyy}-${mm}-${dd}T${hh}:00`;

    // Diurnal wave pattern for illustrative demonstration mode
    const hourOfDay = (baseHour + i) % 24;
    const rushFactor =
      hourOfDay >= 7 && hourOfDay <= 10 ? 18 : hourOfDay >= 18 && hourOfDay <= 22 ? 22 : 0;
    const afternoonDrop = hourOfDay >= 13 && hourOfDay <= 16 ? -14 : 0;

    const pm25 = Math.max(18, Math.round((44 + rushFactor + afternoonDrop + (i % 5) * 2) * 10) / 10);
    const pm10 = Math.max(32, Math.round((82 + rushFactor * 1.4 + afternoonDrop + (i % 4) * 3) * 10) / 10);

    const { aqi } = calculateIndicativeAQI(pm25, pm10);
    const cat = getAQICategory(aqi);

    demoPoints.push({
      isoTime,
      hourLabel: formatHourLabel(isoTime),
      fullTimeLabel: formatLocalTimestamp(isoTime),
      pm25,
      pm10,
      aqi,
      category: cat ? cat.name : null,
      color: cat ? cat.color : '#64748B',
    });
  }

  const first = demoPoints[0];
  const { aqi, pm25SubIndex, pm10SubIndex, dominantPollutant } = calculateIndicativeAQI(
    first.pm25,
    first.pm10
  );

  return {
    city,
    currentPm25: first.pm25,
    currentPm10: first.pm10,
    currentAqi: aqi,
    pm25SubIndex,
    pm10SubIndex,
    dominantPollutant,
    category: getAQICategory(aqi),
    currentObservationTime: first.isoTime,
    timezone: city.timezone || 'Local Time',
    fetchedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
    hourlyForecast: demoPoints,
    isDemoMode: true,
  };
}
