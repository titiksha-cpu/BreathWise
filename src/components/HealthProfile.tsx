import React from 'react';
import { Baby, CheckCircle2, HeartPulse, PersonStanding, UserRound } from 'lucide-react';
import { HealthProfileId } from '../types/airQuality';
import { HEALTH_PROFILES } from '../utils/healthRecommendations';

interface HealthProfileProps {
  selectedProfile: HealthProfileId;
  onSelectProfile: (profile: HealthProfileId) => void;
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

export const HealthProfile: React.FC<HealthProfileProps> = ({
  selectedProfile,
  onSelectProfile,
}) => {
  return (
    <section id="health-guide" className="py-8 sm:py-10">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-6">
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#16324F] tracking-tight">
            Who Are We Protecting Today?
          </h2>
          <p className="text-sm sm:text-base text-[#64748B] mt-1.5 max-w-2xl">
            Air pollution affects everyone differently. Select a profile to receive guidance
            suited to your needs.
          </p>
        </div>

        <div
          role="radiogroup"
          aria-label="Health profile selection"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {HEALTH_PROFILES.map((profile) => {
            const Icon = getProfileIcon(profile.id);
            const isSelected = selectedProfile === profile.id;

            return (
              <button
                key={profile.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => onSelectProfile(profile.id)}
                className={`relative text-left rounded-2xl p-5 border transition-all duration-200 flex flex-col justify-between gap-4 ${
                  isSelected
                    ? 'bg-[#EAF7F3] border-[#159A91] ring-2 ring-[#159A91]/20 shadow-card'
                    : 'bg-white border-[#E2E8F0] hover:border-[#159A91]/50 hover:shadow-card'
                }`}
              >
                <div className="flex items-start justify-between gap-3 w-full">
                  <span
                    className={`w-11 h-11 rounded-xl flex items-center justify-center transition-colors ${
                      isSelected
                        ? 'bg-[#159A91] text-white'
                        : 'bg-[#F5F8FA] text-[#16324F] border border-[#E2E8F0]'
                    }`}
                  >
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </span>

                  <span
                    className={`inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-lg ${
                      isSelected
                        ? 'bg-white text-[#107C73] border border-[#159A91]/30'
                        : 'text-[#64748B]'
                    }`}
                  >
                    {isSelected ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#159A91]" aria-hidden="true" />
                        <span>Selected</span>
                      </>
                    ) : (
                      <span>Select</span>
                    )}
                  </span>
                </div>

                <div>
                  <h3 className="font-heading text-base sm:text-lg font-bold text-[#16324F]">
                    {profile.label}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#64748B] mt-1 leading-relaxed">
                    {profile.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
