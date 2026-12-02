import React, { useEffect, useId, useRef, useState } from 'react';
import { Loader2, MapPin, Search, X } from 'lucide-react';
import { POPULAR_CITIES, searchCities } from '../services/geocodingService';
import { CityLocation } from '../types/airQuality';

interface CitySearchProps {
  selectedCity: CityLocation;
  onSelectCity: (city: CityLocation) => void;
  inputRef?: React.RefObject<HTMLInputElement>;
}

export const CitySearch: React.FC<CitySearchProps> = ({
  selectedCity,
  onSelectCity,
  inputRef,
}) => {
  const [query, setQuery] = useState<string>('');
  const [results, setResults] = useState<CityLocation[]>([]);
  const [isSearching, setIsSearching] = useState<boolean>(false);
  const [searchError, setSearchError] = useState<string | null>(null);
  const [dropdownOpen, setDropdownOpen] = useState<boolean>(false);
  const [highlightedIndex, setHighlightedIndex] = useState<number>(-1);

  const containerRef = useRef<HTMLDivElement>(null);
  const listboxId = useId();
  const inputId = useId();

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    const trimmed = query.trim();
    if (trimmed.length < 2) {
      setResults([]);
      setSearchError(null);
      setIsSearching(false);
      return;
    }

    const controller = new AbortController();
    const timer = window.setTimeout(async () => {
      setIsSearching(true);
      setSearchError(null);
      try {
        const cities = await searchCities(trimmed, controller.signal);
        if (!controller.signal.aborted) {
          setResults(cities);
          setDropdownOpen(true);
          setHighlightedIndex(cities.length > 0 ? 0 : -1);
          setIsSearching(false);
        }
      } catch (err) {
        if (!controller.signal.aborted) {
          setSearchError(err instanceof Error ? err.message : 'Unable to search cities.');
          setResults([]);
          setDropdownOpen(true);
          setIsSearching(false);
        }
      }
    }, 320);

    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [query]);

  const handleChooseCity = (city: CityLocation) => {
    onSelectCity(city);
    setQuery('');
    setResults([]);
    setDropdownOpen(false);
    setHighlightedIndex(-1);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!dropdownOpen || results.length === 0) {
      if (e.key === 'Escape') {
        setDropdownOpen(false);
      }
      return;
    }

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setHighlightedIndex((prev) => (prev + 1) % results.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setHighlightedIndex((prev) => (prev <= 0 ? results.length - 1 : prev - 1));
    } else if (e.key === 'Enter' && highlightedIndex >= 0 && results[highlightedIndex]) {
      e.preventDefault();
      handleChooseCity(results[highlightedIndex]);
    } else if (e.key === 'Escape') {
      setDropdownOpen(false);
    }
  };

  return (
    <section id="city-search" className="pt-10 sm:pt-12 pb-6">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl bg-white border border-[#E2E8F0] shadow-card p-6 sm:p-8">
          <div className="max-w-2xl mb-6">
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#16324F] tracking-tight">
              Check the Air Around You
            </h2>
            <p className="text-sm sm:text-base text-[#64748B] mt-1.5">
              Choose your city to discover its current air-quality conditions.
            </p>
          </div>

          {/* Search Input & Suggestions Dropdown */}
          <div ref={containerRef} className="relative">
            <label htmlFor={inputId} className="sr-only">
              Search for a city
            </label>
            <div className="relative flex items-center">
              <Search
                className="w-5 h-5 text-[#64748B] absolute left-4 pointer-events-none"
                aria-hidden="true"
              />
              <input
                ref={inputRef}
                id={inputId}
                type="text"
                role="combobox"
                aria-expanded={dropdownOpen}
                aria-controls={listboxId}
                aria-autocomplete="list"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  if (e.target.value.trim().length >= 2) {
                    setDropdownOpen(true);
                  } else {
                    setDropdownOpen(false);
                  }
                }}
                onFocus={() => {
                  if (query.trim().length >= 2) {
                    setDropdownOpen(true);
                  }
                }}
                onKeyDown={handleKeyDown}
                placeholder="Search any city (e.g., Chennai, Delhi, London, Tokyo)..."
                className="w-full h-12 sm:h-13 pl-12 pr-12 rounded-xl bg-[#F5F8FA] border border-[#E2E8F0] text-[#172B3A] placeholder:text-[#64748B] text-sm sm:text-base focus:bg-white focus:border-[#159A91] transition-colors"
              />
              {isSearching ? (
                <Loader2
                  className="w-5 h-5 text-[#159A91] animate-spin absolute right-4"
                  aria-label="Searching cities"
                />
              ) : (
                query.length > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      setQuery('');
                      setResults([]);
                      setDropdownOpen(false);
                      setSearchError(null);
                    }}
                    aria-label="Clear city search"
                    className="absolute right-3 p-1.5 rounded-lg text-[#64748B] hover:text-[#172B3A] hover:bg-[#E2E8F0]/50 transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )
              )}
            </div>

            {/* Dropdown */}
            {dropdownOpen && query.trim().length >= 2 && (
              <div
                id={listboxId}
                role="listbox"
                aria-label="Matching cities"
                className="absolute left-0 right-0 mt-2 z-30 rounded-2xl bg-white border border-[#E2E8F0] shadow-card-hover overflow-hidden max-h-80 overflow-y-auto"
              >
                {isSearching && results.length === 0 ? (
                  <div className="p-4 text-sm text-[#64748B] flex items-center gap-2.5">
                    <Loader2 className="w-4 h-4 animate-spin text-[#159A91]" />
                    <span>Searching Open-Meteo geocoding directory...</span>
                  </div>
                ) : searchError ? (
                  <div className="p-4 text-sm text-[#DC2626] bg-[#FEF2F2]">
                    {searchError}
                  </div>
                ) : results.length === 0 ? (
                  <div className="p-4 text-sm text-[#64748B]">
                    No matching cities found for &ldquo;{query.trim()}&rdquo;. Check spelling or
                    try another nearby city.
                  </div>
                ) : (
                  <ul className="divide-y divide-[#E2E8F0]">
                    {results.map((city, idx) => {
                      const isHighlighted = idx === highlightedIndex;
                      const regionLabel = [city.admin1, city.country].filter(Boolean).join(', ');
                      return (
                        <li
                          key={`${city.id}-${city.latitude}-${city.longitude}`}
                          role="option"
                          aria-selected={isHighlighted}
                        >
                          <button
                            type="button"
                            onClick={() => handleChooseCity(city)}
                            className={`w-full text-left px-4 py-3 flex items-center justify-between gap-3 transition-colors ${
                              isHighlighted
                                ? 'bg-[#EAF7F3] text-[#16324F]'
                                : 'hover:bg-[#F5F8FA] text-[#172B3A]'
                            }`}
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              <MapPin
                                className="w-4 h-4 text-[#159A91] shrink-0"
                                aria-hidden="true"
                              />
                              <div className="min-w-0">
                                <p className="text-sm font-semibold truncate">{city.name}</p>
                                <p className="text-xs text-[#64748B] truncate">{regionLabel}</p>
                              </div>
                            </div>
                            <span className="text-[11px] font-medium text-[#64748B] shrink-0">
                              {city.latitude.toFixed(2)}°, {city.longitude.toFixed(2)}°
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            )}
          </div>

          {/* Popular City Shortcuts */}
          <div className="mt-5">
            <span className="block text-xs font-semibold uppercase tracking-wider text-[#64748B] mb-2.5">
              Popular Cities
            </span>
            <div className="flex flex-wrap gap-2">
              {POPULAR_CITIES.map((city) => {
                const isSelected =
                  selectedCity.name.toLowerCase() === city.name.toLowerCase() &&
                  Math.abs(selectedCity.latitude - city.latitude) < 0.25;
                return (
                  <button
                    key={city.id}
                    type="button"
                    onClick={() => handleChooseCity(city)}
                    aria-pressed={isSelected}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium border transition-all ${
                      isSelected
                        ? 'bg-[#EAF7F3] border-[#159A91] text-[#107C73] font-semibold shadow-sm'
                        : 'bg-[#F5F8FA] border-[#E2E8F0] text-[#172B3A] hover:border-[#159A91]/60 hover:bg-white'
                    }`}
                  >
                    <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{city.name}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
