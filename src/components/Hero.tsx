import React from 'react';
import { Activity, ArrowRight, Clock, ShieldCheck, Wind } from 'lucide-react';

interface HeroProps {
  onCheckCityClick: () => void;
  onExploreHowItWorksClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  onCheckCityClick,
  onExploreHowItWorksClick,
}) => {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-b from-white via-[#F9FCFB] to-[#F5F8FA] border-b border-[#E2E8F0]"
    >
      {/* Subtle atmospheric radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-0 w-[520px] h-[520px] rounded-full bg-[#EAF7F3] opacity-70 blur-3xl"
      />

      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column */}
          <div className="lg:col-span-7 space-y-6 animate-fade-up">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EAF7F3] border border-[#159A91]/25 text-[#107C73] text-xs font-bold tracking-wider uppercase">
              <Wind className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Your Personal Air Health Companion</span>
            </div>

            <h1 className="font-heading text-3xl sm:text-4xl lg:text-[46px] font-extrabold text-[#16324F] leading-[1.15] tracking-tight">
              Air Quality Is{' '}
              <span className="text-[#159A91]">More Than Just a Number.</span>
            </h1>

            <p className="text-base sm:text-lg text-[#64748B] leading-relaxed max-w-2xl">
              Understand what the air around you means for your health. Get real-time
              air-quality insights and personalized recommendations for you and your loved
              ones.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1">
              <button
                type="button"
                onClick={onCheckCityClick}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#159A91] hover:bg-[#107C73] text-white font-semibold text-sm sm:text-base shadow-sm transition-all duration-200 hover:-translate-y-0.5"
              >
                <span>Check Your City&apos;s Air</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onExploreHowItWorksClick}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white hover:bg-[#F5F8FA] text-[#16324F] border border-[#E2E8F0] font-semibold text-sm sm:text-base transition-colors"
              >
                <span>Explore How It Works</span>
              </button>
            </div>

            <div className="pt-4 border-t border-[#E2E8F0] grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="flex items-center gap-2.5 text-sm font-medium text-[#172B3A]">
                <span className="w-8 h-8 rounded-lg bg-[#EAF7F3] text-[#159A91] flex items-center justify-center shrink-0">
                  <Activity className="w-4 h-4" aria-hidden="true" />
                </span>
                <span>Live Air Quality Data</span>
              </div>

              <div className="flex items-center gap-2.5 text-sm font-medium text-[#172B3A]">
                <span className="w-8 h-8 rounded-lg bg-[#EAF7F3] text-[#159A91] flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                </span>
                <span>Personalized Health Advice</span>
              </div>

              <div className="flex items-center gap-2.5 text-sm font-medium text-[#172B3A]">
                <span className="w-8 h-8 rounded-lg bg-[#EAF7F3] text-[#159A91] flex items-center justify-center shrink-0">
                  <Clock className="w-4 h-4" aria-hidden="true" />
                </span>
                <span>24-Hour Forecast</span>
              </div>
            </div>
          </div>

          {/* Right Column: Balanced Custom Environmental Health Visual */}
          <div className="lg:col-span-5">
            <div className="relative rounded-3xl bg-gradient-to-br from-[#EAF7F3] via-white to-[#EEF5F9] border border-[#E2E8F0] p-6 sm:p-8 shadow-card">
              {/* Decorative subtle shapes */}
              <div
                aria-hidden="true"
                className="absolute top-5 right-5 w-16 h-16 rounded-full bg-[#159A91]/10 animate-gentle-pulse"
              />
              <div
                aria-hidden="true"
                className="absolute bottom-6 left-6 w-12 h-12 rounded-2xl bg-[#16324F]/5 rotate-12"
              />

              {/* Circular AQI Concept Indicator */}
              <div className="relative flex flex-col items-center justify-center py-4">
                <div className="relative w-44 h-44 sm:w-48 sm:h-48 flex items-center justify-center">
                  <svg
                    viewBox="0 0 180 180"
                    className="w-full h-full -rotate-90"
                    aria-hidden="true"
                  >
                    <circle
                      cx="90"
                      cy="90"
                      r="74"
                      fill="none"
                      stroke="#E2E8F0"
                      strokeWidth="12"
                    />
                    <circle
                      cx="90"
                      cy="90"
                      r="74"
                      fill="none"
                      stroke="url(#heroRingGrad)"
                      strokeWidth="12"
                      strokeLinecap="round"
                      strokeDasharray="465"
                      strokeDashoffset="120"
                    />
                    <defs>
                      <linearGradient id="heroRingGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#16A34A" />
                        <stop offset="55%" stopColor="#159A91" />
                        <stop offset="100%" stopColor="#16324F" />
                      </linearGradient>
                    </defs>
                  </svg>

                  <div className="absolute inset-4 rounded-full bg-white shadow-sm border border-[#E2E8F0] flex flex-col items-center justify-center text-center px-3">
                    <svg
                      width="26"
                      height="26"
                      viewBox="0 0 24 24"
                      fill="none"
                      aria-hidden="true"
                      className="mb-1"
                    >
                      <path
                        d="M19.5 4.5C12.5 4.5 6.5 8.5 5.5 16.5C8.5 14 12.5 12.5 16.5 12.5C13.5 14 10 16 7 19.5C13 20 19.5 16 19.5 4.5Z"
                        fill="#159A91"
                      />
                    </svg>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
                      CPCB Scale
                    </span>
                    <span className="font-heading text-lg font-extrabold text-[#16324F]">
                      0 – 500
                    </span>
                    <span className="text-[11px] font-medium text-[#107C73]">
                      Health-First Insights
                    </span>
                  </div>
                </div>
              </div>

              {/* Floating Pollutant Info Cards */}
              <div className="grid grid-cols-2 gap-3 mt-4">
                <div className="rounded-2xl bg-white border border-[#E2E8F0] p-3.5 shadow-sm">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-bold text-[#16324F]">PM2.5</span>
                    <span className="w-2.5 h-2.5 rounded-full bg-[#159A91]" aria-hidden="true" />
                  </div>
                  <p className="text-xs text-[#64748B] leading-snug">
                    Fine particles (&lt; 2.5 µm) reaching deep lungs
                  </p>
                </div>

                <div className="rounded-2xl bg-white border border-[#E2E8F0] p-3.5 shadow-sm">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-bold text-[#16324F]">PM10</span>
                    <span className="w-2.5 h-2.5 rounded-full bg-[#24445F]" aria-hidden="true" />
                  </div>
                  <p className="text-xs text-[#64748B] leading-snug">
                    Coarse airborne dust (&lt; 10 µm) &amp; particulates
                  </p>
                </div>
              </div>

              <div className="mt-3 rounded-2xl bg-[#16324F] text-white px-4 py-3 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-[#159A91] shrink-0" aria-hidden="true" />
                  <span className="text-xs font-medium text-white/90">
                    Tailored for Child, Elderly, Asthma &amp; Adult profiles
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
