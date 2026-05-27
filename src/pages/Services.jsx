import React from 'react';
import { Link } from 'react-router-dom';
import { Home, Landmark, TrendingUp, Key, Coins, BarChart3, HelpCircle, ArrowRight } from 'lucide-react';

export default function Services() {
  const servicesList = [
    {
      title: "Property Acquisition (Buying)",
      desc: "Our agents guide you through sourcing off-market luxury listings, private bidding processes, zoning audits, and negotiating conforming or cash purchases.",
      icon: Home
    },
    {
      title: "Investment Listings (Selling)",
      desc: "Maximize asset equity using our database of high-net-worth investors, premium video production, virtual 3D walkthroughs, and targeted print brochures.",
      icon: TrendingUp
    },
    {
      title: "Premium Leasing (Renting)",
      desc: "Connect with high-end, vetted corporate executives seeking luxury penthouses, waterfront villas, or fully-managed lofts under flexible lease terms.",
      icon: Key
    },
    {
      title: "Asset Management",
      desc: "Full-lifecycle management, accounting, tenant placement, vendor compliance, and custom property maintenance programs for luxury estates.",
      icon: Landmark
    },
    {
      title: "Comparative Valuations",
      desc: "Unbiased real estate valuations using real-time transactions analysis, comparative indexing, and neighborhood demand forecasts.",
      icon: Coins
    },
    {
      title: "Portfolio Consulting",
      desc: "Advising family offices and developers on high-yield real estate investments, tax-deferred swaps, zoning potential, and portfolio diversification.",
      icon: BarChart3
    }
  ];

  const steps = [
    {
      step: "01",
      title: "Curate Preference",
      desc: "Define your aesthetic, layout, location filters, and price criteria with one of our specialized advisors."
    },
    {
      step: "02",
      title: "Private Showings",
      desc: "Schedule physical or digital viewings of selected luxury properties, including exclusive off-market listings."
    },
    {
      step: "03",
      title: "Structured Escrow",
      desc: "Our legal and financial partners conduct title audits, finalize contracts, and manage high-value closing funds securely."
    }
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-24 animate-fade-in">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto">
        <span className="text-xs font-bold uppercase tracking-widest text-amber-600 dark:text-amber-500">
          Our Offerings
        </span>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
          Comprehensive Real Estate Advisory
        </h1>
        <p className="mt-3 text-sm text-slate-550 dark:text-slate-400">
          We offer elite representation and analytical consulting services tailored to simplify high-value property acquisitions.
        </p>
      </div>

      {/* Services Grid */}
      <section className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {servicesList.map((service, index) => {
          const Icon = service.icon;
          return (
            <div
              key={index}
              className="group rounded-2xl border border-slate-200/50 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg dark:border-slate-800/50 dark:bg-slate-900/60"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-50 dark:bg-amber-955/20 text-amber-655 dark:text-amber-500 group-hover:scale-105 transition-transform duration-300">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="mt-6 text-base font-bold text-slate-850 dark:text-white group-hover:text-amber-600 dark:group-hover:text-amber-500 transition-colors">
                {service.title}
              </h3>
              <p className="mt-3 text-xs leading-relaxed text-slate-550 dark:text-slate-400">
                {service.desc}
              </p>
            </div>
          );
        })}
      </section>

      {/* Process Flow */}
      <section className="bg-slate-100 py-16 px-6 sm:px-12 rounded-3xl dark:bg-slate-900/30 transition-colors duration-300">
        <div className="text-center mb-16 max-w-lg mx-auto">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-600 dark:text-amber-500">
            Methodology
          </span>
          <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Our Structured Process
          </h2>
          <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
            How we guide you seamlessly from initial consulting to keys in hand.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3 relative">
          {/* Connecting line (desktop only) */}
          <div className="hidden md:block absolute top-12 left-[10%] right-[10%] h-0.5 border-t border-dashed border-slate-300 dark:border-slate-800 -z-0"></div>

          {steps.map((item, idx) => (
            <div key={idx} className="relative z-10 flex flex-col items-center text-center space-y-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-amber-600 text-white font-extrabold text-lg shadow-lg ring-4 ring-white dark:ring-slate-950">
                {item.step}
              </div>
              <div className="px-4">
                <h4 className="text-base font-extrabold text-slate-900 dark:text-white">{item.title}</h4>
                <p className="mt-2 text-xs leading-relaxed text-slate-550 dark:text-slate-450">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom Consultation CTA */}
      <section className="text-center max-w-xl mx-auto space-y-6">
        <div className="inline-flex h-10 items-center justify-center rounded-full bg-amber-50 dark:bg-amber-955/20 px-4 text-[10px] font-bold text-amber-700 dark:text-amber-500 tracking-widest uppercase">
          <HelpCircle className="mr-1.5 h-4.5 w-4.5" /> Need Assistance?
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Not Sure Which Property Strategy Fits Best?
        </h2>
        <p className="text-xs leading-relaxed text-slate-655 dark:text-slate-400">
          Book an introductory valuation or consulting call with our investment directors to review property assets.
        </p>
        <div className="pt-2">
          <Link
            to="/contact"
            className="inline-flex items-center space-x-2 rounded-xl bg-amber-600 hover:bg-amber-500 px-6 py-3.5 text-sm font-bold text-white shadow-md transition-all duration-300 active:scale-97 group"
          >
            <span>Talk to an Expert Broker</span>
            <ArrowRight className="h-4.5 w-4.5 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>
      </section>
    </div>
  );
}
