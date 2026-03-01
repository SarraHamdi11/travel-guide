# TravelGuide - Travel Destination Discovery Platform

A beautiful, professional travel guide website where users can browse destinations worldwide, filter by region and climate, view detailed information, and save favorites. Built with React, Tailwind CSS, and Zustand.

![TravelGuide Screenshot](https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=1200)

## Features

- **Home Page**: Hero section with featured destinations
- **Browse Destinations**: Grid layout with 26+ destinations
- **Filter System**: Filter by region (Asia, Europe, Americas, Africa, Oceania) and climate (Tropical, Desert, Temperate, Mountain, Mediterranean)
- **Search**: Real-time search by destination name or country
- **Destination Details**: Full information including attractions, tips, gallery
- **Favorites**: Save destinations with localStorage persistence
- **Responsive Design**: Mobile-first, works on all devices
- **Smooth Animations**: Hover effects and transitions

## Tech Stack

- React 18
- React Router v6
- Tailwind CSS
- Zustand (state management)
- Lucide React (icons)

## Getting Started

### Prerequisites

- Node.js 16+ 
- npm or yarn

### Installation

1. **Clone the repository** (or download the files)
```bash
git clone <your-repo-url>
cd travel-guide
```

2. **Install dependencies**
```bash
npm install
```

3. **Run the development server**
```bash
npm start
```

4. **Open your browser**
Navigate to `http://localhost:3000`

## Building for Production

```bash
npm run build
```

This creates an optimized production build in the `build/` folder.

## Deployment to Vercel (FREE)

### Option 1: Deploy from GitHub (Recommended)

1. **Push to GitHub**
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/travel-guide.git
git push -u origin main
```

2. **Connect to Vercel**
- Go to [vercel.com](https://vercel.com)
- Sign up/login with GitHub
- Click "New Project"
- Import your GitHub repository
- Click "Deploy"

3. **Done!** Vercel will automatically:
- Build your React app
- Deploy to a global CDN
- Give you a free `.vercel.app` domain
- Auto-deploy on every git push

### Option 2: Deploy with Vercel CLI

1. **Install Vercel CLI**
```bash
npm i -g vercel
```

2. **Login to Vercel**
```bash
vercel login
```

3. **Deploy**
```bash
vercel
```

Follow the prompts and your site will be deployed!

## Project Structure

```
src/
├── components/
│   ├── Header.jsx         # Navigation header with mobile menu
│   ├── Footer.jsx         # Footer with links
│   ├── DestinationCard.jsx # Destination card component
│   ├── FilterBar.jsx      # Filter and search component
│   └── RatingStars.jsx    # Star rating component
├── pages/
│   ├── Home.jsx           # Home page with hero
│   ├── Destinations.jsx   # Browse all destinations
│   ├── DestinationDetail.jsx # Single destination view
│   └── Favorites.jsx      # Saved favorites page
├── store/
│   └── favoritesStore.js  # Zustand store with localStorage
├── data/
│   └── destinations.js    # 26 destinations data
├── App.jsx               # Main app with routing
└── index.css             # Tailwind imports and custom styles
```

## Features Breakdown

### 26 Destinations Across 5 Regions
- **Asia**: Bali, Tokyo, Bangkok, Kyoto, Angkor Wat, Maldives, Dubai
- **Europe**: Paris, Barcelona, Amsterdam, Swiss Alps, Santorini, Venice, Iceland
- **Americas**: New York, Los Angeles, Machu Picchu, Costa Rica, Cancun
- **Africa**: Marrakech, Safari (Kenya), Cape Town, Egypt
- **Oceania**: Sydney, New Zealand, Fiji

### Each Destination Includes
- High-quality Unsplash images
- Region and climate info
- Temperature and price per day
- Best time to visit
- Top attractions (5-6 items)
- What to pack list
- Local tips
- Photo gallery (5 images)

## Customization

### Changing Colors
Edit `tailwind.config.js`:
```javascript
colors: {
  primary: '#0891b2',    // Teal/Turquoise
  secondary: '#ff6b6b',  // Coral
  accent: '#f59e0b',     // Gold
  success: '#10b981',    // Green
}
```

### Adding New Destinations
Add to `src/data/destinations.js` following the existing format.

## Performance

- Lazy loading images
- Optimized build
- Fast page transitions
- Local storage for instant favorite persistence

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT License - feel free to use for your portfolio!

## Portfolio Description

Use this for your resume/LinkedIn:

> "Built TravelGuide - A beautiful travel destination discovery platform. Users can browse 26+ destinations worldwide, filter by region and climate, view detailed information with images, and save favorites. Built with React, Tailwind CSS, Zustand for state management, and deployed on Vercel. Fully responsive design optimized for mobile, tablet, and desktop."

## Live Demo

[https://travelguide.vercel.app](https://travelguide.vercel.app) (example)

---

**Built with ❤️ for travelers worldwide**
