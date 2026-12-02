import React from 'react';
import { BookOpenCheck, CalendarClock, HeartHandshake } from 'lucide-react';

const HIGHLIGHTS = [
  {
    title: 'Accessible Information',
    description:
      'Translates PM2.5 and PM10 measurements into plain-language AQI categories and clear visual indicators anyone can read at a glance.',
    icon: BookOpenCheck,
  },
  {
    title: 'Personalized Guidance',
    description:
      'Adapts precautions for children, elderly adults, asthma patients, and healthy adults instead of giving one generic number for everyone.',
    icon: HeartHandshake,
  },
  {
    title: 'Smarter Daily Planning',
    description:
      'Maps out the next 24 hours of air-quality forecasts and highlights comparatively cleaner two-hour windows for outdoor errands or exercise.',
    icon: CalendarClock,
  },
];

export const About: React.FC = () => {
  return (
    <section id="about" className="py-12 sm:py-16">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-br from-[#16324F] to-[#24445F] text-white p-8 sm:p-10 lg:p-12 shadow-card">
          <div className="max-w-3xl mb-8">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#EAF7F3]/80 mb-2">
              About BreatheWise
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight">
              Why BreatheWise?
            </h2>
            <p className="text-sm sm:text-base text-white/85 mt-3 leading-relaxed">
              Air pollution is not just an environmental issue. It is a public health concern.
              BreatheWise aims to bridge the gap between raw pollution measurements and practical
              health decisions — making air-quality information easier for everyone to understand.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl bg-white/10 border border-white/15 p-5 sm:p-6 backdrop-blur-sm"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#159A91] text-white flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-heading text-lg font-bold text-white mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-white/80 leading-relaxed">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
