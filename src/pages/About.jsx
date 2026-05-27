import React from 'react';
import { Target, Eye, Compass, Award, ShieldCheck, Mail, Phone } from 'lucide-react';

export default function About() {
  const agents = [
    {
      name: "Marcus Vance",
      role: "Luxury Property Consultant / Founder",
      bio: "With over 18 years of experience in residential brokerage, Marcus specializes in off-market estates and prime development land in Southern California.",
      phone: "+1 (555) 019-2834",
      email: "marcus@luxeestate.com",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=300&q=80"
    },
    {
      name: "Sophia Sterling",
      role: "Premier Urban Agent / Senior Partner",
      bio: "Sophia is our metropolitan division leader, specialized in luxury penthouses and industrial lofts in Manhattan, NYC and downtown San Francisco.",
      phone: "+1 (555) 014-9821",
      email: "sophia@luxeestate.com",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80"
    },
    {
      name: "Elena Rostova",
      role: "Coastal Estate Specialist",
      bio: "Originally from Europe, Elena leverages her international network to represent waterfront mansions in Miami Beach and mountain retreats in Aspen.",
      phone: "+1 (555) 011-4752",
      email: "elena@luxeestate.com",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=300&q=80"
    }
  ];

  const milestones = [
    { year: "2011", title: "LuxeEstate Founded", desc: "Started as a boutique real estate firm in Beverly Hills with 3 founding agents." },
    { year: "2015", title: "New York Division", desc: "Opened our premier offices in Manhattan, acquiring over $200M in urban assets in year one." },
    { year: "2019", title: "International Network", desc: "Launched our global luxury affiliate network, connecting buyers with luxury estates across Europe and Asia." },
    { year: "2024", title: "Record Transaction Volume", desc: "Celebrated $10 Billion in cumulative residential sales volume, setting county-wide price-per-sqft records." }
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-24 animate-fade-in">
      {/* Page Header */}
      <div className="text-center max-w-2xl mx-auto">
        <span className="text-xs font-bold uppercase tracking-widest text-amber-600 dark:text-amber-500">
          Our Story
        </span>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
          Redefining Real Estate Excellence
        </h1>
        <p className="mt-3 text-sm text-slate-550 dark:text-slate-400">
          We believe that real estate is not just about transactions; it's about curating defining lifestyles and representing assets of enduring value.
        </p>
      </div>

      {/* Two Column Intro with Premium Image */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <h2 className="text-2xl font-extrabold text-slate-850 dark:text-white">
            A Legacy of Prestige and Trusted Partnership
          </h2>
          <p className="text-sm leading-relaxed text-slate-655 dark:text-slate-450">
            Founded with a commitment to providing bespoke representation, LuxeEstate represents the pinnacle of residential and commercial brokerages. We serve a sophisticated clientele composed of global executives, developers, and discerning homeowners.
          </p>
          <p className="text-sm leading-relaxed text-slate-655 dark:text-slate-450">
            By combining deep market intelligence with advanced digital presentation tools, we match extraordinary properties with buyers who appreciate architectural mastery, detailing, and historical value.
          </p>
          <div className="grid grid-cols-3 gap-4 pt-4 border-t border-slate-100 dark:border-slate-850">
            <div>
              <div className="text-2xl font-bold text-amber-600 dark:text-amber-500">$10B+</div>
              <div className="text-[10px] uppercase font-bold tracking-wider text-slate-400">Sales Volume</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-amber-600 dark:text-amber-500">12k+</div>
              <div className="text-[10px] uppercase font-bold tracking-wider text-slate-400">Clients Served</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-amber-600 dark:text-amber-500">99.8%</div>
              <div className="text-[10px] uppercase font-bold tracking-wider text-slate-400">Satisfaction</div>
            </div>
          </div>
        </div>
        <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-lg bg-slate-100 dark:bg-slate-800">
          <img
            src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80"
            alt="Beautiful LuxeEstate Office Lobby"
            className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
          />
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="rounded-2xl border border-slate-200/50 bg-white p-8 shadow-sm dark:border-slate-800/50 dark:bg-slate-900/60">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-50 dark:bg-amber-955/20 mb-6 text-amber-655 dark:text-amber-500">
            <Target className="h-6 w-6" />
          </div>
          <h3 className="text-lg font-bold text-slate-850 dark:text-white">Our Mission</h3>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            To provide our clients with bespoke brokerage services characterized by absolute integrity, discretion, and market foresight, ensuring every asset acquired stands as an enduring luxury benchmark.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200/50 bg-white p-8 shadow-sm dark:border-slate-800/50 dark:bg-slate-900/60">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-50 dark:bg-amber-955/20 mb-6 text-amber-655 dark:text-amber-500">
            <Eye className="h-6 w-6" />
          </div>
          <h3 className="text-lg font-bold text-slate-850 dark:text-white">Our Vision</h3>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            To be recognized globally as the premier real estate brokerage for architectural masterpieces, landmark commercial structures, and pristine land portfolios, setting industry standards for digital excellence.
          </p>
        </div>
      </section>

      {/* Timeline Section */}
      <section>
        <div className="text-center mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-600 dark:text-amber-500">
            Timeline
          </span>
          <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Milestones of Trust
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
          {/* Connector line (desktop only) */}
          <div className="hidden md:block absolute top-[28px] left-[15%] right-[15%] h-0.5 bg-slate-200 dark:bg-slate-800 z-0"></div>

          {milestones.map((milestone, idx) => (
            <div key={idx} className="relative z-10 flex flex-col items-center md:items-start text-center md:text-left space-y-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-amber-600 text-white font-black text-sm border-4 border-slate-50 dark:border-slate-950 shadow-md">
                {milestone.year}
              </div>
              <div>
                <h4 className="text-base font-extrabold text-slate-900 dark:text-white">{milestone.title}</h4>
                <p className="mt-2 text-xs leading-relaxed text-slate-500 dark:text-slate-450">{milestone.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Team / Agents Section */}
      <section>
        <div className="text-center mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-600 dark:text-amber-500">
            Leadership
          </span>
          <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Meet Our Senior Advisory Team
          </h2>
          <p className="mt-3 text-sm text-slate-550 dark:text-slate-400">
            Dedicated specialists with specialized knowledge in distinct property asset classes.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {agents.map((agent, index) => (
            <div
              key={index}
              className="group overflow-hidden rounded-2xl border border-slate-200/50 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg dark:border-slate-800/50 dark:bg-slate-900/60"
            >
              {/* Image */}
              <div className="aspect-[4/3] overflow-hidden bg-slate-100 dark:bg-slate-800">
                <img
                  src={agent.image}
                  alt={agent.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Body */}
              <div className="p-6">
                <h3 className="text-lg font-bold text-slate-850 dark:text-white group-hover:text-amber-600 transition-colors">
                  {agent.name}
                </h3>
                <p className="text-xs font-bold text-amber-600 dark:text-amber-500 uppercase tracking-wider mt-1">
                  {agent.role}
                </p>
                <p className="mt-4 text-xs text-slate-600 dark:text-slate-400 leading-relaxed min-h-12">
                  {agent.bio}
                </p>

                {/* Contact quick links */}
                <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-850 flex flex-col space-y-2 text-2xs font-semibold text-slate-500 dark:text-slate-400">
                  <div className="flex items-center space-x-2">
                    <Phone className="h-4 w-4 text-amber-600" />
                    <span>{agent.phone}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Mail className="h-4 w-4 text-amber-600" />
                    <span className="truncate">{agent.email}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
