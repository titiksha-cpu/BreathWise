import React, { useMemo } from 'react';
import { Clock, Info, SunMedium, AlertCircle } from 'lucide-react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { HourlyForecastPoint } from '../types/airQuality';
import { calculateBestOutdoorWindow } from '../utils/bestTimeCalculator';

interface ForecastChartProps {
  hourlyForecast: HourlyForecastPoint[];
  cityName: string;
  timezone: string;
  loading: boolean;
  isDemoMode: boolean;
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{
    payload: HourlyForecastPoint;
  }>;
}

const ForecastTooltip: React.FC<CustomTooltipProps> = ({ active, payload }) => {
  if (!active || !payload || payload.length === 0) {
    return null;
  }

  const point = payload[0].payload;

  return (
    <div className="rounded-xl bg-white border border-[#E2E8F0] shadow-card-hover p-3.5 text-xs min-w-[190px]">
      <p className="font-heading font-bold text-[#16324F] mb-1.5">{point.fullTimeLabel}</p>
      <div className="flex items-center justify-between gap-3 mb-2">
        <span className="text-[#64748B]">Indicative AQI:</span>
        <span className="font-bold text-sm" style={{ color: point.color }}>
          {point.aqi !== null ? point.aqi : 'N/A'}
        </span>
      </div>
      {point.category && (
        <div className="mb-2">
          <span
            className="inline-block px-2 py-0.5 rounded-md font-semibold text-white text-[11px]"
            style={{ backgroundColor: point.color }}
          >
            {point.category}
          </span>
        </div>
      )}
      <div className="pt-2 border-t border-[#E2E8F0] space-y-1 text-[#64748B]">
        <div className="flex justify-between">
          <span>PM2.5:</span>
          <span className="font-medium text-[#172B3A]">
            {point.pm25 !== null ? `${point.pm25.toFixed(1)} µg/m³` : 'Unavailable'}
          </span>
        </div>
        <div className="flex justify-between">
          <span>PM10:</span>
          <span className="font-medium text-[#172B3A]">
            {point.pm10 !== null ? `${point.pm10.toFixed(1)} µg/m³` : 'Unavailable'}
          </span>
        </div>
      </div>
    </div>
  );
};

