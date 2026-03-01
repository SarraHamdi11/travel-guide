import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Heart, Menu, X, Globe, Search, Compass } from 'lucide-react';
import useFavouritesStore from '../store/favouritesStore';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const favouritesCount = useFavouritesStore(state => state.getFavouritesCount());

  // Track scroll for glass effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/destinations', label: 'Destinations' },
    { path: '/favourites', label: 'Favourites' }
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <>
      <header 
        className={`fixed top-0 left-0 right-0 z-sticky transition-all duration-md ease-out ${
          isScrolled 
            ? 'bg-white/95 backdrop-blur-md shadow-elevation-2' 
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 md:h-20">
            {/* Logo */}
            <Link 
              to="/" 
              className="flex items-center space-x-2 group"
            >
              <div className="relative">
                <Globe className="h-8 w-8 text-primary transition-transform duration-sm group-hover:rotate-12" />
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-gold rounded-full border-2 border-white" />
              </div>
              <span className="text-2xl font-bold text-gradient">TravelGuide</span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-1">
              {navLinks.map(link => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-sm ease-out ${
                    isActive(link.path)
                      ? 'text-primary bg-primary/10'
                      : 'text-dark-grey hover:text-primary hover:bg-primary/5'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Right Section */}
            <div className="hidden md:flex items-center space-x-4">
              {/* Search Button */}
              <button 
                onClick={() => navigate('/destinations')}
                className="btn-icon text-dark-grey hover:text-primary"
                aria-label="Search destinations"
              >
                <Search className="h-5 w-5" />
              </button>

              {/* Favourites */}
              <Link 
                to="/favourites" 
                className="relative btn-icon text-dark-grey hover:text-coral"
                aria-label="View favourites"
              >
                <Heart className="h-5 w-5" />
                {favouritesCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-coral text-white text-xs font-semibold rounded-full h-5 w-5 flex items-center justify-centre animate-bounce-heart">
                    {favouritesCount > 9 ? '9+' : favouritesCount}
                  </span>
                )}
              </Link>

              {/* CTA Button */}
              <Link
                to="/destinations"
                className="btn-primary text-sm py-2.5 px-5"
              >
                <Compass className="h-4 w-4 mr-2 inline" />
                Explore
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 rounded-lg text-dark-gray hover:text-primary hover:bg-primary/10 transition-all duration-sm"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            >
              <div className="relative w-6 h-6">
                <span className={`absolute left-0 block w-6 h-0.5 bg-current transition-all duration-sm ${isMenuOpen ? 'top-3 rotate-45' : 'top-1'}`} />
                <span className={`absolute left-0 top-3 block w-6 h-0.5 bg-current transition-all duration-sm ${isMenuOpen ? 'opacity-0' : 'opacity-100'}`} />
                <span className={`absolute left-0 block w-6 h-0.5 bg-current transition-all duration-sm ${isMenuOpen ? 'top-3 -rotate-45' : 'top-5'}`} />
              </div>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <div 
        className={`fixed inset-0 z-modal transition-all duration-md ease-out md:hidden ${
          isMenuOpen ? 'visible' : 'invisible'
        }`}
      >
        {/* Backdrop */}
        <div 
          className={`absolute inset-0 bg-black/50 transition-opacity duration-md ${
            isMenuOpen ? 'opacity-100' : 'opacity-0'
          }`}
          onClick={() => setIsMenuOpen(false)}
        />

        {/* Drawer */}
        <div 
          className={`absolute top-0 right-0 bottom-0 w-[280px] bg-white shadow-elevation-5 transition-transform duration-md ease-out ${
            isMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          {/* Drawer Header */}
          <div className="flex items-center justify-between p-4 border-b border-light-gray">
            <Link to="/" className="flex items-center space-x-2" onClick={() => setIsMenuOpen(false)}>
              <Globe className="h-6 w-6 text-primary" />
              <span className="text-lg font-bold text-gradient">TravelGuide</span>
            </Link>
            <button
              onClick={() => setIsMenuOpen(false)}
              className="p-2 rounded-lg text-dark-gray hover:text-primary hover:bg-primary/10 transition-all duration-sm"
              aria-label="Close menu"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Drawer Links */}
          <nav className="p-4 space-y-2">
            {navLinks.map((link, index) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsMenuOpen(false)}
                className={`flex items-center space-x-3 px-4 py-3 rounded-lg text-base font-medium transition-all duration-sm ${
                  isActive(link.path)
                    ? 'text-primary bg-primary/10'
                    : 'text-dark-gray hover:text-primary hover:bg-primary/5'
                }`}
                style={{ animationDelay: `${index * 50}ms` }}
              >
                {link.path === '/' && <Compass className="h-5 w-5" />}
                {link.path === '/destinations' && <Globe className="h-5 w-5" />}
                {link.path === '/favourites' && <Heart className="h-5 w-5" />}
                <span>{link.label}</span>
                {link.path === '/favourites' && favouritesCount > 0 && (
                  <span className="ml-auto bg-coral text-white text-xs font-semibold rounded-full h-5 w-5 flex items-center justify-centre">
                    {favouritesCount}
                  </span>
                )}
              </Link>
            ))}
          </nav>

          {/* Drawer Footer */}
          <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-light-gray bg-soft-white">
            <Link
              to="/destinations"
              onClick={() => setIsMenuOpen(false)}
              className="btn-primary w-full justify-center flex items-center space-x-2"
            >
              <Compass className="h-4 w-4" />
              <span>Start Exploring</span>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default Header;
