import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Compass, Heart, Globe, Star, TrendingUp, Shield, Zap } from 'lucide-react';
import DestinationCard from '../components/DestinationCard';
import destinations from '../data/destinations';

const Home = () => {
  const featuredDestinations = destinations.slice(0, 4);
  const trendingDestinations = [destinations[0], destinations[7], destinations[15], destinations[24]]; // Bali, Paris, NY, Sydney

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative h-[600px] md:h-[700px] flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=1920)',
          }}
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-gray-900/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-orange-500/30 to-yellow-500/20" />
        
        {/* Content */}
        <div className="relative z-10 text-center text-white px-4 max-w-5xl mx-auto animate-fade-in">
          <span className="inline-block px-4 py-1.5 bg-white/20 backdrop-blur-sm rounded-full text-sm font-medium mb-6 border border-white/30">
            ✨ Discover 26+ Amazing Destinations
          </span>
          <h1 className="text-display md:text-[72px] font-bold mb-6 leading-tight">
            Explore The
            <span className="text-gradient bg-gradient-to-r from-yellow-500 to-white bg-clip-text text-transparent"> World</span>
          </h1>
          <p className="text-xl md:text-2xl mb-10 text-white/90 max-w-2xl mx-auto leading-relaxed">
            Discover amazing destinations, create unforgettable memories, and find your next adventure
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/destinations"
              className="btn-primary inline-flex items-center space-x-2"
            >
              <Compass className="h-5 w-5" />
              <span>Explore Destinations</span>
              <ArrowRight className="h-5 w-5" />
            </Link>
            <Link
              to="/destinations"
              className="btn-secondary border-white text-white hover:bg-white/10 px-8 py-4 rounded-lg text-lg font-semibold"
            >
              <span>View All Places</span>
            </Link>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center pt-2">
            <div className="w-1.5 h-1.5 bg-white rounded-full" />
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-gray-100 border-y border-gray-200">
        <div className="section-container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: '26+', label: 'Destinations', icon: Globe },
              { value: '5', label: 'Continents', icon: MapPin },
              { value: '6', label: 'Climate Types', icon: Compass },
              { value: '4.8', label: 'Avg Rating', icon: Star },
            ].map((stat, index) => (
              <div key={index} className="text-center group">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <stat.icon className="h-5 w-5 text-orange-500 group-hover:text-yellow-500 transition-colors duration-sm" />
                  <span className="text-h1 font-bold text-orange-500 group-hover:text-yellow-500 transition-colors duration-sm">{stat.value}</span>
                </div>
                <span className="text-small text-gray-500 uppercase tracking-wider">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="section-container">
          <div className="text-center mb-16 max-w-2xl mx-auto">
            <span className="text-label font-semibold text-orange-500 uppercase tracking-wider mb-2 block">Why Choose Us</span>
            <h2 className="text-h1 font-bold text-gray-900 mb-4">Plan Your Perfect Trip</h2>
            <p className="text-body text-gray-500">
              Your ultimate companion for discovering the world's most beautiful destinations
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { 
                icon: MapPin, 
                title: '26+ Destinations', 
                desc: 'Explore curated destinations across all continents with detailed guides and insider tips.',
                color: 'orange-500'
              },
              { 
                icon: Compass, 
                title: 'Smart Filters', 
                desc: 'Find your perfect destination with region and climate filters that match your preferences.',
                color: 'coral'
              },
              { 
                icon: Heart, 
                title: 'Save Favourites', 
                desc: 'Keep track of your dream destinations and plan your trips with our favourites feature.',
                color: 'yellow-500'
              },
            ].map((feature, index) => (
              <div key={index} className="group p-8 bg-gray-100 rounded-xl border border-gray-200 hover:border-orange-500/30 hover:shadow-card-hover transition-all duration-md">
                <div className={`w-14 h-14 rounded-xl bg-${feature.color}/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-sm`}>
                  <feature.icon className={`h-7 w-7 text-${feature.color}`} />
                </div>
                <h3 className="text-h3 font-semibold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-small text-gray-500 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Destinations */}
      <section className="py-20 bg-gray-100">
        <div className="section-container">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-4">
            <div>
              <span className="text-label font-semibold text-yellow-500 uppercase tracking-wider mb-2 block">Featured</span>
              <h2 className="text-h1 font-bold text-gray-900 mb-2">Popular Destinations</h2>
              <p className="text-body text-gray-500">Hand-picked favourites to inspire your next journey</p>
            </div>
            <Link
              to="/destinations"
              className="btn-secondary group"
            >
              <span>View All</span>
              <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform duration-sm" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredDestinations.map((destination, index) => (
              <div key={destination.id} className={`${index === 0 ? 'md:col-span-2 md:row-span-2' : ''}`}>
                <DestinationCard destination={destination} featured={index === 0} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trending Section */}
      <section className="py-20 bg-white">
        <div className="section-container">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-4">
            <div>
              <span className="text-label font-semibold text-coral uppercase tracking-wider mb-2 block">Trending Now</span>
              <h2 className="text-h1 font-bold text-gray-900 mb-2">Hot Destinations</h2>
              <p className="text-body text-gray-500">Most popular places travellers are visiting right now</p>
            </div>
            <div className="flex items-center gap-2 text-coral">
              <TrendingUp className="h-5 w-5" />
              <span className="text-small font-semibold">+25% this month</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {trendingDestinations.map(destination => (
              <DestinationCard key={destination.id} destination={destination} trending />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-orange-500 to-yellow-500 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl transform -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl transform translate-x-1/2 translate-y-1/2" />
        </div>
        
        <div className="section-container relative z-10">
          <div className="max-w-3xl mx-auto text-center text-white">
            <h2 className="text-h1 md:text-display font-bold mb-6">Ready to Start Your Adventure?</h2>
            <p className="text-xl mb-10 text-white/90">
              Browse our complete collection of destinations and start planning your dream trip today. Your next unforgettable journey awaits.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/destinations"
                className="bg-white text-orange-500 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 hover:shadow-elevation-4 transition-all duration-sm inline-flex items-center space-x-2"
              >
                <Globe className="h-5 w-5" />
                <span>Browse All Destinations</span>
              </Link>
            </div>
            
            {/* Trust Indicators */}
            <div className="mt-12 flex flex-wrap items-center justify-center gap-6 text-white/70 text-small">
              <div className="flex items-center gap-2">
                <Shield className="h-4 w-4" />
                <span>Trusted by 10K+ travellers</span>
              </div>
              <div className="flex items-center gap-2">
                <Zap className="h-4 w-4" />
                <span>Free forever</span>
              </div>
              <div className="flex items-center gap-2">
                <Star className="h-4 w-4" />
                <span>4.9/5 user rating</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