export const ForecastChart: React.FC<ForecastChartProps> = ({
  hourlyForecast,
  cityName,
  timezone,
  loading,
  isDemoMode,
}) => {
  const bestWindow = useMemo(
    () => calculateBestOutdoorWindow(hourlyForecast),
    [hourlyForecast]
  );

  const chartData = useMemo(
    () => hourlyForecast.filter((p) => p.aqi !== null),
    [hourlyForecast]
  );

  const maxAqi = useMemo(() => {
    const highest = chartData.reduce((max, pt) => Math.max(max, pt.aqi ?? 0), 0);
    return Math.max(220, Math.min(500, Math.ceil((highest + 30) / 50) * 50));
  }, [chartData]);

  return (
    <section className="py-8 sm:py-10">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl bg-white border border-[#E2E8F0] shadow-card p-6 sm:p-8 space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#16324F] tracking-tight">
                Plan Your Day Around Cleaner Air
              </h2>
              <p className="text-sm sm:text-base text-[#64748B] mt-1.5">
                Explore the next 24 hours in <strong>{cityName}</strong> ({timezone}) to identify
                periods with comparatively better air quality.
              </p>
            </div>

            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#F5F8FA] border border-[#E2E8F0] text-xs font-medium text-[#64748B] shrink-0">
              <Info className="w-3.5 h-3.5 text-[#159A91]" aria-hidden="true" />
              <span>
                {isDemoMode
                  ? 'Sample demonstration forecast'
                  : 'Indicative hourly estimates from Open-Meteo'}
              </span>
            </span>
          </div>

          {/* Chart Container */}
          {loading && chartData.length === 0 ? (
            <div className="h-[300px] rounded-xl bg-[#F5F8FA] animate-pulse" />
          ) : chartData.length === 0 ? (
            <div className="h-[240px] rounded-xl bg-[#F5F8FA] border border-[#E2E8F0] flex items-center justify-center text-sm text-[#64748B]">
              Hourly forecast readings are unavailable for this location.
            </div>
          ) : (
            <div className="w-full h-[300px] sm:h-[340px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={chartData}
                  margin={{ top: 16, right: 16, left: -12, bottom: 8 }}
                >
                  <defs>
                    <linearGradient id="aqiForecastFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#159A91" stopOpacity={0.28} />
                      <stop offset="95%" stopColor="#159A91" stopOpacity={0.03} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                  <XAxis
                    dataKey="hourLabel"
                    tick={{ fill: '#64748B', fontSize: 11 }}
                    tickLine={false}
                    axisLine={{ stroke: '#E2E8F0' }}
                    interval="preserveStartEnd"
                    minTickGap={24}
                  />
                  <YAxis
                    domain={[0, maxAqi]}
                    tick={{ fill: '#64748B', fontSize: 11 }}
                    tickLine={false}
                    axisLine={false}
                  />
                  <Tooltip content={<ForecastTooltip />} />

                  <ReferenceLine
                    y={100}
                    stroke="#84CC16"
                    strokeDasharray="4 4"
                    label={{
                      value: 'Satisfactory (100)',
                      position: 'insideTopRight',
                      fill: '#4D7C0F',
                      fontSize: 11,
                    }}
                  />
                  <ReferenceLine
                    y={200}
                    stroke="#EAB308"
                    strokeDasharray="4 4"
                    label={{
                      value: 'Moderate Limit (200)',
                      position: 'insideTopRight',
                      fill: '#A16207',
                      fontSize: 11,
                    }}
                  />

                  <Area
                    type="monotone"
                    dataKey="aqi"
                    stroke="#159A91"
                    strokeWidth={2.75}
                    fill="url(#aqiForecastFill)"
                    dot={(dotProps) => {
                      const { cx, cy, payload } = dotProps;
                      if (typeof cx !== 'number' || typeof cy !== 'number') {
                        return <g key={`empty-${payload?.isoTime}`} />;
                      }
                      return (
                        <circle
                          key={payload.isoTime}
                          cx={cx}
                          cy={cy}
                          r={3.5}
                          fill={payload.color}
                          stroke="#FFFFFF"
                          strokeWidth={1.5}
                        />
                      );
                    }}
                    activeDot={{ r: 6, stroke: '#16324F', strokeWidth: 2 }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          )}

          {/* Chart Footnote */}
          <p className="text-xs text-[#64748B]">
            Note: Hourly points represent indicative PM-based AQI estimates derived from Open-Meteo
            forecast concentrations, not official hourly CPCB AQI measurements.
          </p>

          {/* Best Time to Go Outside Card */}
          <div
            className={`rounded-2xl p-5 sm:p-6 border flex flex-col md:flex-row md:items-center justify-between gap-4 ${
              bestWindow.hasSuitableWindow
                ? 'bg-[#EAF7F3] border-[#159A91]/35'
                : 'bg-[#FFF7ED] border-[#FDBA74]'
            }`}
          >
            <div className="flex items-start gap-3.5">
              <span
                className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
                  bestWindow.hasSuitableWindow
                    ? 'bg-[#159A91] text-white'
                    : 'bg-[#F97316] text-white'
                }`}
              >
                {bestWindow.hasSuitableWindow ? (
                  <SunMedium className="w-5 h-5" aria-hidden="true" />
                ) : (
                  <AlertCircle className="w-5 h-5" aria-hidden="true" />
                )}
              </span>

              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#107C73]">
                  Best Time to Go Outside
                </span>
                <h3 className="font-heading text-lg sm:text-xl font-bold text-[#16324F] mt-0.5">
                  {bestWindow.summaryText}
                </h3>
                <p className="text-xs sm:text-sm text-[#64748B] mt-1 leading-relaxed">
                  {bestWindow.cautionNote}
                </p>
              </div>
            </div>

            {bestWindow.averageAqi !== null && (
              <div className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-white border border-[#E2E8F0] shrink-0">
                <Clock className="w-4 h-4 text-[#159A91]" aria-hidden="true" />
                <div className="text-xs">
                  <span className="block text-[#64748B]">Window Avg Est.</span>
                  <span className="font-heading font-bold text-sm text-[#16324F]">
                    AQI ~{bestWindow.averageAqi}
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
