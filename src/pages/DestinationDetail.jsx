import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Heart, ArrowLeft, MapPin, Calendar, Thermometer, DollarSign, Sun, Star, Check, ArrowUpRight, Globe } from 'lucide-react';
import destinations from '../data/destinations';
import useFavouritesStore from '../store/favouritesStore';
import RatingStars from '../components/RatingStars';

const DestinationDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addFavourite, removeFavourite, isFavourite } = useFavouritesStore();

  const destination = destinations.find(d => d.id === parseInt(id));

  if (!destination) {
    return (
      <div className="min-h-screen bg-soft-white py-20 pt-32">
        <div className="section-container text-centre">
          <div className="w-20 h-20 bg-light-grey rounded-full flex items-center justify-centre mx-auto mb-6">
            <Globe className="h-10 w-10 text-medium-grey" />
          </div>
          <h1 className="text-h1 font-bold text-charcoal mb-4">Destination Not Found</h1>
          <p className="text-body text-medium-grey mb-8">The destination you're looking for doesn't exist.</p>
          <button
            onClick={() => navigate('/destinations')}
            className="btn-primary inline-flex items-centre gap-2"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Destinations
          </button>
        </div>
      </div>
    );
  }

  const favourite = isFavourite(destination.id);

  const handleFavouriteClick = () => {
    if (favourite) {
      removeFavourite(destination.id);
    } else {
      addFavourite(destination);
    }
  };

  return (
    <div className="min-h-screen bg-soft-white pt-20">
      {/* Hero Image */}
      <div className="relative h-[400px] md:h-[500px]">
        <img
          src={destination.image}
          alt={destination.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/40 to-transparent" />
        
        {/* Back Button */}
        <button
          onClick={() => navigate('/destinations')}
          className="absolute top-6 left-6 flex items-centre gap-2 glass px-4 py-2.5 rounded-lg font-medium text-charcoal hover:text-primary transition-all duration-sm hover:shadow-elevation-3"
        >
          <ArrowLeft className="h-5 w-5" />
          <span>Back</span>
        </button>

        {/* Favourite Button */}
        <button
          onClick={handleFavouriteClick}
          className={`absolute top-6 right-6 flex items-centre gap-2 px-4 py-2.5 rounded-lg font-medium transition-all duration-sm ${
            favourite 
              ? 'bg-coral text-white shadow-lg' 
              : 'glass text-charcoal hover:text-coral hover:bg-white'
          }`}
        >
          <Heart className={`h-5 w-5 ${favourite ? 'fill-current animate-bounce-heart' : ''}`} />
          <span>{favourite ? 'Saved' : 'Save'}</span>
        </button>

        {/* Title Overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-12">
          <div className="section-container">
            <div className="flex items-center gap-2 text-white/90 mb-3 text-small">
              <MapPin className="h-4 w-4" />
              <span>{destination.country}</span>
              <span className="text-white/50">•</span>
              <span>{destination.region}</span>
            </div>
            <h1 className="text-h1 md:text-display font-bold text-white mb-4">{destination.name}</h1>
            <div className="flex items-center gap-3 flex-wrap">
              <RatingStars rating={destination.rating} size="md" />
              <span className="px-3 py-1.5 bg-primary text-white text-xs font-semibold rounded-full">
                {destination.climate}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="section-container py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Quick Info */}
            <div className="bg-white rounded-xl shadow-elevation-2 p-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                    <Calendar className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-caption text-medium-gray">Best Time</p>
                    <p className="font-semibold text-charcoal text-small">{destination.bestTime}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-coral/10 flex items-center justify-center">
                    <Thermometer className="h-6 w-6 text-coral" />
                  </div>
                  <div>
                    <p className="text-caption text-medium-gray">Temperature</p>
                    <p className="font-semibold text-charcoal text-small">{destination.temperature}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center">
                    <DollarSign className="h-6 w-6 text-gold" />
                  </div>
                  <div>
                    <p className="text-caption text-medium-gray">Price/Day</p>
                    <p className="font-semibold text-charcoal text-small">{destination.pricePerDay}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="bg-white rounded-xl shadow-elevation-2 p-6">
              <h2 className="text-h3 font-bold text-charcoal mb-4">About {destination.name}</h2>
              <p className="text-body text-dark-gray leading-relaxed">{destination.description}</p>
            </div>

            {/* Attractions */}
            <div className="bg-white rounded-xl shadow-elevation-2 p-6">
              <h2 className="text-h3 font-bold text-charcoal mb-4">Top Attractions</h2>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {destination.attractions.map((attraction, index) => (
                  <li key={index} className="flex items-center gap-3 p-3 bg-soft-white rounded-lg">
                    <Star className="h-5 w-5 text-gold fill-gold shrink-0" />
                    <span className="text-dark-gray font-medium">{attraction}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Gallery */}
            <div className="bg-white rounded-xl shadow-elevation-2 p-6">
              <h2 className="text-h3 font-bold text-charcoal mb-4">Photo Gallery</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {destination.galleryImages.map((image, index) => (
                  <div key={index} className="group relative aspect-square overflow-hidden rounded-lg">
                    <img
                      src={image}
                      alt={`${destination.name} - ${index + 1}`}
                      className="w-full h-full object-cover transition-transform duration-md group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-sm">
                      <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white text-small">
                        <span>Photo {index + 1}</span>
                        <ArrowUpRight className="h-4 w-4" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* What to Pack */}
            <div className="bg-white rounded-xl shadow-elevation-2 p-6">
              <h3 className="text-h4 font-bold text-charcoal mb-4 flex items-center gap-2">
                <Check className="h-5 w-5 text-primary" />
                What to Pack
              </h3>
              <ul className="space-y-3">
                {destination.whatToPack.map((item, index) => (
                  <li key={index} className="flex items-center gap-3 text-dark-gray">
                    <span className="w-2 h-2 bg-primary rounded-full shrink-0" />
                    <span className="text-small">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Local Tips */}
            <div className="bg-white rounded-xl shadow-elevation-2 p-6">
              <h3 className="text-h4 font-bold text-charcoal mb-4 flex items-center gap-2">
                <Sun className="h-5 w-5 text-gold" />
                Local Tips
              </h3>
              <ul className="space-y-3">
                {destination.tips.map((tip, index) => (
                  <li key={index} className="flex items-start gap-3 text-dark-gray">
                    <span className="w-2 h-2 bg-gold rounded-full mt-1.5 shrink-0" />
                    <span className="text-small leading-relaxed">{tip}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* CTA */}
            <div className="bg-gradient-primary rounded-xl p-6 text-white text-centre relative overflow-hidden">
              <div className="relative z-10">
                <h3 className="text-h4 font-bold mb-2">Love this destination?</h3>
                <p className="text-white/80 text-small mb-6">Save it to your favourites and start planning your trip!</p>
                <button
                  onClick={handleFavouriteClick}
                  className="w-full bg-white text-primary py-3 rounded-lg font-semibold hover:bg-soft-white hover:shadow-elevation-3 transition-all duration-sm"
                >
                  {favourite ? 'Remove from Favourites' : 'Add to Favourites'}
                </button>
              </div>
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl" />
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/10 rounded-full blur-2xl" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DestinationDetail;
