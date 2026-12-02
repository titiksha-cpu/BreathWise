import React from 'react';
import { CalendarCheck2, MapPin, UserCheck } from 'lucide-react';

const STEPS = [
  {
    stepNumber: 'Step 1',
    title: 'Check Your City',
    description: 'Select your city and retrieve available air-quality data.',
    icon: MapPin,
  },
  {
    stepNumber: 'Step 2',
    title: 'Choose Your Profile',
    description:
      'Tell us whether the guidance is for a child, elderly person, asthma patient or normal adult.',
    icon: UserCheck,
  },
  {
    stepNumber: 'Step 3',
    title: 'Take Action',
    description:
      'Receive understandable health recommendations and identify comparatively cleaner hours.',
    icon: CalendarCheck2,
  },
];

export const HowItWorks: React.FC = () => {
  return (
    <section id="how-it-works" className="py-10 sm:py-14 bg-white border-y border-[#E2E8F0]">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-bold uppercase tracking-widest text-[#159A91]">
            Simple 3-Step Workflow
          </span>
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#16324F] tracking-tight mt-2">
            From Air Quality Data to Better Decisions
          </h2>
        </div>

        <div className="relative grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {/* Desktop Connecting Line */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute top-11 left-[16%] right-[16%] h-0.5 bg-gradient-to-r from-[#159A91]/25 via-[#159A91] to-[#159A91]/25"
          />

          {STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.stepNumber}
                className="relative rounded-2xl bg-[#F5F8FA] border border-[#E2E8F0] p-6 sm:p-7 text-center flex flex-col items-center"
              >
                <div className="w-14 h-14 rounded-2xl bg-white border border-[#159A91]/30 shadow-sm flex items-center justify-center text-[#159A91] mb-4 relative z-10">
                  <Icon className="w-6 h-6" aria-hidden="true" />
                </div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#107C73] mb-1">
                  {step.stepNumber}
                </span>
                <h3 className="font-heading text-lg font-bold text-[#16324F] mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-[#64748B] leading-relaxed max-w-xs">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
