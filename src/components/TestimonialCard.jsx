import React from 'react';
import { Star, Quote } from 'lucide-react';

export default function TestimonialCard({ testimonial }) {
  const { name, role, review, rating, image, location } = testimonial;

  return (
    <div className="relative overflow-hidden rounded-2xl border border-slate-200/50 bg-white p-8 shadow-md transition-all duration-300 hover:shadow-lg dark:border-slate-800/50 dark:bg-slate-900/50">
      {/* Decorative Quote Icon */}
      <Quote className="absolute right-6 top-6 h-12 w-12 text-slate-100 dark:text-slate-800/40 pointer-events-none" />

      {/* Stars */}
      <div className="flex space-x-1">
        {Array.from({ length: 5 }).map((_, index) => (
          <Star
            key={index}
            className={`h-4.5 w-4.5 ${
              index < rating
                ? 'fill-amber-500 text-amber-500'
                : 'text-slate-200 dark:text-slate-850'
            }`}
          />
        ))}
      </div>

      {/* Review Text */}
      <p className="mt-6 text-sm italic leading-relaxed text-slate-600 dark:text-slate-350">
        "{review}"
      </p>

      {/* Reviewer Details */}
      <div className="mt-8 flex items-center space-x-4 border-t border-slate-100 pt-6 dark:border-slate-850">
        <img
          src={image}
          alt={name}
          className="h-12 w-12 rounded-full object-cover ring-2 ring-amber-500/20"
        />
        <div>
          <h4 className="text-sm font-bold text-slate-900 dark:text-white">{name}</h4>
          <p className="text-[11px] font-semibold text-amber-600 dark:text-amber-500 tracking-wider uppercase mt-0.5">{role}</p>
          <p className="text-[10px] text-slate-400 dark:text-slate-500">{location}</p>
        </div>
      </div>
    </div>
  );
}
