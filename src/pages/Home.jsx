import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, Sparkles, Handshake, ChevronRight, Building, Landmark, Compass, Award } from 'lucide-react';
import HeroSection from '../components/HeroSection';
import PropertyCard from '../components/PropertyCard';
import StatSection from '../components/StatSection';
import TestimonialCard from '../components/TestimonialCard';
import { propertiesData } from '../data/properties';

export default function Home() {
  // Filter featured properties
  const featuredProperties = propertiesData.filter(p => p.featured).slice(0, 3);

  // Categories list
  const categories = [
    { name: 'apartments', label: 'Apartments', icon: Building, count: propertiesData.filter(p => p.type === 'apartment').length },
    { name: 'villas', label: 'Villas & Houses', icon: Landmark, count: propertiesData.filter(p => p.type === 'villa').length },
    { name: 'commercial', label: 'Commercials', icon: Award, count: propertiesData.filter(p => p.type === 'commercial').length },
    { name: 'land', label: 'Land Plots', icon: Compass, count: propertiesData.filter(p => p.type === 'land').length }
  ];

  // Testimonials list
  const testimonials = [
    {
      name: "Elizabeth Montgomery",
      role: "CEO, TechSphere International",
      review: "The transaction was flawless. The team handled everything with absolute discretion, negotiating off-market terms that were incredibly favorable. A true bespoke brokerage experience.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&q=80",
      location: "Beverly Hills, CA"
    },
    {
      name: "David Vance",
      role: "Managing Director, Peak Capital",
      review: "Finding our dream Manhattan penthouse was incredibly simple. Sophia Sterling demonstrated supreme market intelligence and selected properties that aligned perfectly with our standards.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80",
      location: "New York, NY"
    },
    {
      name: "Victoria Romanova",
      role: "Fine Art Curator",
      review: "Elena Rostova helped us acquire an exceptional waterfront villa in Miami. Her understanding of modern architecture and local zoning laws is unmatched in the industry.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80",
      location: "Miami Beach, FL"
    }
  ];

  return (
    <div className="space-y-24 pb-20 animate-fade-in">
      {/* Hero Section */}
      <HeroSection />

      {/* Categories Section */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-600 dark:text-amber-500">
            Portfolios
          </span>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Explore Property Categories
          </h2>
          <p className="mt-3 text-sm text-slate-550 dark:text-slate-400">
            Select a category to discover exclusive listings customized to your investment needs.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
          {categories.map((cat) => {
            const Icon = cat.icon;
            return (
              <Link
                key={cat.name}
                to={`/properties?type=${cat.name}`}
                className="group flex flex-col items-center justify-center rounded-2xl border border-slate-200/50 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-amber-500 hover:shadow-lg dark:border-slate-800/50 dark:bg-slate-900/40"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-50 group-hover:bg-amber-600 transition-colors duration-300 dark:bg-amber-950/20">
                  <Icon className="h-6 w-6 text-amber-600 group-hover:text-white transition-colors duration-300 dark:text-amber-500" />
                </div>
                <h3 className="mt-4 text-base font-bold text-slate-800 dark:text-slate-200 group-hover:text-amber-600 dark:group-hover:text-amber-500 transition-colors duration-200">
                  {cat.label}
                </h3>
                <span className="mt-1.5 rounded-full bg-slate-100 px-3 py-1 text-2xs font-bold text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                  {cat.count} listings
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Featured Properties */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-amber-600 dark:text-amber-500">
              Curated Selection
            </span>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              Featured Luxury Properties
            </h2>
            <p className="mt-3 text-sm text-slate-550 dark:text-slate-400">
              Hand-picked estates combining world-class architecture, amenities, and prime locations.
            </p>
          </div>
          <Link
            to="/properties"
            className="group mt-4 md:mt-0 flex items-center space-x-1.5 text-sm font-bold text-amber-600 hover:text-amber-500 transition-colors duration-250 dark:text-amber-500"
          >
            <span>View All Listings</span>
            <ChevronRight className="h-4 w-4 transition-transform duration-250 group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {featuredProperties.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="bg-slate-100 py-20 dark:bg-slate-900/30 transition-colors duration-300">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-600 dark:text-amber-500">
              Why Choose Us
            </span>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              The LuxeEstate Distinction
            </h2>
            <p className="mt-3 text-sm text-slate-550 dark:text-slate-400 max-w-xl mx-auto">
              Our firm represents a standard of prestige, integrity, and elite service that sets us apart globally.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
            {/* Benefit 1 */}
            <div className="group rounded-2xl border border-slate-200/50 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg dark:border-slate-800/50 dark:bg-slate-900/60 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-50 dark:bg-amber-950/20 mb-6 group-hover:scale-110 transition-transform duration-300">
                <Shield className="h-6 w-6 text-amber-600 dark:text-amber-500" />
              </div>
              <h3 className="text-lg font-bold text-slate-800 dark:text-white">Secure Transactions</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                We safeguard our clients' assets and confidentiality through top-tier escrow auditing and trusted legal partnerships.
              </p>
            </div>

            {/* Benefit 2 */}
            <div className="group rounded-2xl border border-slate-200/50 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg dark:border-slate-800/50 dark:bg-slate-900/60 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-50 dark:bg-amber-950/20 mb-6 group-hover:scale-110 transition-transform duration-300">
                <Sparkles className="h-6 w-6 text-amber-600 dark:text-amber-500" />
              </div>
              <h3 className="text-lg font-bold text-slate-800 dark:text-white">Bespoke Design & Amenities</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                Our portfolio features only properties designed by acclaimed architects, boasting luxury integrations and fine detailing.
              </p>
            </div>

            {/* Benefit 3 */}
            <div className="group rounded-2xl border border-slate-200/50 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg dark:border-slate-800/50 dark:bg-slate-900/60 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-50 dark:bg-amber-950/20 mb-6 group-hover:scale-110 transition-transform duration-300">
                <Handshake className="h-6 w-6 text-amber-600 dark:text-amber-500" />
              </div>
              <h3 className="text-lg font-bold text-slate-800 dark:text-white">Elite Representation</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                Receive round-the-clock advisory support from brokers who rank in the top percentile of global residential sales volume.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Animated Stats Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-slate-50 dark:bg-slate-950/20 -z-10"></div>
        <StatSection />
      </section>

      {/* Testimonials Section */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-600 dark:text-amber-500">
            Reviews
          </span>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Acclaim From Our Clients
          </h2>
          <p className="mt-3 text-sm text-slate-550 dark:text-slate-400 max-w-xl mx-auto">
            Read stories of how we've helped investors and individuals purchase their defining home spaces.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {testimonials.map((test, index) => (
            <TestimonialCard key={index} testimonial={test} />
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-slate-900 dark:bg-slate-950 px-8 py-16 text-center shadow-xl sm:px-16 sm:py-20">
          {/* Background Decorative Blur */}
          <div className="absolute inset-0 z-0 opacity-40">
            <img
              src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80"
              alt="Luxury Estate Pool Background"
              className="h-full w-full object-cover filter brightness-50"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-900/60 to-slate-950"></div>
          </div>

          <div className="relative z-10 space-y-6 max-w-2xl mx-auto">
            <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Ready to Secure Your Next Estate?
            </h2>
            <p className="text-sm leading-relaxed text-slate-350">
              Partner with the industry's premier agents to browse unlisted luxury assets, schedule private property viewings, or start marketing your own premium portfolio.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4 pt-4">
              <Link
                to="/contact"
                className="rounded-xl bg-amber-600 px-6 py-3.5 text-sm font-bold text-white shadow-md hover:bg-amber-500 hover:scale-103 transition-all duration-300"
              >
                Schedule Private Consultation
              </Link>
              <Link
                to="/properties"
                className="rounded-xl border-2 border-white bg-transparent px-6 py-3.5 text-sm font-bold text-white hover:bg-white hover:text-slate-900 hover:scale-103 transition-all duration-300"
              >
                Browse Collection
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
