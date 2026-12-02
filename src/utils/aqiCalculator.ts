import { AQICategoryInfo, AQICategoryName } from '../types/airQuality';

interface Breakpoint {
  bpLo: number;
  bpHi: number;
  iLo: number;
  iHi: number;
}

export const AQI_CATEGORIES: AQICategoryInfo[] = [
  {
    name: 'Good',
    min: 0,
    max: 50,
    color: '#16A34A',
    badgeBg: '#ECFDF5',
    badgeText: '#15803D',
    borderTint: '#BBF7D0',
    shortExplanation: 'Minimal health impact. Air quality is clean and favourable for outdoor activity.',
    alertHeading: 'Favourable Air Quality',
    alertMessage: 'Air quality is relatively favourable. Continue normal precautions.',
    alertTone: 'green',
  },
  {
    name: 'Satisfactory',
    min: 51,
    max: 100,
    color: '#84CC16',
    badgeBg: '#F7FEE7',
    badgeText: '#4D7C0F',
    borderTint: '#D9F99D',
    shortExplanation: 'Acceptable air quality; minor breathing discomfort possible for unusually sensitive people.',
    alertHeading: 'Satisfactory Air Quality',
    alertMessage: 'Air quality is relatively favourable. Continue normal precautions.',
    alertTone: 'green',
  },
  {
    name: 'Moderate',
    min: 101,
    max: 200,
    color: '#EAB308',
    badgeBg: '#FEFCE8',
    badgeText: '#A16207',
    borderTint: '#FDE047',
    shortExplanation: 'Air quality may cause discomfort for sensitive individuals, children, and older adults.',
    alertHeading: 'Moderate Pollution Advisory',
    alertMessage: 'Sensitive individuals should monitor their outdoor exposure.',
    alertTone: 'amber',
  },
  {
    name: 'Poor',
    min: 201,
    max: 300,
    color: '#F97316',
    badgeBg: '#FFF7ED',
    badgeText: '#C2410C',
    borderTint: '#FDBA74',
    shortExplanation: 'Breathing discomfort may occur on prolonged exposure, especially for people with respiratory conditions.',
    alertHeading: 'Elevated Air Pollution Alert',
    alertMessage: 'Air pollution is elevated. Reduce prolonged outdoor exposure.',
    alertTone: 'orange',
  },
  {
    name: 'Very Poor',
    min: 301,
    max: 400,
    color: '#DC2626',
    badgeBg: '#FEF2F2',
    badgeText: '#B91C1C',
    borderTint: '#FCA5A5',
    shortExplanation: 'Respiratory illness risk increases on prolonged exposure; outdoor exertion should be minimized.',
    alertHeading: 'High Pollution Warning',
    alertMessage: 'High pollution detected. Minimize outdoor exposure.',
    alertTone: 'red',
  },
  {
    name: 'Severe',
    min: 401,
    max: 500,
    color: '#7F1D1D',
    badgeBg: '#FDF2F2',
    badgeText: '#7F1D1D',
    borderTint: '#F87171',
    shortExplanation: 'Hazardous air quality that can affect even healthy people and severely impact sensitive groups.',
    alertHeading: 'Severe Air Pollution Emergency',
    alertMessage: 'Severe air pollution. Avoid outdoor exposure as much as possible.',
    alertTone: 'maroon',
  },
];

const PM25_BREAKPOINTS: Breakpoint[] = [
  { bpLo: 0, bpHi: 30, iLo: 0, iHi: 50 },
  { bpLo: 31, bpHi: 60, iLo: 51, iHi: 100 },
  { bpLo: 61, bpHi: 90, iLo: 101, iHi: 200 },
  { bpLo: 91, bpHi: 120, iLo: 201, iHi: 300 },
  { bpLo: 121, bpHi: 250, iLo: 301, iHi: 400 },
  { bpLo: 251, bpHi: 380, iLo: 401, iHi: 500 },
];

