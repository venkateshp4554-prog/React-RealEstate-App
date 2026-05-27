import React from 'react';
import { X, RotateCcw, SlidersHorizontal } from 'lucide-react';

export default function FilterSidebar({
  filters,
  setFilters,
  onReset,
  isOpen,
  onClose
}) {
  const handleTypeChange = (typeVal) => {
    const isChecked = filters.types.includes(typeVal);
    const updatedTypes = isChecked
      ? filters.types.filter((t) => t !== typeVal)
      : [...filters.types, typeVal];
    setFilters({ ...filters, types: updatedTypes });
  };

  const handleBedroomsChange = (beds) => {
    setFilters({ ...filters, bedrooms: beds });
  };

  const handleBathroomsChange = (baths) => {
    setFilters({ ...filters, bathrooms: baths });
  };

  return (
    <aside
      className={`fixed inset-y-0 left-0 z-40 w-80 transform bg-white p-6 shadow-2xl transition-transform duration-300 dark:bg-slate-900 md:sticky md:top-24 md:z-10 md:h-[calc(100vh-120px)] md:w-full md:translate-x-0 md:rounded-2xl md:border md:border-slate-200/50 md:p-6 md:shadow-sm dark:md:border-slate-800/50 overflow-y-auto ${
        isOpen ? 'translate-x-0' : '-translate-x-full'
      }`}
    >
      {/* Mobile Header */}
      <div className="flex items-center justify-between border-b border-slate-100 pb-4 dark:border-slate-800 md:hidden">
        <div className="flex items-center space-x-2 font-bold text-slate-800 dark:text-white">
          <SlidersHorizontal className="h-5 w-5 text-amber-600 dark:text-amber-500" />
          <span>Filters</span>
        </div>
        <button onClick={onClose} className="rounded-lg p-2 hover:bg-slate-100 dark:hover:bg-slate-850">
          <X className="h-5 w-5 text-slate-500 dark:text-slate-400" />
        </button>
      </div>

      {/* Filter Body */}
      <div className="space-y-6 mt-4 md:mt-0">
        {/* Search Input */}
        <div>
          <label htmlFor="filter-search" className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
            Keyword Search
          </label>
          <input
            type="text"
            id="filter-search"
            value={filters.query}
            onChange={(e) => setFilters({ ...filters, query: e.target.value })}
            placeholder="Search details, agents..."
            className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-2.5 text-sm focus:border-amber-500 focus:bg-white focus:outline-none dark:border-slate-850 dark:bg-slate-950/40 dark:text-white dark:focus:border-amber-500"
          />
        </div>

        {/* Purpose */}
        <div>
          <span className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
            Property Status
          </span>
          <div className="grid grid-cols-3 gap-2">
            {['all', 'sale', 'rent'].map((status) => (
              <button
                key={status}
                type="button"
                onClick={() => setFilters({ ...filters, purpose: status })}
                className={`rounded-lg py-2 text-xs font-bold border transition-all duration-300 capitalize ${
                  filters.purpose === status
                    ? 'border-amber-600 bg-amber-50 text-amber-700 dark:border-amber-500 dark:bg-amber-950/20 dark:text-amber-400'
                    : 'border-slate-250 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-950/20 dark:text-slate-300 dark:hover:bg-slate-850'
                }`}
              >
                {status}
              </button>
            ))}
          </div>
        </div>

        {/* Property Type */}
        <div>
          <span className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
            Property Type
          </span>
          <div className="space-y-2.5">
            {['apartment', 'villa', 'commercial', 'land'].map((type) => (
              <label key={type} className="flex items-center space-x-3 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={filters.types.includes(type)}
                  onChange={() => handleTypeChange(type)}
                  className="h-4.5 w-4.5 rounded border-slate-300 text-amber-600 focus:ring-amber-500 dark:border-slate-800 dark:bg-slate-950 dark:focus:ring-offset-slate-900"
                />
                <span className="text-sm text-slate-650 capitalize group-hover:text-slate-900 dark:text-slate-400 dark:group-hover:text-white transition-colors duration-200">
                  {type}
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* Price Range */}
        <div>
          <span className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
            Price Range ($)
          </span>
          <div className="flex items-center space-x-3">
            <input
              type="number"
              aria-label="Minimum Price"
              placeholder="Min"
              value={filters.minPrice}
              onChange={(e) => setFilters({ ...filters, minPrice: e.target.value })}
              className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3 py-2 text-sm focus:border-amber-500 focus:bg-white focus:outline-none dark:border-slate-850 dark:bg-slate-950/40 dark:text-white dark:focus:border-amber-500"
            />
            <span className="text-slate-400">-</span>
            <input
              type="number"
              aria-label="Maximum Price"
              placeholder="Max"
              value={filters.maxPrice}
              onChange={(e) => setFilters({ ...filters, maxPrice: e.target.value })}
              className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3 py-2 text-sm focus:border-amber-500 focus:bg-white focus:outline-none dark:border-slate-850 dark:bg-slate-950/40 dark:text-white dark:focus:border-amber-500"
            />
          </div>
        </div>

        {/* Bedrooms */}
        <div>
          <span className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
            Bedrooms
          </span>
          <div className="flex gap-1.5">
            {['any', '1', '2', '3', '4+'].map((beds) => (
              <button
                key={beds}
                type="button"
                onClick={() => handleBedroomsChange(beds)}
                className={`flex-1 rounded-lg py-2 text-xs font-bold border transition-all duration-300 ${
                  filters.bedrooms === beds
                    ? 'border-amber-600 bg-amber-50 text-amber-700 dark:border-amber-500 dark:bg-amber-950/20 dark:text-amber-400'
                    : 'border-slate-250 bg-white text-slate-650 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-950/20 dark:text-slate-355 dark:hover:bg-slate-850'
                }`}
              >
                {beds}
              </button>
            ))}
          </div>
        </div>

        {/* Bathrooms */}
        <div>
          <span className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
            Bathrooms
          </span>
          <div className="flex gap-1.5">
            {['any', '1', '2', '3', '4+'].map((baths) => (
              <button
                key={baths}
                type="button"
                onClick={() => handleBathroomsChange(baths)}
                className={`flex-1 rounded-lg py-2 text-xs font-bold border transition-all duration-300 ${
                  filters.bathrooms === baths
                    ? 'border-amber-600 bg-amber-50 text-amber-700 dark:border-amber-500 dark:bg-amber-950/20 dark:text-amber-400'
                    : 'border-slate-250 bg-white text-slate-655 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-950/20 dark:text-slate-355 dark:hover:bg-slate-850'
                }`}
              >
                {baths}
              </button>
            ))}
          </div>
        </div>

        {/* Sort */}
        <div>
          <label htmlFor="filter-sort" className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
            Sort By
          </label>
          <select
            id="filter-sort"
            value={filters.sortBy}
            onChange={(e) => setFilters({ ...filters, sortBy: e.target.value })}
            className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-2.5 text-sm focus:border-amber-500 focus:bg-white focus:outline-none dark:border-slate-850 dark:bg-slate-950/40 dark:text-white dark:focus:border-amber-500 appearance-none"
          >
            <option value="featured">Featured First</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>
        </div>

        {/* Reset Button */}
        <button
          onClick={onReset}
          type="button"
          className="flex w-full items-center justify-center space-x-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-750 py-3 text-xs font-bold text-slate-700 dark:text-slate-200 transition-all duration-300 active:scale-95"
        >
          <RotateCcw className="h-4 w-4" />
          <span>Reset Filters</span>
        </button>
      </div>
    </aside>
  );
}
