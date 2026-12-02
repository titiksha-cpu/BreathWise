import { useRef } from 'react';
import { About } from './components/About';
import { AQIDashboard } from './components/AQIDashboard';
import { AQIScale } from './components/AQIScale';
import { AlertBanner } from './components/AlertBanner';
import { CitySearch } from './components/CitySearch';
import { Footer } from './components/Footer';
import { ForecastChart } from './components/ForecastChart';
import { HealthProfile } from './components/HealthProfile';
import { HealthRecommendation } from './components/HealthRecommendation';
import { Hero } from './components/Hero';
import { HowItWorks } from './components/HowItWorks';
import { Navbar } from './components/Navbar';
import { PollutionGuide } from './components/PollutionGuide';
import { useAirQuality } from './hooks/useAirQuality';

export function App() {
  const {
    selectedCity,
    selectedProfile,
    data,
    loading,
    error,
    isRateLimited,
    selectCity,
    setSelectedProfile,
    refresh,
    enableDemoMode,
  } = useAirQuality();

  const searchInputRef = useRef<HTMLInputElement>(null);

  const scrollToCitySearch = () => {
    const el = document.getElementById('city-search');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.setTimeout(() => {
        searchInputRef.current?.focus({ preventScroll: true });
      }, 450);
    }
  };

  const scrollToHowItWorks = () => {
    const el = document.getElementById('how-it-works');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F8FA] text-[#172B3A] overflow-x-clip">
      {/* Section 1: Sticky Navigation */}
      <Navbar onCheckAirQualityClick={scrollToCitySearch} />

      <main className="flex-1">
        {/* Section 2: Hero */}
        <Hero
          onCheckCityClick={scrollToCitySearch}
          onExploreHowItWorksClick={scrollToHowItWorks}
        />

        {/* Section 3: City Search & Popular Shortcuts */}
        <CitySearch
          selectedCity={selectedCity}
          onSelectCity={selectCity}
          inputRef={searchInputRef}
        />

        {/* Section 4: Current Air Quality Dashboard & Pollutant Cards */}
        <AQIDashboard
          selectedCity={selectedCity}
          data={data}
          loading={loading}
          error={error}
          isRateLimited={isRateLimited}
          onRefresh={refresh}
          onEnableDemoMode={enableDemoMode}
        />

        {/* Section 8 (Contextual Alert Banner right after dashboard or forecast — let's check order!) */}
        {/* Prompt section order: 5 Health Profile, 6 Health Recommendation, 7 24-Hour Forecast, 8 Alert Banner, 9 Understanding Pollution, 10 AQI Scale, 11 How It Works, 12 About, 13 Footer */}
        {/* Section 5: Personalized Health Profile */}
        <HealthProfile
          selectedProfile={selectedProfile}
          onSelectProfile={setSelectedProfile}
        />

        {/* Section 6: Personalized Health Recommendation */}
        <HealthRecommendation
          category={data?.category ?? null}
          currentAqi={data?.currentAqi ?? null}
          selectedProfile={selectedProfile}
          cityName={data?.city.name ?? selectedCity.name}
        />

        {/* Section 7: 24-Hour Air Quality Forecast & Best Time to Go Outside */}
        <ForecastChart
          hourlyForecast={data?.hourlyForecast ?? []}
          cityName={data?.city.name ?? selectedCity.name}
          timezone={data?.timezone ?? selectedCity.timezone ?? 'Local Time'}
          loading={loading}
          isDemoMode={data?.isDemoMode ?? false}
        />

        {/* Section 8: Air Quality Alert Banner */}
        <AlertBanner
          category={data?.category ?? null}
          currentAqi={data?.currentAqi ?? null}
          cityName={data?.city.name ?? selectedCity.name}
        />

        {/* Section 9: Understanding Air Pollution */}
        <PollutionGuide />

        {/* Section 10: AQI Category Guide */}
        <AQIScale activeCategoryName={data?.category?.name ?? null} />

        {/* Section 11: How BreatheWise Works */}
        <HowItWorks />

        {/* Section 12: About the Project */}
        <About />
      </main>

      {/* Section 13: Footer */}
      <Footer />
    </div>
  );
}

export default App;
