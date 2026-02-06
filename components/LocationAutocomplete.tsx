
import React, { useState, useEffect } from 'react';
import { LoadingSpinner } from './icons';

interface LocationResult {
    place_id: number;
    display_name: string;
    lat: string;
    lon: string;
}

interface LocationAutocompleteProps {
    value: string;
    onChange: (val: string, coords?: { lat: number; lon: number }) => void;
    placeholder?: string;
    className?: string;
}

export const LocationAutocomplete: React.FC<LocationAutocompleteProps> = ({ value, onChange, placeholder, className }) => {
    const [query, setQuery] = useState(value);
    const [results, setResults] = useState<LocationResult[]>([]);
    const [loading, setLoading] = useState(false);
    const [showResults, setShowResults] = useState(false);

    // Sync internal state if external value changes (e.g. reset)
    useEffect(() => {
        setQuery(value);
    }, [value]);

    useEffect(() => {
        const timeoutId = setTimeout(async () => {
            if (query.length < 3) return;
            // Prevent search if query matches the current value exactly (avoid redundant search on selection)
            // But checking equality might be tricky if user is typing. 
            // We rely on user interaction to trigger search.
            
            setLoading(true);
            try {
                // Using OpenStreetMap Nominatim API
                const res = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}&limit=5`);
                const data = await res.json();
                setResults(data);
                setShowResults(true);
            } catch (e) {
                console.error("Geocoding error", e);
            } finally {
                setLoading(false);
            }
        }, 600);
        return () => clearTimeout(timeoutId);
    }, [query]);

    const handleSelect = (item: LocationResult) => {
        // Use the primary name (first part of display_name) for the input value
        const primaryName = item.display_name.split(',')[0];
        setQuery(primaryName);
        onChange(primaryName, { lat: parseFloat(item.lat), lon: parseFloat(item.lon) });
        setShowResults(false);
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setQuery(e.target.value);
        // Pass value up without coords while typing
        onChange(e.target.value);
    };

    return (
        <div className="relative">
             <input 
                type="text" 
                value={query}
                onChange={handleChange}
                onFocus={() => query.length >= 3 && setShowResults(true)}
                onBlur={() => setTimeout(() => setShowResults(false), 200)}
                placeholder={placeholder || "Search location..."}
                className={className || "w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-teal-500 font-medium"}
            />
            {loading && <div className="absolute right-3 top-3"><LoadingSpinner className="h-5 w-5 text-teal-500" /></div>}
            
            {showResults && results.length > 0 && (
                <div className="absolute z-50 w-full mt-1 bg-white rounded-xl shadow-lg border border-slate-100 max-h-48 overflow-y-auto">
                    {results.map(item => (
                        <button
                            key={item.place_id}
                            onClick={() => handleSelect(item)}
                            className="w-full text-left px-4 py-3 hover:bg-teal-50 text-sm border-b border-slate-50 last:border-0"
                        >
                            <p className="font-medium text-slate-800 truncate">{item.display_name.split(',')[0]}</p>
                            <p className="text-xs text-slate-400 truncate">{item.display_name}</p>
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
};
