import React from 'react';
import { Search, MapPin, Thermometer, X, SlidersHorizontal } from 'lucide-react';

const FilterBar = ({ 
  regions, 
  climates, 
  selectedRegion, 
  selectedClimate, 
  onRegionChange, 
  onClimateChange, 
  resultCount, 
  searchTerm, 
  onSearchChange 
}) => {
  const hasActiveFilters = selectedRegion !== 'All' || selectedClimate !== 'All' || searchTerm;

  const clearAllFilters = () => {
    onRegionChange('All');
    onClimateChange('All');
    onSearchChange('');
  };

  return (
    <div className="bg-white rounded-xl shadow-elevation-2 p-6 mb-8">
      {/* Search */}
      <div className="relative mb-6">
        <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-medium-gray" />
        <input
          type="text"
          placeholder="Search destinations..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          className="input-search w-full"
        />
        {searchTerm && (
          <button
            onClick={() => onSearchChange('')}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 p-1 rounded-full hover:bg-soft-white transition-colors"
            aria-label="Clear search"
          >
            <X className="h-4 w-4 text-medium-gray" />
          </button>
        )}
      </div>

      {/* Filters Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-4">
        {/* Region Filter */}
        <div>
          <label className="flex items-center gap-2 text-small font-semibold text-charcoal uppercase tracking-wider mb-3">
            <MapPin className="h-4 w-4 text-primary" />
            Region
          </label>
          <div className="flex flex-wrap gap-2">
            {regions.map(region => (
              <button
                key={region}
                onClick={() => onRegionChange(region)}
                className={`filter-pill ${selectedRegion === region ? 'filter-pill-active' : ''}`}
              >
                {region}
              </button>
            ))}
          </div>
        </div>

        {/* Climate Filter */}
        <div>
          <label className="flex items-center gap-2 text-small font-semibold text-charcoal uppercase tracking-wider mb-3">
            <Thermometer className="h-4 w-4 text-coral" />
            Climate
          </label>
          <div className="flex flex-wrap gap-2">
            {climates.map(climate => (
              <button
                key={climate}
                onClick={() => onClimateChange(climate)}
                className={`filter-pill ${selectedClimate === climate ? 'filter-pill-active' : ''}`}
              >
                {climate}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Results & Clear */}
      <div className="flex items-center justify-between pt-4 border-t border-light-gray">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="h-4 w-4 text-medium-gray" />
          <p className="text-small text-dark-gray">
            <span className="font-semibold text-primary">{resultCount}</span>
            {' '}destination{resultCount !== 1 ? 's' : ''} found
          </p>
        </div>
        
        {hasActiveFilters && (
          <button
            onClick={clearAllFilters}
            className="flex items-center gap-1.5 text-small text-coral hover:text-coral-hover font-medium transition-colors duration-sm"
          >
            <X className="h-4 w-4" />
            Clear filters
          </button>
        )}
      </div>
    </div>
  );
};

export default FilterBar;
