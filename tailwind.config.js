/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html"
  ],
  theme: {
    extend: {
      colors: {
        // Primary Brand Colors
        'primary-dark': '#0f766e',
        'primary': '#0f766e',
        'primary-light': '#0891b2',
        
        // Accent Colors
        'gold': '#d97706',
        'gold-hover': '#b45309',
        'coral': '#ff6b6b',
        'coral-hover': '#ff5252',
        
        // Semantic Colors
        'success': '#10b981',
        'warning': '#f59e0b',
        'error': '#ef4444',
        'info': '#0284c7',
        
        // Neutral Palette
        'soft-white': '#f8fafc',
        'light-gray': '#e2e8f0',
        'medium-gray': '#94a3b8',
        'dark-gray': '#334155',
        'charcoal': '#0f172a',
        // Legacy aliases for backward compatibility
        'secondary': '#ff6b6b',
        'accent': '#f59e0b',
      },
      fontFamily: {
        'sans': ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
        'mono': ['Fira Code', 'monospace'],
      },
      fontSize: {
        'display': ['56px', { lineHeight: '1.2', letterSpacing: '-2px' }],
        'h1': ['40px', { lineHeight: '1.2', letterSpacing: '-1px' }],
        'h2': ['32px', { lineHeight: '1.3', letterSpacing: '-0.5px' }],
        'h3': ['24px', { lineHeight: '1.3', letterSpacing: '0px' }],
        'h4': ['20px', { lineHeight: '1.4', letterSpacing: '0px' }],
        'body': ['16px', { lineHeight: '1.6', letterSpacing: '0.3px' }],
        'small': ['14px', { lineHeight: '1.5', letterSpacing: '0px' }],
        'label': ['12px', { lineHeight: '1.4', letterSpacing: '0.5px' }],
        'caption': ['12px', { lineHeight: '1.4', letterSpacing: '0px' }],
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
        'xl': '32px',
        '2xl': '48px',
        '3xl': '64px',
        '4xl': '96px',
      },
      borderRadius: {
        'xs': '4px',
        'sm': '8px',
        'md': '12px',
        'lg': '16px',
        'xl': '20px',
        'full': '9999px',
      },
      boxShadow: {
        'elevation-1': '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
        'elevation-2': '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
        'elevation-3': '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
        'elevation-4': '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
        'elevation-5': '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
        'elevation-dark': '0 10px 15px -3px rgba(0, 0, 0, 0.3)',
        'card-hover': '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
        'button-hover': '0 4px 6px -1px rgba(15, 118, 110, 0.3)',
        'gold-glow': '0 8px 16px rgba(217, 119, 6, 0.3)',
      },
      transitionTimingFunction: {
        'ease-out': 'cubic-bezier(0.0, 0, 0.2, 1)',
        'ease-in': 'cubic-bezier(0.4, 0, 1, 1)',
        'ease-in-out': 'cubic-bezier(0.4, 0, 0.2, 1)',
        'bounce': 'cubic-bezier(0.34, 1.56, 0.64, 1)',
      },
      transitionDuration: {
        'xs': '150ms',
        'sm': '200ms',
        'md': '300ms',
        'lg': '500ms',
        'xl': '700ms',
      },
      zIndex: {
        'dropdown': '100',
        'sticky': '99',
        'overlay': '50',
        'modal': '1000',
        'tooltip': '1100',
      },
      animation: {
        'fade-in': 'fadeIn 600ms ease-out',
        'slide-up': 'slideUp 600ms ease-out',
        'bounce-heart': 'bounceHeart 300ms cubic-bezier(0.34, 1.56, 0.64, 1)',
        'pulse-slow': 'pulseSlow 2s ease-in-out infinite',
        'shimmer': 'shimmer 2s infinite',
        'slide-in-right': 'slideInRight 300ms ease-out',
        'slide-in-bottom': 'slideInBottom 300ms ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(40px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        bounceHeart: {
          '0%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.2)' },
          '100%': { transform: 'scale(1)' },
        },
        pulseSlow: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.5' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        slideInRight: {
          '0%': { transform: 'translateX(100%)' },
          '100%': { transform: 'translateX(0)' },
        },
        slideInBottom: {
          '0%': { transform: 'translateY(100%)' },
          '100%': { transform: 'translateY(0)' },
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-hero': 'linear-gradient(135deg, rgba(15,118,110,0.8) 0%, rgba(217,119,6,0.6) 100%)',
        'gradient-card': 'linear-gradient(135deg, rgba(15,118,110,0.05) 0%, rgba(217,119,6,0.05) 100%)',
        'gradient-primary': 'linear-gradient(135deg, #0f766e 0%, #d97706 100%)',
      },
    },
  },
  plugins: [],
}
