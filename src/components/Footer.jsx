import React from 'react';
import { Link } from 'react-router-dom';
import { Globe, Heart, Github, Twitter, Instagram, Mail, MapPin, Phone } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    product: [
      { label: 'Destinations', href: '/destinations' },
      { label: 'Favourites', href: '/favourites' },
      { label: 'How It Works', href: '#' },
      { label: 'Pricing', href: '#' },
    ],
    company: [
      { label: 'About Us', href: '#' },
      { label: 'Careers', href: '#' },
      { label: 'Press', href: '#' },
      { label: 'Contact', href: '#' },
    ],
    legal: [
      { label: 'Privacy Policy', href: '#' },
      { label: 'Terms of Service', href: '#' },
      { label: 'Cookie Policy', href: '#' },
    ],
    regions: [
      { label: 'Asia', href: '/destinations' },
      { label: 'Europe', href: '/destinations' },
      { label: 'Americas', href: '/destinations' },
      { label: 'Africa', href: '/destinations' },
      { label: 'Oceania', href: '/destinations' },
    ],
  };

  return (
    <footer className="bg-charcoal text-white">
      {/* Main Footer */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center space-x-2 mb-6 group">
              <div className="relative">
                <Globe className="h-8 w-8 text-primary transition-transform duration-sm group-hover:rotate-12" />
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-gold rounded-full border-2 border-charcoal" />
              </div>
              <span className="text-2xl font-bold text-gradient">TravelGuide</span>
            </Link>
            <p className="text-medium-gray text-sm leading-relaxed mb-6 max-w-xs">
              Discover amazing destinations worldwide. Your ultimate travel companion for exploring the world's most beautiful places.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-3 mb-6">
              <a href="mailto:hello@travelguide.com" className="flex items-center space-x-2 text-medium-gray hover:text-gold transition-colors duration-sm text-sm">
                <Mail className="h-4 w-4" />
                <span>hello@travelguide.com</span>
              </a>
              <div className="flex items-center space-x-2 text-medium-gray text-sm">
                <MapPin className="h-4 w-4" />
                <span>San Francisco, CA</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex space-x-3">
              {[
                { icon: Twitter, label: 'Twitter' },
                { icon: Instagram, label: 'Instagram' },
                { icon: Github, label: 'GitHub' },
              ].map(({ icon: Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center text-medium-gray hover:text-white hover:bg-primary transition-all duration-sm"
                  aria-label={label}
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Product Links */}
          <div>
            <h3 className="text-label font-semibold text-white uppercase tracking-wider mb-4">Product</h3>
            <ul className="space-y-3">
              {footerLinks.product.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    className="text-medium-gray hover:text-gold transition-colors duration-sm text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="text-label font-semibold text-white uppercase tracking-wider mb-4">Company</h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-medium-gray hover:text-gold transition-colors duration-sm text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Regions */}
          <div>
            <h3 className="text-label font-semibold text-white uppercase tracking-wider mb-4">Regions</h3>
            <ul className="space-y-3">
              {footerLinks.regions.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    className="text-medium-gray hover:text-gold transition-colors duration-sm text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-label font-semibold text-white uppercase tracking-wider mb-4">Legal</h3>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-medium-gray hover:text-gold transition-colors duration-sm text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-medium-gray text-sm flex items-center">
              © {currentYear} TravelGuide. Built with 
              <Heart className="h-4 w-4 mx-1 text-coral inline animate-pulse" /> 
              for travellers worldwide.
            </p>
            <div className="flex items-center space-x-6 text-sm">
              <span className="text-medium-gray">English (UK)</span>
              <a href="#" className="text-medium-gray hover:text-white transition-colors duration-sm">Help</a>
              <a href="#" className="text-medium-gray hover:text-white transition-colors duration-sm">Status</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
