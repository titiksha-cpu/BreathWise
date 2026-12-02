import React from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  Info,
  MapPin,
  RefreshCw,
  ShieldAlert,
} from 'lucide-react';
import { formatLocalTimestamp } from '../services/airQualityService';
import { AirQualityData, CityLocation } from '../types/airQuality';
import { AQI_CATEGORIES } from '../utils/aqiCalculator';
import { PollutantCard } from './PollutantCard';

interface AQIDashboardProps {
  selectedCity: CityLocation;
  data: AirQualityData | null;
  loading: boolean;
  error: string | null;
  isRateLimited: boolean;
  onRefresh: () => void;
  onEnableDemoMode: () => void;
}

export const AQIDashboard: React.FC<AQIDashboardProps> = ({
  selectedCity,
  data,
  loading,
  error,
  isRateLimited,
  onRefresh,
  onEnableDemoMode,
}) => {
  const locationLabel = [selectedCity.admin1, selectedCity.country].filter(Boolean).join(', ');
  const currentAqi = data?.currentAqi ?? null;
  const category = data?.category ?? null;
  const markerPosition =
    currentAqi !== null ? Math.min(97, Math.max(3, (currentAqi / 500) * 100)) : 0;

  return (
    <section id="air-quality" className="py-6 sm:py-8">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#16324F] tracking-tight">
              Current Air Quality
            </h2>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 mt-2 text-sm text-[#64748B]">
              <span className="inline-flex items-center gap-1.5 font-semibold text-[#172B3A]">
                <MapPin className="w-4 h-4 text-[#159A91]" aria-hidden="true" />
                {selectedCity.name}
                {locationLabel ? `, ${locationLabel}` : ''}
              </span>

              {data?.currentObservationTime && (
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-[#64748B]" aria-hidden="true" />
                  <span>
                    Model time: {formatLocalTimestamp(data.currentObservationTime)} (
                    {data.timezone})
                  </span>
                </span>
              )}

              {data?.fetchedAt && (
                <span className="text-xs text-[#64748B]">
                  Last retrieved: {data.fetchedAt}
                </span>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {data?.isDemoMode && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#FEFCE8] border border-[#FDE047] text-[#A16207] text-xs font-semibold">
                <Info className="w-3.5 h-3.5" aria-hidden="true" />
                Demonstration Mode (Sample Data)
              </span>
            )}

            <button
              type="button"
              onClick={onRefresh}
              disabled={loading}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-[#F5F8FA] border border-[#E2E8F0] text-sm font-semibold text-[#16324F] shadow-sm transition-colors disabled:opacity-60"
            >
              <RefreshCw
                className={`w-4 h-4 text-[#159A91] ${loading ? 'animate-spin' : ''}`}
                aria-hidden="true"
              />
              <span>{data?.isDemoMode ? 'Reconnect Live API' : 'Refresh'}</span>
            </button>
          </div>
        </div>

        {/* Error State Banner (with Retry + Optional Demo Fallback) */}
        {error && (
          <div
            role="alert"
            className="rounded-2xl bg-[#FEF2F2] border border-[#FCA5A5] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div className="flex items-start gap-3">
              <ShieldAlert className="w-5 h-5 text-[#DC2626] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <h3 className="font-heading text-base font-bold text-[#7F1D1D]">
                  {isRateLimited
                    ? 'Open-Meteo Rate Limit Reached'
                    : 'Unable to Retrieve Live Air-Quality Forecast'}
                </h3>
                <p className="text-sm text-[#991B1B] mt-1">{error}</p>
                {data && !data.isDemoMode && (
                  <p className="text-xs text-[#991B1B]/80 mt-1">
                    Showing your previous successfully retrieved forecast below.
                  </p>
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={onRefresh}
                className="px-4 py-2 rounded-xl bg-[#DC2626] hover:bg-[#B91C1C] text-white text-sm font-semibold transition-colors"
              >
                Retry Live Fetch
              </button>
              <button
                type="button"
                onClick={onEnableDemoMode}
                className="px-4 py-2 rounded-xl bg-white hover:bg-[#FFF5F5] border border-[#FCA5A5] text-[#7F1D1D] text-sm font-semibold transition-colors"
              >
                Use Demo Mode
              </button>
            </div>
          </div>
        )}

        {/* Loading Skeleton */}
        {loading && !data ? (
          <div className="space-y-6" aria-busy="true" aria-label="Loading air quality data">
            <div className="rounded-2xl bg-white border border-[#E2E8F0] p-6 sm:p-8 shadow-card animate-pulse">
              <div className="h-4 w-36 bg-[#E2E8F0] rounded mb-4" />
              <div className="h-14 w-28 bg-[#E2E8F0] rounded mb-4" />
              <div className="h-5 w-64 bg-[#E2E8F0] rounded mb-6" />
              <div className="h-3 w-full bg-[#E2E8F0] rounded-full" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="h-48 rounded-2xl bg-white border border-[#E2E8F0] p-6 animate-pulse" />
              <div className="h-48 rounded-2xl bg-white border border-[#E2E8F0] p-6 animate-pulse" />
            </div>
          </div>
        ) : data ? (
          <>
            {/* Main AQI Summary Card */}
            <div
              className="rounded-2xl bg-white border border-[#E2E8F0] shadow-card overflow-hidden transition-all"
              style={{
                borderTopWidth: '5px',
                borderTopColor: category ? category.color : '#64748B',
              }}
            >
              <div className="p-6 sm:p-8">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="text-xs font-bold uppercase tracking-widest text-[#64748B]">
                        City: {data.city.name.toUpperCase()}
                      </span>
                      <span className="text-[#E2E8F0]">•</span>
                      <span className="text-xs font-medium text-[#64748B]">
                        Indicative PM-based AQI estimate (CPCB breakpoint reference)
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-5">
                      <div>
                        <span className="block text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                          Indicative AQI
                        </span>
                        <span
                          className="font-heading text-5xl sm:text-6xl font-extrabold tracking-tight"
                          style={{ color: category ? category.color : '#16324F' }}
                        >
                          {currentAqi !== null ? currentAqi : 'N/A'}
                        </span>
                      </div>

                      {category ? (
                        <div className="space-y-1.5">
                          <div
                            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl border text-sm font-bold"
                            style={{
                              backgroundColor: category.badgeBg,
                              color: category.badgeText,
                              borderColor: category.borderTint,
                            }}
                          >
                            {category.min <= 100 ? (
                              <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                            ) : (
                              <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
                            )}
                            <span>{category.name.toUpperCase()}</span>
                          </div>
                          {data.dominantPollutant && (
                            <p className="text-xs text-[#64748B]">
                              Dominant pollutant: <strong className="text-[#172B3A]">{data.dominantPollutant}</strong>
                            </p>
                          )}
                        </div>
                      ) : (
                        <div className="px-3.5 py-2 rounded-xl bg-[#F5F8FA] border border-[#E2E8F0] text-sm text-[#64748B]">
                          Pollutant values unavailable
                        </div>
                      )}
                    </div>

                    <p className="text-sm sm:text-base text-[#172B3A] max-w-2xl leading-relaxed">
                      {category
                        ? category.shortExplanation
                        : 'Neither PM2.5 nor PM10 readings were available for the current hour.'}
                    </p>
                  </div>

                  {/* Attribution Box */}
                  <div className="lg:max-w-xs rounded-xl bg-[#F5F8FA] border border-[#E2E8F0] p-4 text-xs text-[#64748B] leading-relaxed">
                    <div className="flex items-center gap-1.5 font-semibold text-[#16324F] mb-1">
                      <Info className="w-3.5 h-3.5 text-[#159A91]" aria-hidden="true" />
                      <span>Data Source &amp; Methodology</span>
                    </div>
                    {data.isDemoMode ? (
                      <p>
                        Currently displaying <strong>sample demonstration data</strong>. Click
                        &ldquo;Reconnect Live API&rdquo; to load Open-Meteo model forecasts.
                      </p>
                    ) : (
                      <p>
                        Model-based air-quality forecast retrieved from{' '}
                        <strong className="text-[#172B3A]">Open-Meteo</strong> (PM2.5 &amp; PM10),
                        not direct ground-station observations. Official CPCB AQI uses up to 8
                        pollutants.
                      </p>
                    )}
                  </div>
                </div>

                {/* Horizontal AQI Scale with Position Marker */}
                <div className="mt-8 pt-6 border-t border-[#E2E8F0]">
                  <div className="flex items-center justify-between text-xs font-semibold text-[#64748B] mb-3">
                    <span>CPCB AQI Scale (0–500)</span>
                    {currentAqi !== null && (
                      <span className="text-[#16324F]">
                        Current Estimate: <strong>{currentAqi}</strong> ({category?.name})
                      </span>
                    )}
                  </div>

                  <div className="relative pt-4 pb-1">
                    {/* Position Marker */}
                    {currentAqi !== null && (
                      <div
                        className="absolute top-0 -translate-x-1/2 flex flex-col items-center transition-all duration-500"
                        style={{ left: `${markerPosition}%` }}
                      >
                        <span
                          className="px-2 py-0.5 rounded-md text-[11px] font-bold text-white shadow-sm"
                          style={{ backgroundColor: category?.color ?? '#16324F' }}
                        >
                          {currentAqi}
                        </span>
                        <span
                          className="w-0 h-0 border-l-[5px] border-r-[5px] border-t-[6px] border-l-transparent border-r-transparent"
                          style={{ borderTopColor: category?.color ?? '#16324F' }}
                          aria-hidden="true"
                        />
                      </div>
                    )}

                    {/* Segmented Color Bar */}
                    <div className="grid grid-cols-6 gap-1 h-3 rounded-full overflow-hidden">
                      {AQI_CATEGORIES.map((cat) => (
                        <div
                          key={cat.name}
                          title={`${cat.name}: ${cat.min}–${cat.max}`}
                          style={{ backgroundColor: cat.color }}
                          className="h-full"
                        />
                      ))}
                    </div>

                    {/* Labels */}
                    <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 mt-2.5 text-[11px]">
                      {AQI_CATEGORIES.map((cat) => {
                        const isActive = category?.name === cat.name;
                        return (
                          <div
                            key={cat.name}
                            className={`flex flex-col ${
                              isActive ? 'font-bold text-[#16324F]' : 'text-[#64748B]'
                            }`}
                          >
                            <span className="truncate">{cat.name}</span>
                            <span className="text-[10px] opacity-85">
                              {cat.min}–{cat.max}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Pollutant Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <PollutantCard
                type="PM2.5"
                value={data.currentPm25}
                subIndex={data.pm25SubIndex}
                isDominant={data.dominantPollutant === 'PM2.5'}
              />
              <PollutantCard
                type="PM10"
                value={data.currentPm10}
                subIndex={data.pm10SubIndex}
                isDominant={data.dominantPollutant === 'PM10'}
              />
            </div>
          </>
        ) : null}
      </div>
    </section>
  );
};
