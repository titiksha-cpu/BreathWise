import React from 'react';
import { CloudFog, Sparkles } from 'lucide-react';
import { getAQICategory } from '../utils/aqiCalculator';

interface PollutantCardProps {
  type: 'PM2.5' | 'PM10';
  value: number | null;
  subIndex: number | null;
  isDominant: boolean;
}

export const PollutantCard: React.FC<PollutantCardProps> = ({
  type,
  value,
  subIndex,
  isDominant,
}) => {
  const isFine = type === 'PM2.5';
  const maxScale = isFine ? 250 : 430;
  const subCategory = getAQICategory(subIndex);
  const barColor = subCategory ? subCategory.color : '#64748B';
  const progressPercent =
    value !== null ? Math.min(100, Math.max(4, Math.round((value / maxScale) * 100))) : 0;

  return (
    <article className="rounded-2xl bg-white border border-[#E2E8F0] p-6 shadow-card hover:shadow-card-hover transition-shadow">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-[#EAF7F3] border border-[#159A91]/20 flex items-center justify-center text-[#159A91] shrink-0">
            {isFine ? (
              <Sparkles className="w-5 h-5" aria-hidden="true" />
            ) : (
              <CloudFog className="w-5 h-5" aria-hidden="true" />
            )}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-heading text-lg font-bold text-[#16324F]">{type}</h3>
              {isDominant && (
                <span className="px-2 py-0.5 rounded-md text-[11px] font-semibold bg-[#16324F] text-white">
                  Primary Driver
                </span>
              )}
            </div>
            <p className="text-xs text-[#64748B]">
              {isFine ? 'Particulate Matter ≤ 2.5 µm' : 'Particulate Matter ≤ 10 µm'}
            </p>
          </div>
        </div>

        {subIndex !== null && subCategory && (
          <span
            className="px-2.5 py-1 rounded-lg text-xs font-semibold border shrink-0"
            style={{
              backgroundColor: subCategory.badgeBg,
              color: subCategory.badgeText,
              borderColor: subCategory.borderTint,
            }}
          >
            Sub-index: {subIndex}
          </span>
        )}
      </div>

      <div className="mt-5 flex items-baseline gap-2">
        <span className="font-heading text-3xl sm:text-4xl font-extrabold text-[#16324F]">
          {value !== null ? value.toFixed(1) : 'Unavailable'}
        </span>
        {value !== null && (
          <span className="text-sm font-medium text-[#64748B]">µg/m³</span>
        )}
      </div>

      {/* Visual Progress Indicator */}
      <div className="mt-4">
        <div className="flex items-center justify-between text-xs text-[#64748B] mb-1.5">
          <span>Concentration Level</span>
          <span>
            {value !== null
              ? subCategory?.name ?? 'Measured'
              : 'Data missing from feed'}
          </span>
        </div>
        <div
          className="h-2.5 w-full rounded-full bg-[#F5F8FA] border border-[#E2E8F0] overflow-hidden"
          role="progressbar"
          aria-valuenow={value ?? 0}
          aria-valuemin={0}
          aria-valuemax={maxScale}
          aria-label={`${type} concentration level`}
        >
          <div
            className="h-full rounded-full transition-all duration-500"
            style={{
              width: `${progressPercent}%`,
              backgroundColor: barColor,
            }}
          />
        </div>
      </div>

      <p className="mt-4 text-sm text-[#64748B] leading-relaxed">
        {isFine
          ? 'Fine particles that can travel deep into the lungs.'
          : 'Coarser airborne particles that can irritate the respiratory system.'}
      </p>
    </article>
  );
};
