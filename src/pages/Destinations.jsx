import React, { useState, useMemo } from 'react';
import { MapPin, Globe, ArrowRight } from 'lucide-react';
import DestinationCard from '../components/DestinationCard';
import FilterBar from '../components/FilterBar';
import destinations, { regions, climates } from '../data/destinations';

const Destinations = () => {
  const [selectedRegion, setSelectedRegion] = useState('All');
  const [selectedClimate, setSelectedClimate] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredDestinations = useMemo(() => {
    return destinations.filter(destination => {
      const matchesRegion = selectedRegion === 'All' || destination.region === selectedRegion;
      const matchesClimate = selectedClimate === 'All' || destination.climate === selectedClimate;
      const matchesSearch = destination.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          destination.country.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesRegion && matchesClimate && matchesSearch;
    });
  }, [selectedRegion, selectedClimate, searchTerm]);

  return (
    <div className="min-h-screen bg-soft-white py-8 pt-28">
      <div className="section-container text-center">
        {/* Header */}
        <div className="text-center mb-10 max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-coral/10 text-coral rounded-full text-sm font-medium mb-4">
            <Globe className="h-4 w-4" />
            Explore the World
          </span>
          <h1 className="text-h1 md:text-display font-bold text-charcoal mb-4">All Destinations</h1>
          <p className="text-body text-medium-grey">
            Explore our curated collection of 26 amazing destinations across all continents. 
            Filter by region, climate, or search for specific places.
          </p>
        </div>

        {/* Filters */}
        <FilterBar
          regions={regions}
          climates={climates}
          selectedRegion={selectedRegion}
          selectedClimate={selectedClimate}
          onRegionChange={setSelectedRegion}
          onClimateChange={setSelectedClimate}
          resultCount={filteredDestinations.length}
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
        />

        {/* Destinations Grid */}
        {filteredDestinations.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredDestinations.map(destination => (
              <DestinationCard key={destination.id} destination={destination} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="w-24 h-24 bg-light-gray rounded-full flex items-center justify-center mx-auto mb-6">
              <MapPin className="h-10 w-10 text-medium-grey" />
            </div>
            <h3 className="text-h3 font-semibold text-charcoal mb-2">No destinations found</h3>
            <p className="text-medium-grey mb-6">Try adjusting your filters to find what you're looking for.</p>
            <button
              onClick={() => {
                setSelectedRegion('All');
                setSelectedClimate('All');
                setSearchTerm('');
              }}
              className="btn-primary inline-flex items-center gap-2"
            >
              <ArrowRight className="h-4 w-4" />
              Clear all filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Destinations;
