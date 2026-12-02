import { useCallback, useEffect, useRef, useState } from 'react';
import {
  buildDemoAirQualityData,
  fetchAirQualityForCity,
} from '../services/airQualityService';
import { DEFAULT_CITY } from '../services/geocodingService';
import { AirQualityData, CityLocation, HealthProfileId } from '../types/airQuality';

const CITY_STORAGE_KEY = 'breathewise_selected_city';
const PROFILE_STORAGE_KEY = 'breathewise_health_profile';

function loadStoredCity(): CityLocation {
  try {
    const raw = localStorage.getItem(CITY_STORAGE_KEY);
    if (!raw) return DEFAULT_CITY;
    const parsed = JSON.parse(raw) as Partial<CityLocation>;
    if (
      typeof parsed.name === 'string' &&
      typeof parsed.latitude === 'number' &&
      typeof parsed.longitude === 'number' &&
      typeof parsed.country === 'string'
    ) {
      return {
        id: typeof parsed.id === 'number' ? parsed.id : Date.now(),
        name: parsed.name,
        admin1: parsed.admin1,
        country: parsed.country,
        latitude: parsed.latitude,
        longitude: parsed.longitude,
        timezone: parsed.timezone,
      };
    }
  } catch {
    // Ignore storage read errors
  }
  return DEFAULT_CITY;
}

function loadStoredProfile(): HealthProfileId {
  try {
    const raw = localStorage.getItem(PROFILE_STORAGE_KEY);
    if (raw === 'child' || raw === 'elderly' || raw === 'asthma' || raw === 'normal') {
      return raw;
    }
  } catch {
    // Ignore storage read errors
  }
  return 'normal';
}

export function useAirQuality() {
  const [selectedCity, setSelectedCity] = useState<CityLocation>(loadStoredCity);
  const [selectedProfile, setSelectedProfileState] = useState<HealthProfileId>(loadStoredProfile);
  const [data, setData] = useState<AirQualityData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [isRateLimited, setIsRateLimited] = useState<boolean>(false);

  const requestIdRef = useRef<number>(0);
  const abortControllerRef = useRef<AbortController | null>(null);

  const loadCityAirQuality = useCallback(async (city: CityLocation) => {
    // Cancel any in-flight request so stale responses never overwrite newer selections
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }

    const controller = new AbortController();
    abortControllerRef.current = controller;
    const currentRequestId = ++requestIdRef.current;

    setLoading(true);
    setError(null);
    setIsRateLimited(false);

    try {
      const result = await fetchAirQualityForCity(city, controller.signal);
      if (currentRequestId !== requestIdRef.current) {
        return;
      }
      setData(result);
      setLoading(false);
    } catch (err) {
      if (controller.signal.aborted || currentRequestId !== requestIdRef.current) {
        return;
      }
      const message =
        err instanceof Error ? err.message : 'Unable to retrieve air-quality data right now.';
      const rateLimitFlag = Boolean((err as { isRateLimit?: boolean })?.isRateLimit);
      setError(message);
      setIsRateLimited(rateLimitFlag);
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadCityAirQuality(selectedCity);
    return () => {
      abortControllerRef.current?.abort();
    };
  }, [selectedCity, loadCityAirQuality]);

  const selectCity = useCallback((city: CityLocation) => {
    try {
      localStorage.setItem(CITY_STORAGE_KEY, JSON.stringify(city));
    } catch {
      // Ignore storage write errors
    }
    setSelectedCity(city);
  }, []);

  const setSelectedProfile = useCallback((profile: HealthProfileId) => {
    try {
      localStorage.setItem(PROFILE_STORAGE_KEY, profile);
    } catch {
      // Ignore storage write errors
    }
    setSelectedProfileState(profile);
  }, []);

  const refresh = useCallback(() => {
    loadCityAirQuality(selectedCity);
  }, [selectedCity, loadCityAirQuality]);

  const enableDemoMode = useCallback(() => {
    setError(null);
    setIsRateLimited(false);
    setLoading(false);
    setData(buildDemoAirQualityData(selectedCity));
  }, [selectedCity]);

  return {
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
  };
}
