import React from 'react';
import { useWeather } from '../hooks/useWeather';
import { WeatherInfo } from '../types';
import { LoadingSpinner, PartlyCloudyIcon, SunnyIcon, CloudyIcon, RainIcon, StormIcon, InfoIcon } from './icons';

interface WeatherCardProps {
  coords: { lat: number; lon: number };
  staticWeather: WeatherInfo;
}

const WeatherIcon: React.FC<{ icon: string; className: string }> = ({ icon, className }) => {
  switch (icon) {
    case '01d':
    case '01n':
    case 'sunny':
        return <SunnyIcon className={className} />;
    case '02d':
    case '02n':
    case 'partly-cloudy':
        return <PartlyCloudyIcon className={className} />;
    case '03d':
    case '03n':
    case '04d':
    case '04n':
    case 'cloudy':
        return <CloudyIcon className={className} />;
    case '09d':
    case '09n':
    case '10d':
    case '10n':
    case 'rain':
        return <RainIcon className={className} />;
    case '11d':
    case '11n':
    case 'storm':
        return <StormIcon className={className} />;
    default:
        return <CloudyIcon className={className} />;
  }
};

export const WeatherCard: React.FC<WeatherCardProps> = ({ coords, staticWeather }) => {
  const { weatherData, loading, error } = useWeather(coords.lat, coords.lon);

  if (loading) {
    return (
      <div className="w-full p-4 rounded-xl bg-white shadow-sm border border-gray-200/80 flex items-center justify-center h-40">
        <LoadingSpinner className="h-6 w-6 text-teal-500" />
        <span className="ml-3 text-gray-500">Loading weather...</span>
      </div>
    );
  }
  
  const displayData = error || !weatherData ? null : weatherData;

  const renderContent = () => {
    if (displayData) {
        return (
            <div className="relative w-full p-4 rounded-xl bg-white shadow-sm border border-gray-200/80">
                <a
                    href={`https://openweathermap.org/city/${displayData.id}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute top-3 right-3 text-gray-400 hover:text-teal-600 transition-colors"
                    aria-label="View full forecast on OpenWeatherMap"
                >
                    <InfoIcon className="h-5 w-5" />
                </a>
                <div className="flex items-center space-x-4">
                    <WeatherIcon icon={displayData.weather[0].icon} className="h-20 w-20 text-amber-500 flex-shrink-0" />
                    <div>
                        <p className="font-bold text-5xl tracking-tight text-gray-800">{Math.round(displayData.main.temp)}°C</p>
                        <p className="capitalize text-gray-600 text-lg">{displayData.weather[0].description}</p>
                    </div>
                </div>
                <div className="mt-4 pt-4 border-t border-gray-100 grid grid-cols-3 gap-2 text-center text-sm">
                    <div>
                        <p className="text-gray-500">Feels like</p>
                        <p className="font-semibold text-gray-800">{Math.round(displayData.main.feels_like)}°C</p>
                    </div>
                    <div>
                        <p className="text-gray-500">Humidity</p>
                        <p className="font-semibold text-gray-800">{displayData.main.humidity}%</p>
                    </div>
                    <div>
                        <p className="text-gray-500">Wind</p>
                        <p className="font-semibold text-gray-800">{displayData.wind.speed.toFixed(1)} m/s</p>
                    </div>
                </div>
            </div>
        );
    }
    
    // Fallback to static data
    return (
        <div className="w-full p-4 rounded-xl bg-white shadow-sm border border-gray-200/80">
            <div className="flex items-center space-x-4">
                <WeatherIcon icon={staticWeather.icon} className="h-20 w-20 text-gray-400 flex-shrink-0" />
                <div>
                    <p className="font-bold text-5xl tracking-tight text-gray-800">{staticWeather.temperature}</p>
                    <p className="text-gray-600 text-lg">{staticWeather.summary}</p>
                </div>
            </div>
             <div className="mt-4 pt-4 border-t border-gray-100 text-center text-sm">
                <p className="text-gray-500">Live weather data unavailable.</p>
            </div>
        </div>
    );
  }

  return renderContent();
};