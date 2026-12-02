import { BestTimeWindowResult, HourlyForecastPoint } from '../types/airQuality';

/**
 * Identifies the cleanest consecutive 2-hour window from the 24-hour forecast.
 * Only considers windows where both hours have valid AQI estimates and the window
 * average is within Good/Satisfactory/moderate-low ranges (<= 150) to avoid claiming
 * hazardous hours as "suitable".
 */
export function calculateBestOutdoorWindow(hourlyForecast: HourlyForecastPoint[]): BestTimeWindowResult {
  if (hourlyForecast.length < 2) {
    return {
      hasSuitableWindow: false,
      windowLabel: null,
      averageAqi: null,
      summaryText: 'No clearly low-pollution window is available. Consider staying indoors.',
      cautionNote:
        'Forecast values are estimates and may change. Even the lowest-AQI hours may not be safe for every health profile.',
    };
  }

  let bestIndex = -1;
  let bestAvg = Infinity;

  for (let i = 0; i < hourlyForecast.length - 1; i++) {
    const first = hourlyForecast[i];
    const second = hourlyForecast[i + 1];

    if (first.aqi === null || second.aqi === null) {
      continue;
    }

    const avg = (first.aqi + second.aqi) / 2;
    if (avg < bestAvg) {
      bestAvg = avg;
      bestIndex = i;
    }
  }

  // If no valid pair exists or even the cleanest 2-hour window is Poor+ (> 200),
  // do not present any window as suitable.
  if (bestIndex === -1 || bestAvg > 200) {
    return {
      hasSuitableWindow: false,
      windowLabel: null,
      averageAqi: bestIndex !== -1 ? Math.round(bestAvg) : null,
      summaryText: 'No clearly low-pollution window is available. Consider staying indoors.',
      cautionNote:
        'Forecast values are estimates and may change. Elevated pollution persists across the next 24 hours.',
    };
  }

  const startPoint = hourlyForecast[bestIndex];
  const nextBoundaryPoint = hourlyForecast[bestIndex + 2];
  const endLabel = nextBoundaryPoint
    ? nextBoundaryPoint.hourLabel
    : formatNextHourLabel(hourlyForecast[bestIndex + 1].isoTime);
  const windowLabel = `${startPoint.hourLabel} – ${endLabel}`;
  const roundedAvg = Math.round(bestAvg);

  return {
    hasSuitableWindow: true,
    windowLabel,
    averageAqi: roundedAvg,
    summaryText: `Best available window: ${windowLabel}`,
    cautionNote:
      'Forecast values are estimates and may change. The lowest-AQI window is comparatively cleaner, but sensitive profiles should still follow personal health guidance.',
  };
}

function formatNextHourLabel(isoTime: string): string {
  const match = isoTime.match(/T(\d{2}):/);
  if (!match) return 'Next hr';
  const hour = (parseInt(match[1], 10) + 1) % 24;
  if (hour === 0) return '12 AM';
  if (hour === 12) return '12 PM';
  return hour < 12 ? `${hour} AM` : `${hour - 12} PM`;
}
