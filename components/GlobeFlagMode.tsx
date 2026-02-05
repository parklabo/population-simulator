'use client';

import { useState, useEffect } from 'react';
import { CountryData } from '@/lib/world-data';

interface GlobeFlagModeProps {
  isEnabled: boolean;
  onToggle: () => void;
  selectedCountry: CountryData | null;
}

export default function GlobeFlagMode({ isEnabled, onToggle, selectedCountry }: GlobeFlagModeProps) {
  const [displayMode, setDisplayMode] = useState<'flags' | 'dots' | 'both'>('dots');
  const [flagSize, setFlagSize] = useState<'small' | 'medium' | 'large'>('medium');
  const [showCriticalOnly, setShowCriticalOnly] = useState(() => {
    // Performance optimization: limit flags for mobile
    if (typeof window !== 'undefined' && window.innerWidth < 768) {
      return true;
    }
    return false;
  });

  // Update showCriticalOnly when switching to flags mode on mobile
  const handleDisplayModeChange = (mode: 'flags' | 'dots' | 'both') => {
    setDisplayMode(mode);
    if (typeof window !== 'undefined' && window.innerWidth < 768 && mode === 'flags') {
      setShowCriticalOnly(true);
    }
  };

  return (
    <div className="absolute top-4 right-4 z-20">
      <div className="bg-black/80 backdrop-blur-sm rounded-lg p-3 border border-cyan-500/30">
        <div className="flex items-center gap-2 mb-2">
          <button
            onClick={onToggle}
            className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
              isEnabled 
                ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/50' 
                : 'bg-gray-700/50 text-gray-400 border border-gray-600'
            }`}
          >
            {isEnabled ? '🏳️ Flags ON' : '⚪ Dots'}
          </button>
        </div>

        {isEnabled && (
          <div className="space-y-2 mt-3 border-t border-cyan-500/20 pt-3">
            {/* Display Mode */}
            <div className="text-xs text-gray-400">Display Mode:</div>
            <div className="flex gap-1">
              <button
                onClick={() => handleDisplayModeChange('flags')}
                className={`px-2 py-1 text-xs rounded ${
                  displayMode === 'flags' 
                    ? 'bg-cyan-500/30 text-cyan-300' 
                    : 'bg-gray-700/30 text-gray-500'
                }`}
              >
                Flags Only
              </button>
              <button
                onClick={() => handleDisplayModeChange('both')}
                className={`px-2 py-1 text-xs rounded ${
                  displayMode === 'both' 
                    ? 'bg-cyan-500/30 text-cyan-300' 
                    : 'bg-gray-700/30 text-gray-500'
                }`}
              >
                Both
              </button>
              <button
                onClick={() => handleDisplayModeChange('dots')}
                className={`px-2 py-1 text-xs rounded ${
                  displayMode === 'dots' 
                    ? 'bg-cyan-500/30 text-cyan-300' 
                    : 'bg-gray-700/30 text-gray-500'
                }`}
              >
                Dots
              </button>
            </div>

            {/* Flag Size */}
            {(displayMode === 'flags' || displayMode === 'both') && (
              <>
                <div className="text-xs text-gray-400 mt-2">Flag Size:</div>
                <div className="flex gap-1">
                  {(['small', 'medium', 'large'] as const).map(size => (
                    <button
                      key={size}
                      onClick={() => setFlagSize(size)}
                      className={`px-2 py-1 text-xs rounded capitalize ${
                        flagSize === size 
                          ? 'bg-cyan-500/30 text-cyan-300' 
                          : 'bg-gray-700/30 text-gray-500'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </>
            )}

            {/* Performance Mode */}
            <label className="flex items-center gap-2 mt-2 cursor-pointer">
              <input
                type="checkbox"
                checked={showCriticalOnly}
                onChange={(e) => setShowCriticalOnly(e.target.checked)}
                className="w-3 h-3 rounded bg-gray-700 border-gray-600 text-cyan-500 focus:ring-cyan-500 focus:ring-offset-0"
              />
              <span className="text-xs text-gray-400">
                Critical countries only (better performance)
              </span>
            </label>

            {/* Selected Country Info */}
            {selectedCountry && (
              <div className="mt-3 pt-3 border-t border-cyan-500/20">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">{selectedCountry.flag}</span>
                  <div>
                    <div className="text-xs text-cyan-400 font-bold">
                      {selectedCountry.name}
                    </div>
                    <div className="text-xs text-gray-500">
                      Birth Rate: {selectedCountry.birthRate}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

// Helper function to generate flag HTML elements
export function createFlagElement(country: CountryData, size: 'small' | 'medium' | 'large' = 'medium') {
  const sizeMap = {
    small: 'text-base',
    medium: 'text-xl',
    large: 'text-2xl'
  };

  const status = country.birthRate < 1.5 ? 'critical' : 
                 country.birthRate < 2.1 ? 'warning' : 'stable';

  // Add explicit font-family to ensure emoji rendering
  const flagStyle = `
    font-family: "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", "Android Emoji", "EmojiOne Color", "Twemoji Mozilla", system-ui, -apple-system, sans-serif;
    filter: drop-shadow(0 2px 4px rgba(0,0,0,0.8));
  `;

  // Fallback for countries with potential rendering issues
  const getFlagDisplay = () => {
    // Add country code fallback for specific countries that might have rendering issues
    if (country.id === 'JP' && !country.flag) return 'JP';
    if (country.id === 'TW' && !country.flag) return 'TW';
    return country.flag || country.id;
  };

  // Simpler, cleaner design without too many effects
  return `
    <div class="flag-container relative flex items-center justify-center">
      <div class="${sizeMap[size]} flag-emoji" style="${flagStyle}">
        <span style="display: inline-block; vertical-align: middle;">${getFlagDisplay()}</span>
      </div>
      ${status === 'critical' ? '<div class="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>' : ''}
    </div>
  `;
}

// Export configuration for the globe
export function getFlagConfiguration(
  displayMode: 'flags' | 'dots' | 'both',
  flagSize: 'small' | 'medium' | 'large',
  showCriticalOnly: boolean
) {
  return {
    displayMode,
    flagSize,
    showCriticalOnly,
    // Size multipliers for different modes
    sizeMultiplier: {
      small: 0.8,
      medium: 1.0,
      large: 1.3
    }[flagSize],
    // Filter function for performance
    filterCountries: (countries: CountryData[]) => {
      if (!showCriticalOnly) return countries;
      return countries.filter(c => c.birthRate < 2.1);
    }
  };
}