export interface CityLocation {
  id: number;
  name: string;
  admin1?: string;
  country: string;
  latitude: number;
  longitude: number;
  timezone?: string;
}

export type HealthProfileId = 'child' | 'elderly' | 'asthma' | 'normal';

export type AQICategoryName =
  | 'Good'
  | 'Satisfactory'
  | 'Moderate'
  | 'Poor'
  | 'Very Poor'
  | 'Severe';

export interface AQICategoryInfo {
  name: AQICategoryName;
  min: number;
  max: number;
  color: string;
  badgeBg: string;
  badgeText: string;
  borderTint: string;
  shortExplanation: string;
  alertHeading: string;
  alertMessage: string;
  alertTone: 'green' | 'amber' | 'orange' | 'red' | 'maroon';
}

export interface HourlyForecastPoint {
  isoTime: string;
  hourLabel: string;
  fullTimeLabel: string;
  pm25: number | null;
  pm10: number | null;
  aqi: number | null;
  category: AQICategoryName | null;
  color: string;
}

export interface AirQualityData {
  city: CityLocation;
  currentPm25: number | null;
  currentPm10: number | null;
  currentAqi: number | null;
  pm25SubIndex: number | null;
  pm10SubIndex: number | null;
  dominantPollutant: 'PM2.5' | 'PM10' | null;
  category: AQICategoryInfo | null;
  currentObservationTime: string | null;
  timezone: string;
  fetchedAt: string;
  hourlyForecast: HourlyForecastPoint[];
  isDemoMode: boolean;
}

export interface HealthProfileOption {
  id: HealthProfileId;
  label: string;
  shortLabel: string;
  description: string;
}

export interface HealthRecommendationResult {
  profile: HealthProfileId;
  profileLabel: string;
  categoryName: AQICategoryName;
  primaryAdvice: string;
  actionTips: [string, string, string];
  severityLevel: 'low' | 'guarded' | 'elevated' | 'high' | 'very-high' | 'critical';
  accentColor: string;
  tintBg: string;
  borderTint: string;
}

export interface BestTimeWindowResult {
  hasSuitableWindow: boolean;
  windowLabel: string | null;
  averageAqi: number | null;
  summaryText: string;
  cautionNote: string;
}
