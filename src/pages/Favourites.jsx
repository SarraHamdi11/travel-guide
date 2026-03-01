import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ArrowRight, Bookmark, Compass } from 'lucide-react';
import DestinationCard from '../components/DestinationCard';
import useFavouritesStore from '../store/favouritesStore';

const Favourites = () => {
  const favourites = useFavouritesStore(state => state.favourites);

  return (
    <div className="min-h-screen bg-soft-white py-8 pt-28">
      <div className="section-container">
        {/* Header */}
        <div className="text-center mb-10 max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-coral/10 text-coral rounded-full text-sm font-medium mb-4">
            <Bookmark className="h-4 w-4" />
            Saved Destinations
          </span>
          <h1 className="text-h1 md:text-display font-bold text-charcoal mb-4">My Favourites</h1>
          <p className="text-body text-medium-grey">
            Your saved destinations. Plan your trips and keep track of places you want to visit.
          </p>
        </div>

        {/* Favourites Grid */}
        {favourites.length > 0 ? (
          <>
            <div className="flex items-center justify-between mb-6">
              <p className="text-small text-medium-grey">
                <span className="font-semibold text-charcoal">{favourites.length}</span> destination{favourites.length !== 1 ? 's' : ''} saved
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {favourites.map(destination => (
                <DestinationCard key={destination.id} destination={destination} />
              ))}
            </div>
          </>
        ) : (
          <div className="text-center py-20">
            <div className="w-24 h-24 bg-light-gray rounded-full flex items-center justify-center mx-auto mb-6">
              <Heart className="h-12 w-12 text-medium-grey" />
            </div>
            <h2 className="text-h2 font-bold text-charcoal mb-3">No Favourites Yet</h2>
            <p className="text-body text-medium-grey mb-8 max-w-md mx-auto">
              You haven't saved any destinations yet. Browse our collection and save your favourite places!
            </p>
            <Link
              to="/destinations"
              className="btn-primary inline-flex items-center gap-2"
            >
              <Compass className="h-5 w-5" />
              <span>Explore Destinations</span>
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default Favourites;
