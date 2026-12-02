import React, { useState } from 'react';
import { X } from 'lucide-react';

export const Footer: React.FC = () => {
  const [infoModal, setInfoModal] = useState<'sources' | 'disclaimer' | null>(null);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="bg-white border-t border-[#E2E8F0] pt-12 pb-8">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-[#E2E8F0]">
          {/* Left: Brand */}
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-3">
              <span className="w-9 h-9 rounded-xl bg-[#EAF7F3] border border-[#159A91]/25 flex items-center justify-center">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M19.5 4.5C12.5 4.5 6.5 8.5 5.5 16.5C8.5 14 12.5 12.5 16.5 12.5C13.5 14 10 16 7 19.5C13 20 19.5 16 19.5 4.5Z"
                    fill="#159A91"
                  />
                  <path
                    d="M4 13.5C6.5 11.5 9.5 10.5 12.5 10.5"
                    stroke="#16324F"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
              <span className="font-heading text-lg font-extrabold text-[#16324F]">
                BreatheWise
              </span>
            </div>
            <p className="text-sm font-medium text-[#107C73]">
              Know Your Air. Protect Your Health.
            </p>
          </div>

          {/* Middle: Navigation Links */}
          <div className="md:col-span-4">
            <h3 className="font-heading text-xs font-bold uppercase tracking-wider text-[#64748B] mb-3">
              Explore
            </h3>
            <ul className="grid grid-cols-2 gap-2.5 text-sm">
              {[
                { id: 'home', label: 'Home' },
                { id: 'air-quality', label: 'Air Quality' },
                { id: 'health-guide', label: 'Health Guide' },
                { id: 'about', label: 'About' },
              ].map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.id);
                    }}
                    className="text-[#172B3A] hover:text-[#159A91] font-medium transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: Data Sources & Disclaimer */}
          <div className="md:col-span-3">
            <h3 className="font-heading text-xs font-bold uppercase tracking-wider text-[#64748B] mb-3">
              Transparency
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => setInfoModal('sources')}
                  className="text-[#172B3A] hover:text-[#159A91] font-medium transition-colors"
                >
                  Data Sources
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setInfoModal('disclaimer')}
                  className="text-[#172B3A] hover:text-[#159A91] font-medium transition-colors"
                >
                  Disclaimer
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal & Attribution */}
        <div className="pt-6 flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs text-[#64748B]">
          <p>&copy; 2026 BreatheWise. Built for a healthier environment.</p>
          <p className="max-w-2xl leading-relaxed">
            Air-quality data and forecasts are provided by Open-Meteo. Health recommendations are
            educational and do not replace professional medical advice.
          </p>
        </div>
      </div>

      {/* Transparency Modal */}
      {infoModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="footer-modal-title"
          className="fixed inset-0 z-50 bg-[#16324F]/40 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setInfoModal(null)}
        >
          <div
            className="bg-white rounded-2xl border border-[#E2E8F0] shadow-card-hover max-w-lg w-full p-6 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4">
              <h3 id="footer-modal-title" className="font-heading text-lg font-bold text-[#16324F]">
                {infoModal === 'sources' ? 'Data Sources & AQI Methodology' : 'Health & Data Disclaimer'}
              </h3>
              <button
                type="button"
                onClick={() => setInfoModal(null)}
                aria-label="Close modal"
                className="p-1.5 rounded-lg text-[#64748B] hover:text-[#16324F] hover:bg-[#F5F8FA]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {infoModal === 'sources' ? (
              <div className="text-sm text-[#172B3A] space-y-3 leading-relaxed">
                <p>
                  <strong>City Geocoding:</strong> Powered by the Open-Meteo Geocoding API to look
                  up city coordinates, administrative regions, and countries.
                </p>
                <p>
                  <strong>Air Quality Forecast:</strong> Powered by the Open-Meteo Air Quality API,
                  which provides model-based hourly and current estimates for PM2.5 and PM10.
                </p>
                <p>
                  <strong>AQI Calculation:</strong> Sub-indices are computed via linear
                  interpolation using Indian CPCB PM2.5 and PM10 breakpoints. The higher sub-index
                  is shown as an <em>indicative PM-based AQI estimate</em>.
                </p>
              </div>
            ) : (
              <div className="text-sm text-[#172B3A] space-y-3 leading-relaxed">
                <p>
                  BreatheWise is an educational air-health advisory prototype. All recommendations are
                  general precautions and do not constitute medical diagnosis or treatment advice.
                </p>
                <p>
                  Individuals with asthma, cardiovascular conditions, or respiratory symptoms
                  should always follow their doctor&apos;s prescribed action plan and seek urgent
                  medical care if experiencing severe breathing difficulty.
                </p>
                <p>
                  Open-Meteo data reflects atmospheric model forecasts rather than official ground
                  monitoring station measurements.
                </p>
              </div>
            )}

            <div className="pt-2 flex justify-end">
              <button
                type="button"
                onClick={() => setInfoModal(null)}
                className="px-4 py-2 rounded-xl bg-[#16324F] hover:bg-[#24445F] text-white text-sm font-semibold transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
};
