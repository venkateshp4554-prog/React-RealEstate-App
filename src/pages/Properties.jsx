import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, MapPin, Grid, AlertCircle } from 'lucide-react';
import { propertiesData } from '../data/properties';
import PropertyCard from '../components/PropertyCard';
import FilterSidebar from '../components/FilterSidebar';
import LoadingSkeleton from '../components/LoadingSkeleton';

export default function Properties() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [isLoading, setIsLoading] = useState(false);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // Initialize filter state from URL parameters
  const [filters, setFilters] = useState({
    query: searchParams.get('query') || '',
    purpose: searchParams.get('purpose') || 'all',
    types: searchParams.get('type') ? [searchParams.get('type')] : [],
    minPrice: '',
    maxPrice: '',
    bedrooms: 'any',
    bathrooms: 'any',
    sortBy: 'featured'
  });

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  // React to URL changes (e.g. if search was submitted from Hero section on Home page)
  useEffect(() => {
    const urlQuery = searchParams.get('query') || '';
    const urlPurpose = searchParams.get('purpose') || 'all';
    const urlType = searchParams.get('type') || '';
    const urlPriceRange = searchParams.get('priceRange') || '';

    let minP = '';
    let maxP = '';
    if (urlPriceRange) {
      const parts = urlPriceRange.split('-');
      if (parts.length === 2) {
        minP = parts[0];
        maxP = parts[1];
      }
    }

    setFilters(prev => ({
      ...prev,
      query: urlQuery,
      purpose: urlPurpose,
      types: urlType ? [urlType] : prev.types,
      minPrice: minP || prev.minPrice,
      maxPrice: maxP || prev.maxPrice
    }));
    setCurrentPage(1);
  }, [searchParams]);

  // Trigger simulated skeleton loading when filters change (simulates API request)
  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 600000 / 1000); // 600ms load
    return () => clearTimeout(timer);
  }, [filters]);

  const handleResetFilters = () => {
    setFilters({
      query: '',
      purpose: 'all',
      types: [],
      minPrice: '',
      maxPrice: '',
      bedrooms: 'any',
      bathrooms: 'any',
      sortBy: 'featured'
    });
    setSearchParams({});
    setCurrentPage(1);
  };

  // Filter listings
  const filteredProperties = propertiesData.filter((property) => {
    // Keyword search (matches title, location, description, or agent name)
    if (filters.query) {
      const q = filters.query.toLowerCase();
      const matchesText =
        property.title.toLowerCase().includes(q) ||
        property.location.toLowerCase().includes(q) ||
        property.description.toLowerCase().includes(q) ||
        property.agent.name.toLowerCase().includes(q);
      if (!matchesText) return false;
    }

    // Purpose (Buy/Rent)
    if (filters.purpose !== 'all' && property.purpose !== filters.purpose) {
      return false;
    }

    // Type checkbox array
    if (filters.types.length > 0 && !filters.types.includes(property.type)) {
      return false;
    }

    // Price Bounds
    if (filters.minPrice && property.price < Number(filters.minPrice)) {
      return false;
    }
    if (filters.maxPrice && property.price > Number(filters.maxPrice)) {
      return false;
    }

    // Bedrooms
    if (filters.bedrooms !== 'any') {
      const bedsReq = parseInt(filters.bedrooms);
      if (filters.bedrooms === '4+') {
        if (property.bedrooms < 4) return false;
      } else {
        if (property.bedrooms !== bedsReq) return false;
      }
    }

    // Bathrooms
    if (filters.bathrooms !== 'any') {
      const bathsReq = parseInt(filters.bathrooms);
      if (filters.bathrooms === '4+') {
        if (property.bathrooms < 4) return false;
      } else {
        if (property.bathrooms !== bathsReq) return false;
      }
    }

    return true;
  });

  // Sort listings
  const sortedProperties = [...filteredProperties].sort((a, b) => {
    if (filters.sortBy === 'price-asc') {
      return a.price - b.price;
    }
    if (filters.sortBy === 'price-desc') {
      return b.price - a.price;
    }
    if (filters.sortBy === 'rating') {
      return b.rating - a.rating;
    }
    // Default: Featured
    if (a.featured && !b.featured) return -1;
    if (!a.featured && b.featured) return 1;
    return b.rating - a.rating;
  });

  // Pagination details
  const totalItems = sortedProperties.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const paginatedProperties = sortedProperties.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handlePageChange = (pageNum) => {
    setCurrentPage(pageNum);
    window.scrollTo({ top: 200, behavior: 'smooth' });
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 animate-fade-in">
      {/* Title Header */}
      <div className="mb-10 text-center md:text-left">
        <span className="text-xs font-bold uppercase tracking-widest text-amber-600 dark:text-amber-500">
          Our Collection
        </span>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
          Browse Premium Listings
        </h1>
        <p className="mt-2 text-sm text-slate-550 dark:text-slate-400">
          Find luxury properties available for sale or lease across top global real estate hubs.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
        {/* Left Side: Filter Sidebar (Desktop) */}
        <div className="hidden md:block md:col-span-1">
          <FilterSidebar
            filters={filters}
            setFilters={setFilters}
            onReset={handleResetFilters}
            isOpen={false}
            onClose={() => {}}
          />
        </div>

        {/* Right Side: Properties List Grid */}
        <div className="md:col-span-3 space-y-8">
          {/* Top Controls Bar */}
          <div className="flex items-center justify-between rounded-xl border border-slate-200/50 bg-white p-4 shadow-xs dark:border-slate-800/50 dark:bg-slate-900/60">
            <div className="text-sm font-semibold text-slate-700 dark:text-slate-350">
              Showing <span className="text-amber-600 dark:text-amber-500">{totalItems}</span> matching properties
            </div>

            {/* Mobile Filter Toggle Button */}
            <button
              onClick={() => setMobileFilterOpen(true)}
              className="flex items-center space-x-1.5 rounded-lg border border-slate-250 bg-slate-50 px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100 md:hidden dark:border-slate-800 dark:bg-slate-950/20 dark:text-slate-300 dark:hover:bg-slate-850"
            >
              <SlidersHorizontal className="h-4 w-4" />
              <span>Filters</span>
            </button>

            {/* Quick Sort Dropdown (Desktop) */}
            <div className="hidden md:flex items-center space-x-2">
              <label htmlFor="topbar-sort" className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                Sort:
              </label>
              <select
                id="topbar-sort"
                value={filters.sortBy}
                onChange={(e) => setFilters({ ...filters, sortBy: e.target.value })}
                className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 focus:outline-none dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300"
              >
                <option value="featured">Featured First</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Top Rated</option>
              </select>
            </div>
          </div>

          {/* Listings Display Grid */}
          {isLoading ? (
            <LoadingSkeleton type="card" count={6} />
          ) : paginatedProperties.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 dark:border-slate-800 p-16 text-center animate-fade-in bg-white/20 dark:bg-slate-900/10">
              <AlertCircle className="mx-auto h-12 w-12 text-slate-400 dark:text-slate-600 mb-4" />
              <h3 className="text-lg font-bold text-slate-850 dark:text-slate-200">No Listings Found</h3>
              <p className="mt-2 text-sm text-slate-500 dark:text-slate-400 max-w-sm mx-auto">
                We couldn't find any properties matching your current filters. Try resetting the filters or broadening your parameters.
              </p>
              <button
                onClick={handleResetFilters}
                className="mt-6 rounded-xl bg-amber-600 px-6 py-2.5 text-xs font-bold text-white shadow-md hover:bg-amber-500 transition-all duration-300"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {paginatedProperties.map((property) => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>
          )}

          {/* Pagination UI */}
          {totalPages > 1 && !isLoading && (
            <div className="flex items-center justify-center space-x-2 pt-6">
              <button
                disabled={currentPage === 1}
                onClick={() => handlePageChange(currentPage - 1)}
                className="rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-sm font-bold text-slate-600 hover:bg-slate-50 disabled:opacity-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-850 transition-colors"
              >
                Prev
              </button>
              {Array.from({ length: totalPages }).map((_, idx) => (
                <button
                  key={idx + 1}
                  onClick={() => handlePageChange(idx + 1)}
                  className={`rounded-lg px-4 py-2 text-sm font-bold border transition-all duration-200 ${
                    currentPage === idx + 1
                      ? 'border-amber-600 bg-amber-600 text-white'
                      : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-850'
                  }`}
                >
                  {idx + 1}
                </button>
              ))}
              <button
                disabled={currentPage === totalPages}
                onClick={() => handlePageChange(currentPage + 1)}
                className="rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-sm font-bold text-slate-600 hover:bg-slate-50 disabled:opacity-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-850 transition-colors"
              >
                Next
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Drawer Slide-out Filter Sidebar */}
      {mobileFilterOpen && (
        <div className="fixed inset-0 z-50 flex md:hidden">
          {/* Backdrop overlay */}
          <div
            onClick={() => setMobileFilterOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-xs animate-fade-in"
          ></div>
          {/* Drawer side element */}
          <FilterSidebar
            filters={filters}
            setFilters={setFilters}
            onReset={handleResetFilters}
            isOpen={mobileFilterOpen}
            onClose={() => setMobileFilterOpen(false)}
          />
        </div>
      )}
    </div>
  );
}
