import { useState, useEffect } from 'react';

// This is a placeholder. In a real app, this would be in a .env file.
const API_KEY = process.env.OPENWEATHER_API_KEY || ''; // Will be falsy in this environment

interface WeatherData {
  id: number;
  main: {
    temp: number;
    feels_like: number;
    humidity: number;
  };
  weather: {
    description: string;
    icon: string;
  }[];
  wind: {
    speed: number;
  };
}

export const useWeather = (lat: number, lon: number) => {
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchWeather = async () => {
      setLoading(true);
      setError(null);

      // If no API key is provided, use mock data after a short delay
      if (!API_KEY) {
        console.warn("OPENWEATHER_API_KEY not found. Using static weather data as fallback.");
        setTimeout(() => {
          setError("API key not available. Showing static data.");
          setLoading(false);
        }, 800);
        return;
      }

      try {
        const response = await fetch(
          `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&lang=it&appid=${API_KEY}`
        );
        if (!response.ok) {
          throw new Error('Failed to fetch weather data from API');
        }
        const data: WeatherData = await response.json();
        setWeatherData(data);
      } catch (err) {
        console.error("Weather fetch error:", err);
        if (err instanceof Error) {
            setError(err.message);
        } else {
            setError('An unknown error occurred');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchWeather();
  }, [lat, lon]);

  return { weatherData, loading, error };
};