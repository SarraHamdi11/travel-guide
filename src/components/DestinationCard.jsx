import React from 'react';
import { Heart, MapPin, Thermometer, DollarSign, Star, ArrowUpRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import useFavouritesStore from '../store/favouritesStore';
import RatingStars from './RatingStars';

const DestinationCard = ({ destination, featured = false, trending = false }) => {
  const navigate = useNavigate();
  const { addFavourite, removeFavourite, isFavourite } = useFavouritesStore();
  const favourite = isFavourite(destination.id);

  const handleFavouriteClick = (e) => {
    e.stopPropagation();
    if (favourite) {
      removeFavourite(destination.id);
    } else {
      addFavourite(destination);
    }
  };

  const handleCardClick = () => {
    navigate(`/destination/${destination.id}`);
  };

  return (
    <div
      className={`group bg-white rounded-xl shadow-elevation-2 overflow-hidden cursor-pointer
        transition-all duration-md ease-out
        hover:shadow-card-hover hover:-translate-y-1
        ${featured ? 'ring-2 ring-gold ring-offset-2' : ''}`}
      onClick={handleCardClick}
    >
      {/* Image Container */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={destination.image}
          alt={destination.name}
          className="w-full h-full object-cover transition-transform duration-md ease-out group-hover:scale-110"
          loading="lazy"
        />
        
        {/* Gradient Overlay on Hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-md" />
        
        {/* Favourite Button */}
        <button
          onClick={handleFavouriteClick}
          className={`absolute top-3 right-3 p-2.5 rounded-full transition-all duration-sm ease-out
            ${favourite 
              ? 'bg-coral text-white shadow-lg scale-110' 
              : 'bg-white/90 text-dark-grey hover:bg-white hover:text-coral shadow-md'
            }`}
          aria-label={favourite ? 'Remove from favourites' : 'Add to favourites'}
        >
          <Heart
            className={`h-5 w-5 transition-transform duration-sm ${
              favourite ? 'fill-current animate-bounce-heart' : ''
            }`}
          />
        </button>

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {trending && (
            <span className="inline-flex items-center gap-1 px-3 py-1 bg-coral text-white text-xs font-semibold rounded-md shadow-md backdrop-blur-sm">
              <span className="animate-pulse">🔥</span> Trending
            </span>
          )}
          {featured && (
            <span className="inline-flex items-center gap-1 px-3 py-1 bg-gold text-white text-xs font-semibold rounded-md shadow-md backdrop-blur-sm">
              <Star className="h-3 w-3 fill-current" /> Featured
            </span>
          )}
        </div>

        {/* Climate Badge */}
        <div className="absolute bottom-3 left-3">
          <span className="px-3 py-1.5 bg-primary/90 text-white text-xs font-medium rounded-md shadow-md backdrop-blur-sm">
            {destination.climate}
          </span>
        </div>

        {/* View Details Button (appears on hover) */}
        <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-all duration-sm transform translate-y-2 group-hover:translate-y-0">
          <span className="inline-flex items-center gap-1 px-3 py-1.5 bg-white text-primary text-xs font-semibold rounded-md shadow-md">
            View Details <ArrowUpRight className="h-3 w-3" />
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        {/* Title & Rating */}
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="text-h4 font-semibold text-charcoal line-clamp-2 flex-1">
            {destination.name}
          </h3>
          <div className="flex items-center gap-1 bg-gold/10 px-2 py-1 rounded-md shrink-0">
            <Star className="h-3.5 w-3.5 text-gold fill-gold" />
            <span className="text-sm font-semibold text-gold-hover">{destination.rating}</span>
          </div>
        </div>

        {/* Location */}
        <div className="flex items-center text-medium-gray text-small mb-4">
          <MapPin className="h-4 w-4 mr-1.5 text-primary" />
          <span>{destination.country}</span>
          <span className="mx-2 text-light-gray">•</span>
          <span>{destination.region}</span>
        </div>

        {/* Rating Stars */}
        <div className="mb-4">
          <RatingStars rating={destination.rating} />
        </div>

        {/* Meta Info */}
        <div className="flex items-center justify-between pt-4 border-t border-light-grey">
          <div className="flex items-center gap-1 text-dark-gray">
            <Thermometer className="h-4 w-4 text-secondary" />
            <span className="text-small font-medium">{destination.temperature}</span>
          </div>
          <div className="flex items-center gap-1 text-primary">
            <DollarSign className="h-4 w-4" />
            <span className="text-small font-semibold">{destination.pricePerDay}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DestinationCard;
