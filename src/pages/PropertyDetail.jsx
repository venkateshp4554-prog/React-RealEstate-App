import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { BedDouble, Bath, Square, MapPin, Star, ChevronLeft, Check, Calendar, Landmark, Map } from 'lucide-react';
import { propertiesData } from '../data/properties';
import ContactForm from '../components/ContactForm';
import LoadingSkeleton from '../components/LoadingSkeleton';

export default function PropertyDetail() {
  const { id } = useParams();
  const [property, setProperty] = useState(null);
  const [activeImage, setActiveImage] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Find property
    const item = propertiesData.find((p) => p.id === parseInt(id));
    if (item) {
      setProperty(item);
      setActiveImage(item.image);
    }
    
    // Simulated load delay
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 60000 / 1000); // 600ms load
    
    return () => clearTimeout(timer);
  }, [id]);

  if (isLoading) {
    return <LoadingSkeleton type="detail" />;
  }

  if (!property) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-24 text-center animate-fade-in">
        <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Property Not Found</h2>
        <p className="mt-2 text-slate-500 dark:text-slate-400">The property you are looking for does not exist or has been removed.</p>
        <Link
          to="/properties"
          className="mt-6 inline-flex items-center space-x-2 rounded-xl bg-amber-600 px-6 py-3 text-sm font-bold text-white shadow-md hover:bg-amber-500 transition-all duration-300"
        >
          <ChevronLeft className="h-4 w-4" />
          <span>Back to Properties</span>
        </Link>
      </div>
    );
  }

  // Format currency
  const formatPrice = (num) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0
    }).format(num);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 animate-fade-in">
      {/* Back navigation */}
      <div className="mb-6">
        <Link
          to="/properties"
          className="inline-flex items-center space-x-1.5 text-xs font-bold text-slate-500 hover:text-amber-600 dark:text-slate-400 dark:hover:text-amber-500 uppercase tracking-wider transition-colors"
        >
          <ChevronLeft className="h-4 w-4" />
          <span>Back to Properties Listing</span>
        </Link>
      </div>

      {/* Title Header */}
      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 mb-8">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <span className={`rounded-full px-3 py-1 text-[10px] font-bold tracking-widest uppercase text-white ${
              property.purpose === 'sale' ? 'bg-amber-600' : 'bg-indigo-600'
            }`}>
              For {property.purpose === 'sale' ? 'Sale' : 'Rent'}
            </span>
            <span className="rounded-full bg-slate-100 dark:bg-slate-800 px-3 py-1 text-[10px] font-bold tracking-widest uppercase text-slate-655 dark:text-slate-350">
              {property.type}
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            {property.title}
          </h1>
          <div className="flex items-center text-sm text-slate-500 dark:text-slate-400 mt-2">
            <MapPin className="mr-1.5 h-4.5 w-4.5 text-amber-655 dark:text-amber-500 flex-shrink-0" />
            <span>{property.location}</span>
          </div>
        </div>

        {/* Pricing & Rating Info */}
        <div className="flex flex-row lg:flex-col items-center lg:items-end justify-between lg:justify-start gap-4 lg:text-right border-t border-slate-150 pt-4 lg:pt-0 lg:border-t-0 dark:border-slate-850">
          <div>
            <div className="text-3xl font-extrabold text-amber-600 dark:text-amber-500">
              {formatPrice(property.price)}
              {property.purpose === 'rent' && <span className="text-sm font-normal text-slate-500 dark:text-slate-400">/mo</span>}
            </div>
            <div className="text-xs text-slate-400 dark:text-slate-500 font-medium mt-1">
              Est. Mortgage: {formatPrice((property.price * 0.0058))} /mo
            </div>
          </div>
          <div className="flex items-center space-x-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 px-3 py-1.5 text-xs font-bold text-slate-800 dark:text-slate-200">
            <Star className="h-4 w-4 fill-amber-500 text-amber-500" />
            <span>{property.rating.toFixed(1)} rating</span>
          </div>
        </div>
      </div>

      {/* Image Gallery Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 mb-10">
        {/* Large main view */}
        <div className="lg:col-span-3 aspect-[16/10] overflow-hidden rounded-2xl bg-slate-100 dark:bg-slate-850">
          <img
            src={activeImage}
            alt={property.title}
            className="h-full w-full object-cover transition-all duration-500"
          />
        </div>

        {/* Thumbnails grid */}
        <div className="grid grid-cols-4 lg:grid-cols-1 gap-3">
          {property.images.map((imgUrl, idx) => (
            <button
              key={idx}
              onClick={() => setActiveImage(imgUrl)}
              className={`relative overflow-hidden aspect-[4/3] rounded-xl border-2 transition-all duration-300 ${
                activeImage === imgUrl ? 'border-amber-655 scale-[1.02] shadow-md' : 'border-transparent hover:border-amber-655/40'
              }`}
            >
              <img src={imgUrl} alt={`view-${idx}`} className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      </div>

      {/* Main content columns */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left 2 Columns: Description, Specs, Amenities, Map */}
        <div className="lg:col-span-2 space-y-10">
          {/* Details Overview / Specs Grid */}
          <div className="rounded-2xl border border-slate-200/50 bg-white p-6 shadow-sm dark:border-slate-850 dark:bg-slate-900/60">
            <h3 className="text-base font-bold text-slate-850 dark:text-white border-b border-slate-100 pb-3 mb-4 dark:border-slate-850">
              Property Overview
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 text-sm font-medium">
              <div className="flex items-center space-x-3 text-slate-700 dark:text-slate-350">
                <div className="rounded-lg p-2 bg-slate-100 dark:bg-slate-800 text-amber-600 dark:text-amber-500">
                  <BedDouble className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-slate-400 dark:text-slate-500 text-2xs uppercase tracking-wider font-bold">Bedrooms</div>
                  <div className="font-bold">{property.bedrooms > 0 ? `${property.bedrooms} Beds` : 'N/A'}</div>
                </div>
              </div>
              <div className="flex items-center space-x-3 text-slate-700 dark:text-slate-350">
                <div className="rounded-lg p-2 bg-slate-100 dark:bg-slate-800 text-amber-600 dark:text-amber-500">
                  <Bath className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-slate-400 dark:text-slate-500 text-2xs uppercase tracking-wider font-bold">Bathrooms</div>
                  <div className="font-bold">{property.bathrooms > 0 ? `${property.bathrooms} Baths` : 'N/A'}</div>
                </div>
              </div>
              <div className="flex items-center space-x-3 text-slate-700 dark:text-slate-350">
                <div className="rounded-lg p-2 bg-slate-100 dark:bg-slate-800 text-amber-600 dark:text-amber-500">
                  <Square className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-slate-400 dark:text-slate-500 text-2xs uppercase tracking-wider font-bold">Size</div>
                  <div className="font-bold">{property.area.toLocaleString()} sqft</div>
                </div>
              </div>
              <div className="flex items-center space-x-3 text-slate-700 dark:text-slate-350">
                <div className="rounded-lg p-2 bg-slate-100 dark:bg-slate-800 text-amber-600 dark:text-amber-500">
                  <Landmark className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-slate-400 dark:text-slate-500 text-2xs uppercase tracking-wider font-bold">Property Type</div>
                  <div className="font-bold capitalize">{property.type}</div>
                </div>
              </div>
              <div className="flex items-center space-x-3 text-slate-700 dark:text-slate-350">
                <div className="rounded-lg p-2 bg-slate-100 dark:bg-slate-800 text-amber-600 dark:text-amber-500">
                  <Calendar className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-slate-400 dark:text-slate-500 text-2xs uppercase tracking-wider font-bold">Year Built</div>
                  <div className="font-bold">2021</div>
                </div>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-slate-850 dark:text-white">Property Description</h2>
            <p className="text-sm leading-relaxed text-slate-655 dark:text-slate-400">
              {property.description}
            </p>
          </div>

          {/* Amenities Grid */}
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-slate-850 dark:text-white">Premium Amenities</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {property.amenities.map((amenity, index) => (
                <div
                  key={index}
                  className="flex items-center space-x-2.5 rounded-xl border border-slate-150 bg-slate-50/50 p-4 text-xs font-semibold text-slate-700 dark:border-slate-850 dark:bg-slate-900/40 dark:text-slate-300"
                >
                  <div className="rounded-full bg-amber-50 p-1 text-amber-655 dark:bg-amber-955/20 dark:text-amber-500">
                    <Check className="h-3.5 w-3.5 stroke-[3]" />
                  </div>
                  <span>{amenity}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Map Placement */}
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-slate-850 dark:text-white">Location Map</h2>
            <div className="relative overflow-hidden rounded-2xl border border-slate-200/50 bg-slate-100 dark:border-slate-800/50 dark:bg-slate-900/30">
              {/* Styled Mock Map Container */}
              <div className="flex h-72 w-full flex-col items-center justify-center p-6 text-center">
                <Map className="h-12 w-12 text-amber-600/40 dark:text-amber-500/30 mb-3" />
                <div className="rounded-lg bg-amber-600 px-3 py-1 text-2xs font-bold uppercase tracking-widest text-white mb-2">
                  Map View Placeholder
                </div>
                <h4 className="text-xs font-bold text-slate-800 dark:text-slate-300 line-clamp-1">
                  {property.location}
                </h4>
                <p className="mt-1 text-2xs text-slate-400 dark:text-slate-550 max-w-xs">
                  In a production environment, this integrates with Google Maps API or Mapbox utilizing dark styling templates.
                </p>
                <div className="mt-4 flex space-x-2.5">
                  <a
                    href={`https://maps.google.com/?q=${encodeURIComponent(property.location)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-lg border border-slate-250 bg-white px-3.5 py-1.5 text-2xs font-bold text-slate-655 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-850"
                  >
                    Open in Maps
                  </a>
                  <button className="rounded-lg bg-amber-600 px-3.5 py-1.5 text-2xs font-bold text-white hover:bg-amber-500">
                    Get Directions
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right 1 Column: Agent Card & Contact Form */}
        <div className="space-y-8">
          {/* Agent Profile Card */}
          <div className="rounded-2xl border border-slate-200/50 bg-slate-50/50 p-6 dark:border-slate-800/50 dark:bg-slate-900/40 backdrop-blur-xs">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-450 dark:text-slate-500 mb-4">
              Listing Agent
            </h3>
            <div className="flex items-center space-x-4">
              <img
                src={property.agent.image}
                alt={property.agent.name}
                className="h-16 w-16 rounded-full object-cover ring-2 ring-amber-500/20"
              />
              <div>
                <h4 className="text-base font-bold text-slate-900 dark:text-white">
                  {property.agent.name}
                </h4>
                <p className="text-xs text-amber-600 dark:text-amber-500 font-semibold uppercase tracking-wider">
                  {property.agent.role}
                </p>
                <p className="text-2xs text-slate-400 dark:text-slate-500">
                  License #92834-CA
                </p>
              </div>
            </div>
            <div className="mt-6 space-y-2 text-xs font-semibold text-slate-700 dark:text-slate-300">
              <div className="flex justify-between">
                <span className="text-slate-400 font-bold uppercase tracking-wider text-[10px]">Phone:</span>
                <span>{property.agent.phone}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400 font-bold uppercase tracking-wider text-[10px]">Email:</span>
                <span className="text-amber-600 dark:text-amber-500">{property.agent.email}</span>
              </div>
            </div>
          </div>

          {/* Reusable Inquiry Form */}
          <ContactForm type="inquiry" propertyTitle={property.title} />
        </div>
      </div>
    </div>
  );
}
