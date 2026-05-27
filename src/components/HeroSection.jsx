import React from 'react';
import SearchBar from './SearchBar';

export default function HeroSection() {
  return (
    <div className="relative flex min-h-[85vh] items-center justify-center bg-slate-900 py-20 px-4 sm:px-6 lg:px-8">
      {/* Background Image Overlay */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1920&q=80"
          alt="Luxury House Banner"
          className="h-full w-full object-cover object-center opacity-40 brightness-75 scale-105 transition-transform duration-10000"
        />
        {/* Radial & linear dark gradients */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/50 to-slate-950/70"></div>
      </div>

      {/* Hero Content */}
      <div className="relative z-10 w-full max-w-5xl text-center space-y-8 animate-fade-in-up">
        {/* Upper Tag */}
        <div className="inline-flex items-center space-x-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-amber-500 backdrop-blur-xs">
          <span>Sotheby's Quality Real Estate</span>
        </div>

        {/* Headlines */}
        <div className="space-y-4">
          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl md:text-6xl lg:leading-tight">
            Discover Your Signature <br />
            <span className="bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 bg-clip-text text-transparent">
              Luxury Residence
            </span>
          </h1>
          <p className="mx-auto max-w-2xl text-base text-slate-350 sm:text-lg">
            We list only the most premium, hand-picked properties in the world's most desirable locations. Your journey to elegant living begins here.
          </p>
        </div>

        {/* Integrated Search Bar */}
        <div className="mt-8 pt-4">
          <SearchBar />
        </div>
      </div>
    </div>
  );
}