const PM10_BREAKPOINTS: Breakpoint[] = [
  { bpLo: 0, bpHi: 50, iLo: 0, iHi: 50 },
  { bpLo: 51, bpHi: 100, iLo: 51, iHi: 100 },
  { bpLo: 101, bpHi: 250, iLo: 101, iHi: 200 },
  { bpLo: 251, bpHi: 350, iLo: 201, iHi: 300 },
  { bpLo: 351, bpHi: 430, iLo: 301, iHi: 400 },
  { bpLo: 431, bpHi: 510, iLo: 401, iHi: 500 },
];

/**
 * Computes CPCB-style linear sub-index interpolation:
 * Ip = [(Ihi - Ilo) / (BPhi - BPlo)] * (Cp - BPlo) + Ilo
 * Returns null for missing, NaN, or negative values.
 */
function calculateSubIndex(concentration: number | null | undefined, breakpoints: Breakpoint[]): number | null {
  if (concentration === null || concentration === undefined || !Number.isFinite(concentration) || concentration < 0) {
    return null;
  }

  const cp = concentration;

  for (let idx = 0; idx < breakpoints.length; idx++) {
    const bp = breakpoints[idx];
    const prevBp = idx > 0 ? breakpoints[idx - 1] : null;

    // Bridge continuous decimal concentrations between discrete integer breakpoints (e.g. 30.4 between 30 and 31)
    if (prevBp && cp > prevBp.bpHi && cp < bp.bpLo) {
      return bp.iLo;
    }

    if (cp >= bp.bpLo && cp <= bp.bpHi) {
      const ip = ((bp.iHi - bp.iLo) / (bp.bpHi - bp.bpLo)) * (cp - bp.bpLo) + bp.iLo;
      return Math.round(ip);
    }
  }

  // Above the highest defined upper breakpoint, cap at 500 (Severe)
  const highest = breakpoints[breakpoints.length - 1];
  if (cp > highest.bpHi) {
    return 500;
  }

  return null;
}

export function calculatePM25SubIndex(pm25: number | null | undefined): number | null {
  return calculateSubIndex(pm25, PM25_BREAKPOINTS);
}

export function calculatePM10SubIndex(pm10: number | null | undefined): number | null {
  return calculateSubIndex(pm10, PM10_BREAKPOINTS);
}

export function calculateIndicativeAQI(
  pm25: number | null | undefined,
  pm10: number | null | undefined
): {
  aqi: number | null;
  pm25SubIndex: number | null;
  pm10SubIndex: number | null;
  dominantPollutant: 'PM2.5' | 'PM10' | null;
} {
  const pm25Sub = calculatePM25SubIndex(pm25);
  const pm10Sub = calculatePM10SubIndex(pm10);

  if (pm25Sub === null && pm10Sub === null) {
    return {
      aqi: null,
      pm25SubIndex: null,
      pm10SubIndex: null,
      dominantPollutant: null,
    };
  }

  if (pm25Sub !== null && (pm10Sub === null || pm25Sub >= pm10Sub)) {
    return {
      aqi: pm25Sub,
      pm25SubIndex: pm25Sub,
      pm10SubIndex: pm10Sub,
      dominantPollutant: 'PM2.5',
    };
  }

  return {
    aqi: pm10Sub,
    pm25SubIndex: pm25Sub,
    pm10SubIndex: pm10Sub,
    dominantPollutant: 'PM10',
  };
}

export function getAQICategory(aqi: number | null | undefined): AQICategoryInfo | null {
  if (aqi === null || aqi === undefined || !Number.isFinite(aqi) || aqi < 0) {
    return null;
  }

  const clamped = Math.min(500, Math.max(0, Math.round(aqi)));

  for (const cat of AQI_CATEGORIES) {
    if (clamped >= cat.min && clamped <= cat.max) {
      return cat;
    }
  }

  return AQI_CATEGORIES[AQI_CATEGORIES.length - 1];
}

export function getAQICategoryColor(categoryName: AQICategoryName | null): string {
  const found = AQI_CATEGORIES.find((c) => c.name === categoryName);
  return found ? found.color : '#64748B';
}
