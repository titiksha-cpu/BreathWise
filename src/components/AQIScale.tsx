import React from 'react';
import { AQICategoryName } from '../types/airQuality';
import { AQI_CATEGORIES } from '../utils/aqiCalculator';

interface AQIScaleProps {
  activeCategoryName: AQICategoryName | null;
}

export const AQIScale: React.FC<AQIScaleProps> = ({ activeCategoryName }) => {
  return (
    <section className="py-10 sm:py-12">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-8">
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#16324F] tracking-tight">
            Understanding the AQI Scale
          </h2>
          <p className="text-sm sm:text-base text-[#64748B] mt-1.5">
            Reference guide based on Indian CPCB AQI categories and colour bands from 0 to 500.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
          {AQI_CATEGORIES.map((cat) => {
            const isCurrent = activeCategoryName === cat.name;
            return (
              <article
                key={cat.name}
                className={`rounded-2xl bg-white border p-4 flex flex-col justify-between transition-all ${
                  isCurrent
                    ? 'shadow-card-hover ring-2'
                    : 'border-[#E2E8F0] shadow-card hover:shadow-card-hover'
                }`}
                style={{
                  borderColor: isCurrent ? cat.color : undefined,
                  boxShadow: isCurrent ? `0 0 0 1px ${cat.color}33` : undefined,
                }}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span
                      className="w-4 h-4 rounded-full shrink-0"
                      style={{ backgroundColor: cat.color }}
                      aria-hidden="true"
                    />
                    <span className="text-xs font-bold text-[#64748B]">
                      {cat.min}–{cat.max}
                    </span>
                  </div>

                  <div
                    className="h-1.5 w-full rounded-full mb-3"
                    style={{ backgroundColor: cat.color }}
                  />

                  <h3 className="font-heading text-base font-bold text-[#16324F] flex items-center gap-1.5">
                    <span>{cat.name}</span>
                  </h3>

                  <p className="text-xs text-[#64748B] mt-2 leading-relaxed">
                    {cat.shortExplanation}
                  </p>
                </div>

                {isCurrent && (
                  <span
                    className="mt-3 inline-block self-start px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider"
                    style={{
                      backgroundColor: cat.badgeBg,
                      color: cat.badgeText,
                    }}
                  >
                    Current Level
                  </span>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
