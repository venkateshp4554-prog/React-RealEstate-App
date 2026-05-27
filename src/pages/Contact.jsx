import React from 'react';
import { MapPin, Phone, Mail, Clock, HelpCircle, Map } from 'lucide-react';
import ContactForm from '../components/ContactForm';

export default function Contact() {
  const offices = [
    {
      city: "Beverly Hills Office (HQ)",
      address: "742 Evergreen Terrace, Beverly Hills, CA 90210",
      phone: "+1 (555) 019-2834",
      email: "bh-desk@luxeestate.com",
      hours: "Mon - Fri: 9:00 AM - 6:00 PM PST"
    },
    {
      city: "Manhattan Office",
      address: "555 Fifth Avenue, New York, NY 10017",
      phone: "+1 (555) 014-9821",
      email: "nyc-desk@luxeestate.com",
      hours: "Mon - Fri: 9:00 AM - 6:00 PM EST"
    }
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-16 animate-fade-in">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto">
        <span className="text-xs font-bold uppercase tracking-widest text-amber-600 dark:text-amber-500">
          Get in Touch
        </span>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
          Connect With Our Advisory Offices
        </h1>
        <p className="mt-3 text-sm text-slate-550 dark:text-slate-400">
          Whether you want to list a premium estate, request private showing access, or schedule an appraisal, our team is at your service.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
        {/* Left Column: Office details & Mock map (3 Columns span) */}
        <div className="lg:col-span-3 space-y-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {offices.map((office, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-slate-200/50 bg-white p-6 shadow-sm dark:border-slate-800/50 dark:bg-slate-900/40 backdrop-blur-xs space-y-4"
              >
                <h3 className="text-sm font-bold text-amber-600 dark:text-amber-500 uppercase tracking-wider">
                  {office.city}
                </h3>
                <ul className="space-y-3.5 text-xs text-slate-655 dark:text-slate-455">
                  <li className="flex items-start space-x-3">
                    <MapPin className="h-4.5 w-4.5 text-amber-600 dark:text-amber-500 flex-shrink-0 mt-0.5" />
                    <span>{office.address}</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <Phone className="h-4.5 w-4.5 text-amber-600 dark:text-amber-500 flex-shrink-0" />
                    <span>{office.phone}</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <Mail className="h-4.5 w-4.5 text-amber-600 dark:text-amber-500 flex-shrink-0" />
                    <span className="truncate">{office.email}</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <Clock className="h-4.5 w-4.5 text-amber-600 dark:text-amber-500 flex-shrink-0 mt-0.5" />
                    <span>{office.hours}</span>
                  </li>
                </ul>
              </div>
            ))}
          </div>

          {/* Large mock map container */}
          <div className="relative overflow-hidden rounded-3xl border border-slate-200/50 bg-slate-100 dark:border-slate-800/50 dark:bg-slate-900/30">
            <div className="flex h-80 w-full flex-col items-center justify-center p-8 text-center">
              <Map className="h-14 w-14 text-amber-650/40 dark:text-amber-500/20 mb-3 animate-pulse-soft" />
              <div className="rounded-lg bg-slate-900 px-3.5 py-1 text-2xs font-bold uppercase tracking-widest text-white mb-2 dark:bg-slate-950">
                Interactive Global Map
              </div>
              <h4 className="text-xs font-bold text-slate-800 dark:text-slate-350 max-w-sm">
                California (HQ) & New York Office Operations
              </h4>
              <p className="mt-1.5 text-2xs text-slate-450 dark:text-slate-500 max-w-xs leading-relaxed">
                Google Map rendering supports custom dark maps, office custom markers, and direction routes calculations.
              </p>
              <div className="mt-6 flex space-x-3">
                <button className="rounded-lg bg-amber-600 px-4 py-2 text-xs font-bold text-white hover:bg-amber-500">
                  Calculate Route to HQ
                </button>
                <button className="rounded-lg border border-slate-250 bg-white px-4 py-2 text-xs font-bold text-slate-655 hover:bg-slate-50 dark:border-slate-850 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-850">
                  Satellite View
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: General Contact Form (2 Columns span) */}
        <div className="lg:col-span-2">
          <ContactForm type="general" />
        </div>
      </div>
    </div>
  );
}
