import React from 'react';
import {
  Baby,
  CheckCircle2,
  HeartPulse,
  Info,
  PersonStanding,
  ShieldAlert,
  UserRound,
} from 'lucide-react';
import { AQICategoryInfo, HealthProfileId } from '../types/airQuality';
import { getHealthRecommendation } from '../utils/healthRecommendations';

interface HealthRecommendationProps {
  category: AQICategoryInfo | null;
  currentAqi: number | null;
  selectedProfile: HealthProfileId;
  cityName: string;
}

function getProfileIcon(id: HealthProfileId) {
  switch (id) {
    case 'child':
      return Baby;
    case 'elderly':
      return PersonStanding;
    case 'asthma':
      return HeartPulse;
    case 'normal':
    default:
      return UserRound;
  }
}

export const HealthRecommendation: React.FC<HealthRecommendationProps> = ({
  category,
  currentAqi,
  selectedProfile,
  cityName,
}) => {
  if (!category || currentAqi === null) {
    return (
      <section className="py-4 sm:py-6">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#16324F] tracking-tight mb-4">
            Your Personal Health Advisory
          </h2>
          <div className="rounded-2xl bg-white border border-[#E2E8F0] p-6 shadow-card text-sm text-[#64748B]">
            Waiting for valid air-quality data to generate personalized guidance.
          </div>
        </div>
      </section>
    );
  }

  const recommendation = getHealthRecommendation(category.name, selectedProfile);
  const ProfileIcon = getProfileIcon(selectedProfile);

  const severityLevels = ['low', 'guarded', 'elevated', 'high', 'very-high', 'critical'];
  const activeStep = severityLevels.indexOf(recommendation.severityLevel) + 1;

  return (
    <section className="py-4 sm:py-6">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-6">
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#16324F] tracking-tight">
            Your Personal Health Advisory
          </h2>
        </div>

        <div
          className="rounded-2xl bg-white border border-[#E2E8F0] shadow-card overflow-hidden"
          style={{
            borderLeftWidth: '6px',
            borderLeftColor: recommendation.accentColor,
          }}
        >
          <div className="p-6 sm:p-8 space-y-6">
            {/* Top Row: Label, Badges & Severity Meter */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="text-xs font-bold uppercase tracking-widest text-[#107C73]">
                  Recommended For You
                </span>
                <span className="text-[#E2E8F0]">•</span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#EAF7F3] text-[#107C73] text-xs font-semibold">
                  <ProfileIcon className="w-3.5 h-3.5" aria-hidden="true" />
                  {recommendation.profileLabel}
                </span>
                <span
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg border text-xs font-semibold"
                  style={{
                    backgroundColor: recommendation.tintBg,
                    color: category.badgeText,
                    borderColor: recommendation.borderTint,
                  }}
                >
                  {category.name} (AQI {currentAqi})
                </span>
              </div>

              {/* Visual Severity Indicator */}
              <div className="flex items-center gap-2.5">
                <span className="text-xs font-medium text-[#64748B]">Severity Level:</span>
                <div
                  className="flex items-center gap-1"
                  aria-label={`Severity ${activeStep} out of 6`}
                >
                  {severityLevels.map((lvl, idx) => (
                    <span
                      key={lvl}
                      className="w-4 h-2 rounded-full transition-colors"
                      style={{
                        backgroundColor:
                          idx < activeStep ? recommendation.accentColor : '#E2E8F0',
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Primary Advice */}
            <div className="flex items-start gap-4">
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 border"
                style={{
                  backgroundColor: recommendation.tintBg,
                  borderColor: recommendation.borderTint,
                  color: category.badgeText,
                }}
              >
                {activeStep >= 4 ? (
                  <ShieldAlert className="w-6 h-6" aria-hidden="true" />
                ) : (
                  <ProfileIcon className="w-6 h-6" aria-hidden="true" />
                )}
              </div>

              <div>
                <p className="font-heading text-lg sm:text-xl font-bold text-[#16324F] leading-snug">
                  {recommendation.primaryAdvice}
                </p>
                <p className="text-xs text-[#64748B] mt-1">
                  Tailored for <strong>{recommendation.profileLabel}</strong> in{' '}
                  <strong>{cityName}</strong> under current <strong>{category.name}</strong>{' '}
                  conditions.
                </p>
              </div>
            </div>

            {/* Three Actionable Tips */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
              {recommendation.actionTips.map((tip, index) => (
                <div
                  key={index}
                  className="rounded-xl bg-[#F5F8FA] border border-[#E2E8F0] p-4 flex items-start gap-3"
                >
                  <CheckCircle2
                    className="w-4 h-4 text-[#159A91] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <p className="text-sm text-[#172B3A] leading-relaxed">{tip}</p>
                </div>
              ))}
            </div>

            {/* Medical Disclaimer */}
            <div className="rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] px-4 py-3 flex items-start gap-2.5 text-xs text-[#64748B]">
              <Info className="w-4 h-4 text-[#16324F] shrink-0 mt-0.5" aria-hidden="true" />
              <p className="leading-relaxed">
                <strong className="text-[#172B3A]">Educational Guidance Only:</strong> These
                precautions are general educational recommendations and not an individual medical
                diagnosis. Do not alter prescribed medication or treatment — prescribed medical
                advice and your doctor&apos;s action plan always take priority.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
