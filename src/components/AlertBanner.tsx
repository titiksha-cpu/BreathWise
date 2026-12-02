import React from 'react';
import { AlertOctagon, AlertTriangle, CheckCircle2, ShieldAlert } from 'lucide-react';
import { AQICategoryInfo } from '../types/airQuality';

interface AlertBannerProps {
  category: AQICategoryInfo | null;
  currentAqi: number | null;
  cityName: string;
}

export const AlertBanner: React.FC<AlertBannerProps> = ({
  category,
  currentAqi,
  cityName,
}) => {
  if (!category || currentAqi === null) {
    return null;
  }

  const toneStyles: Record<
    AQICategoryInfo['alertTone'],
    {
      container: string;
      iconWrap: string;
      heading: string;
      body: string;
      badge: string;
    }
  > = {
    green: {
      container: 'bg-[#EAF7F3] border-[#16A34A]/35',
      iconWrap: 'bg-[#16A34A] text-white',
      heading: 'text-[#14532D]',
      body: 'text-[#166534]',
      badge: 'bg-white text-[#15803D] border-[#16A34A]/30',
    },
    amber: {
      container: 'bg-[#FEFCE8] border-[#EAB308]/50',
      iconWrap: 'bg-[#EAB308] text-white',
      heading: 'text-[#713F12]',
      body: 'text-[#854D0E]',
      badge: 'bg-white text-[#A16207] border-[#EAB308]/40',
    },
    orange: {
      container: 'bg-[#FFF7ED] border-[#F97316]/45',
      iconWrap: 'bg-[#F97316] text-white',
      heading: 'text-[#7C2D12]',
      body: 'text-[#9A3412]',
      badge: 'bg-white text-[#C2410C] border-[#F97316]/40',
    },
    red: {
      container: 'bg-[#FEF2F2] border-[#DC2626]/45',
      iconWrap: 'bg-[#DC2626] text-white',
      heading: 'text-[#7F1D1D]',
      body: 'text-[#991B1B]',
      badge: 'bg-white text-[#DC2626] border-[#DC2626]/40',
    },
    maroon: {
      container: 'bg-[#7F1D1D] border-[#5C1212]',
      iconWrap: 'bg-white/15 text-white',
      heading: 'text-white',
      body: 'text-white/90',
      badge: 'bg-white text-[#7F1D1D] border-white',
    },
  };

  const styles = toneStyles[category.alertTone];

  const renderIcon = () => {
    switch (category.alertTone) {
      case 'green':
        return <CheckCircle2 className="w-5 h-5" aria-hidden="true" />;
      case 'amber':
      case 'orange':
        return <AlertTriangle className="w-5 h-5" aria-hidden="true" />;
      case 'red':
        return <ShieldAlert className="w-5 h-5" aria-hidden="true" />;
      case 'maroon':
        return <AlertOctagon className="w-5 h-5" aria-hidden="true" />;
    }
  };

  return (
    <section aria-label="Air Quality Alert" className="py-4 sm:py-6">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <div
          role="status"
          className={`rounded-2xl border p-5 sm:p-6 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${styles.container}`}
        >
          <div className="flex items-start sm:items-center gap-4">
            <span
              className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${styles.iconWrap}`}
            >
              {renderIcon()}
            </span>
            <div>
              <h3 className={`font-heading text-lg font-bold ${styles.heading}`}>
                {category.alertHeading} — {cityName}
              </h3>
              <p className={`text-sm mt-0.5 leading-relaxed ${styles.body}`}>
                {category.alertMessage}
              </p>
            </div>
          </div>

          <div
            className={`px-4 py-2 rounded-xl border text-center shrink-0 ${styles.badge}`}
          >
            <span className="block text-[10px] font-bold uppercase tracking-wider opacity-80">
              Indicative AQI
            </span>
            <span className="font-heading text-xl font-extrabold">{currentAqi}</span>
          </div>
        </div>
      </div>
    </section>
  );
};
