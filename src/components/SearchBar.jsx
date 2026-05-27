import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, MapPin, Home, DollarSign } from 'lucide-react';

export default function SearchBar({ onSearch, initialValues = {} }) {
  const navigate = useNavigate();
  const [purpose, setPurpose] = useState(initialValues.purpose || 'sale');
  const [query, setQuery] = useState(initialValues.query || '');
  const [type, setType] = useState(initialValues.type || '');
  const [priceRange, setPriceRange] = useState(initialValues.priceRange || '');

  const handleSearchSubmit = (e) => {
    e.preventDefault();

    const searchParams = {
      purpose,
      query,
      type,
      priceRange
    };

    if (onSearch) {
      onSearch(searchParams);
    } else {
      // If we are on the Home page, redirect to the Properties page with query parameters
      const params = new URLSearchParams();
      if (purpose) params.append('purpose', purpose);
      if (query) params.append('query', query);
      if (type) params.append('type', type);
      if (priceRange) params.append('priceRange', priceRange);
      
      navigate(`/properties?${params.toString()}`);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto rounded-3xl bg-white shadow-xl dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/50 overflow-hidden transition-all duration-300">
      {/* Tabs */}
      <div className="flex border-b border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50">
        <button
          type="button"
          onClick={() => setPurpose('sale')}
          className={`px-8 py-4 text-sm font-bold tracking-wider uppercase transition-all duration-350 ${
            purpose === 'sale'
              ? 'bg-white dark:bg-slate-900 text-amber-600 dark:text-amber-500 border-t-2 border-amber-600 dark:border-amber-500'
              : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
          }`}
        >
          Buy Property
        </button>
        <button
          type="button"
          onClick={() => setPurpose('rent')}
          className={`px-8 py-4 text-sm font-bold tracking-wider uppercase transition-all duration-350 ${
            purpose === 'rent'
              ? 'bg-white dark:bg-slate-900 text-amber-600 dark:text-amber-500 border-t-2 border-amber-600 dark:border-amber-500'
              : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
          }`}
        >
          Rent Property
        </button>
      </div>

      {/* Form */}
      <form onSubmit={handleSearchSubmit} className="p-6 grid grid-cols-1 md:grid-cols-4 gap-6 items-center">
        {/* Keyword Search */}
        <div className="relative">
          <label htmlFor="search-location" className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-1.5">
            Location
          </label>
          <div className="relative flex items-center">
            <MapPin className="absolute left-3 h-5 w-5 text-amber-600 dark:text-amber-500" />
            <input
              type="text"
              id="search-location"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="City, neighborhood..."
              className="w-full rounded-xl border border-slate-200 bg-slate-55/30 py-3 pl-10 pr-4 text-sm text-slate-850 placeholder-slate-400 focus:border-amber-500 focus:bg-white focus:outline-none dark:border-slate-800 dark:bg-slate-950/20 dark:text-slate-200 dark:focus:border-amber-500"
            />
          </div>
        </div>

        {/* Property Type Dropdown */}
        <div>
          <label htmlFor="search-type" className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-1.5">
            Property Type
          </label>
          <div className="relative flex items-center">
            <Home className="absolute left-3 h-5 w-5 text-amber-600 dark:text-amber-500 pointer-events-none" />
            <select
              id="search-type"
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-55/30 py-3 pl-10 pr-4 text-sm text-slate-800 focus:border-amber-500 focus:bg-white focus:outline-none dark:border-slate-800 dark:bg-slate-950/20 dark:text-slate-200 dark:focus:border-amber-500 appearance-none"
            >
              <option value="">All Types</option>
              <option value="apartment">Apartment</option>
              <option value="villa">Villa</option>
              <option value="commercial">Commercial</option>
              <option value="land">Land Plot</option>
            </select>
          </div>
        </div>

        {/* Price Range Dropdown */}
        <div>
          <label htmlFor="search-price" className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-1.5">
            Budget
          </label>
          <div className="relative flex items-center">
            <DollarSign className="absolute left-3 h-5 w-5 text-amber-600 dark:text-amber-500 pointer-events-none" />
            <select
              id="search-price"
              value={priceRange}
              onChange={(e) => setPriceRange(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-55/30 py-3 pl-10 pr-4 text-sm text-slate-800 focus:border-amber-500 focus:bg-white focus:outline-none dark:border-slate-800 dark:bg-slate-950/20 dark:text-slate-200 dark:focus:border-amber-500 appearance-none"
            >
              <option value="">Any Budget</option>
              {purpose === 'sale' ? (
                <>
                  <option value="0-1000000">Under $1M</option>
                  <option value="1000000-3000000">$1M - $3M</option>
                  <option value="3000000-5000000">$3M - $5M</option>
                  <option value="5000000-99999999">$5M+</option>
                </>
              ) : (
                <>
                  <option value="0-3000">Under $3k/mo</option>
                  <option value="3000-6000">$3k - $6k/mo</option>
                  <option value="6000-10000">$6k - $10k/mo</option>
                  <option value="10000-99999999">$10k+/mo</option>
                </>
              )}
            </select>
          </div>
        </div>

        {/* Submit Search Button */}
        <div className="pt-5 md:pt-4">
          <button
            type="submit"
            className="flex w-full items-center justify-center space-x-2 rounded-xl bg-amber-600 py-3 text-sm font-bold text-white shadow-md hover:bg-amber-500 hover:shadow-lg transition-all duration-300 active:scale-95"
          >
            <Search className="h-4 w-4" />
            <span>Search</span>
          </button>
        </div>
      </form>
    </div>
  );
}
