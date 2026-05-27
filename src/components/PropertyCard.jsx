import React from 'react';
import { Link } from 'react-router-dom';
import { BedDouble, Bath, Square, MapPin, Star } from 'lucide-react';

export default function PropertyCard({ property }) {
  const { id, title, type, purpose, price, location, bedrooms, bathrooms, area, image, rating } = property;

  // Format currency
  const formatPrice = (num) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0
    }).format(num);
  };

  return (
    <div className="group overflow-hidden rounded-2xl border border-slate-200/60 bg-white shadow-md transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl dark:border-slate-800/60 dark:bg-slate-900/60">
      {/* Image & Badges */}
      <div className="relative overflow-hidden aspect-[4/3] bg-slate-100 dark:bg-slate-800">
        <img
          src={image}
          alt={title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />
        {/* Purpose Badge (For Sale / Rent) */}
        <span className={`absolute top-4 left-4 rounded-full px-3 py-1.5 text-xs font-semibold tracking-wider uppercase shadow-md ${
          purpose === 'sale'
            ? 'bg-amber-600 text-white'
            : 'bg-indigo-600 text-white'
        }`}>
          For {purpose === 'sale' ? 'Sale' : 'Rent'}
        </span>

        {/* Rating Badge */}
        <div className="absolute top-4 right-4 flex items-center space-x-1 rounded-full bg-white/90 px-2.5 py-1 text-xs font-bold text-slate-850 backdrop-blur-sm shadow-md dark:bg-slate-900/90 dark:text-slate-200">
          <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
          <span>{rating.toFixed(1)}</span>
        </div>

        {/* Type Badge */}
        <span className="absolute bottom-4 left-4 rounded-md bg-slate-900/80 px-2.5 py-1 text-[10px] font-bold tracking-widest uppercase text-white backdrop-blur-xs">
          {type}
        </span>
      </div>

      {/* Content */}
      <div className="p-6">
        {/* Price */}
        <div className="text-xl font-extrabold text-slate-900 dark:text-white">
          {formatPrice(price)}
          {purpose === 'rent' && <span className="text-xs font-normal text-slate-500 dark:text-slate-400">/mo</span>}
        </div>

        {/* Title */}
        <h3 className="mt-2 text-base font-bold text-slate-800 line-clamp-1 group-hover:text-amber-600 transition-colors duration-200 dark:text-slate-150 dark:group-hover:text-amber-500">
          {title}
        </h3>

        {/* Location */}
        <div className="mt-2 flex items-center text-xs text-slate-500 dark:text-slate-400">
          <MapPin className="mr-1.5 h-3.5 w-3.5 text-amber-600 dark:text-amber-500 flex-shrink-0" />
          <span className="truncate">{location}</span>
        </div>

        {/* Specs Grid */}
        <div className="mt-5 grid grid-cols-3 gap-2 border-t border-slate-100 pt-4 text-xs font-medium text-slate-600 dark:border-slate-850 dark:text-slate-400">
          <div className="flex items-center space-x-1.5">
            <BedDouble className="h-4 w-4 text-amber-600 dark:text-amber-500 flex-shrink-0" />
            <span>{bedrooms > 0 ? `${bedrooms} Beds` : 'N/A'}</span>
          </div>
          <div className="flex items-center space-x-1.5">
            <Bath className="h-4 w-4 text-amber-600 dark:text-amber-500 flex-shrink-0" />
            <span>{bathrooms > 0 ? `${bathrooms} Baths` : 'N/A'}</span>
          </div>
          <div className="flex items-center space-x-1.5">
            <Square className="h-3.5 w-3.5 text-amber-600 dark:text-amber-500 flex-shrink-0" />
            <span>{area.toLocaleString()} sqft</span>
          </div>
        </div>

        {/* Action Button */}
        <div className="mt-5 pt-1">
          <Link
            to={`/properties/${id}`}
            className="flex w-full items-center justify-center rounded-xl bg-slate-100 py-3 text-xs font-bold text-slate-800 transition-all duration-300 hover:bg-amber-600 hover:text-white dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-amber-600 dark:hover:text-white"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
}
