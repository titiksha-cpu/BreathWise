import React from 'react';
import { Factory, Flame, HardHat, Wind } from 'lucide-react';

export const PollutionGuide: React.FC = () => {
  return (
    <section className="py-10 sm:py-12">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-8">
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#16324F] tracking-tight">
            What&apos;s Actually in the Air?
          </h2>
          <p className="text-sm sm:text-base text-[#64748B] mt-1.5">
            Understanding particle sizes helps explain why seemingly invisible haze can affect
            breathing and long-term respiratory comfort.
          </p>
        </div>

        {/* Simple Scale Comparison Diagram */}
        <div className="rounded-2xl bg-white border border-[#E2E8F0] p-6 sm:p-7 shadow-card mb-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-1.5 max-w-md">
              <span className="text-xs font-bold uppercase tracking-wider text-[#159A91]">
                Microscopic Scale Comparison
              </span>
              <h3 className="font-heading text-lg font-bold text-[#16324F]">
                How Small Are PM10 and PM2.5?
              </h3>
              <p className="text-sm text-[#64748B] leading-relaxed">
                A single human hair is roughly 50–70 micrometres (µm) wide. Both PM10 and PM2.5
                are many times smaller, allowing them to stay suspended in air and enter your
                airways.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10">
              <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-full bg-[#16324F]/10 border-2 border-[#16324F]/40 flex items-center justify-center">
                  <div className="w-10 h-10 rounded-full bg-[#16324F]/25" />
                </div>
                <span className="mt-2 text-xs font-bold text-[#16324F]">Human Hair</span>
                <span className="text-[11px] text-[#64748B]">~50–70 µm</span>
              </div>

              <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-full bg-[#F5F8FA] border border-[#E2E8F0] flex items-center justify-center">
                  <div className="w-6 h-6 rounded-full bg-[#24445F]" />
                </div>
                <span className="mt-2 text-xs font-bold text-[#16324F]">PM10</span>
                <span className="text-[11px] text-[#64748B]">&le; 10 µm</span>
              </div>

              <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-full bg-[#EAF7F3] border border-[#159A91]/30 flex items-center justify-center">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#159A91]" />
                </div>
                <span className="mt-2 text-xs font-bold text-[#107C73]">PM2.5</span>
                <span className="text-[11px] text-[#64748B]">&le; 2.5 µm</span>
              </div>
            </div>
          </div>
        </div>

        {/* Two Informative Pollutant Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <article className="rounded-2xl bg-white border border-[#E2E8F0] p-6 sm:p-7 shadow-card">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-11 h-11 rounded-xl bg-[#EAF7F3] text-[#159A91] flex items-center justify-center">
                <Flame className="w-5 h-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-heading text-xl font-bold text-[#16324F]">
                  PM2.5 — Fine Particulate Matter
                </h3>
                <p className="text-xs font-medium text-[#107C73]">
                  Diameter smaller than 2.5 micrometres
                </p>
              </div>
            </div>

            <p className="text-sm text-[#172B3A] leading-relaxed mb-4">
              Because PM2.5 particles are ultra-fine, they can bypass the nose and throat&apos;s
              natural filters and penetrate deep into the lungs.
            </p>

            <div className="rounded-xl bg-[#F5F8FA] border border-[#E2E8F0] p-4">
              <span className="block text-xs font-bold uppercase tracking-wider text-[#64748B] mb-2">
                Common Sources
              </span>
              <ul className="space-y-1.5 text-sm text-[#172B3A]">
                <li className="flex items-center gap-2">
                  <Factory className="w-4 h-4 text-[#159A91] shrink-0" aria-hidden="true" />
                  <span>Vehicle tailpipe emissions and industrial combustion</span>
                </li>
                <li className="flex items-center gap-2">
                  <Flame className="w-4 h-4 text-[#159A91] shrink-0" aria-hidden="true" />
                  <span>Biomass burning, waste smoke, and cooking fumes</span>
                </li>
              </ul>
            </div>
          </article>

          <article className="rounded-2xl bg-white border border-[#E2E8F0] p-6 sm:p-7 shadow-card">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-11 h-11 rounded-xl bg-[#F5F8FA] border border-[#E2E8F0] text-[#24445F] flex items-center justify-center">
                <Wind className="w-5 h-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-heading text-xl font-bold text-[#16324F]">
                  PM10 — Coarse Inhalable Particles
                </h3>
                <p className="text-xs font-medium text-[#64748B]">
                  Diameter smaller than 10 micrometres
                </p>
              </div>
            </div>

            <p className="text-sm text-[#172B3A] leading-relaxed mb-4">
              PM10 includes dust, pollen, and larger airborne fragments that commonly irritate the
              eyes, nose, throat, and upper respiratory system.
            </p>

            <div className="rounded-xl bg-[#F5F8FA] border border-[#E2E8F0] p-4">
              <span className="block text-xs font-bold uppercase tracking-wider text-[#64748B] mb-2">
                Common Sources
              </span>
              <ul className="space-y-1.5 text-sm text-[#172B3A]">
                <li className="flex items-center gap-2">
                  <Wind className="w-4 h-4 text-[#24445F] shrink-0" aria-hidden="true" />
                  <span>Resuspended road dust and dry unpaved surfaces</span>
                </li>
                <li className="flex items-center gap-2">
                  <HardHat className="w-4 h-4 text-[#24445F] shrink-0" aria-hidden="true" />
                  <span>Construction, demolition, and windblown soil</span>
                </li>
              </ul>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};
