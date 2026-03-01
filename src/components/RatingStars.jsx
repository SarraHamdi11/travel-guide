import React from 'react';
import { Star } from 'lucide-react';

const RatingStars = ({ rating, showValue = true, size = 'sm' }) => {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.5;
  const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
  
  const sizeClasses = {
    sm: 'h-4 w-4',
    md: 'h-5 w-5',
    lg: 'h-6 w-6',
  };
  
  const starClass = sizeClasses[size] || sizeClasses.sm;

  return (
    <div className="flex items-center space-x-0.5">
      {[...Array(fullStars)].map((_, i) => (
        <Star 
          key={`full-${i}`} 
          className={`${starClass} fill-gold text-gold`} 
        />
      ))}
      {hasHalfStar && (
        <div className="relative">
          <Star className={`${starClass} text-light-gray`} />
          <div className="absolute inset-0 overflow-hidden w-1/2">
            <Star className={`${starClass} fill-gold text-gold`} />
          </div>
        </div>
      )}
      {[...Array(emptyStars)].map((_, i) => (
        <Star 
          key={`empty-${i}`} 
          className={`${starClass} text-light-gray`} 
        />
      ))}
      {showValue && (
        <span className="ml-1.5 text-small font-medium text-dark-gray">
          {rating.toFixed(1)}
        </span>
      )}
    </div>
  );
};

export default RatingStars;
