import React, { useState } from 'react';
import { Send, CheckCircle2 } from 'lucide-react';

export default function ContactForm({ type = "general", propertyTitle = "" }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: type === 'inquiry' ? `Inquiry: ${propertyTitle}` : '',
    message: type === 'inquiry' ? `Hello, I am interested in details regarding "${propertyTitle}". Please contact me with more information.` : ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API request
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: type === 'inquiry' ? `Inquiry: ${propertyTitle}` : '',
        message: type === 'inquiry' ? `Hello, I am interested in details regarding "${propertyTitle}". Please contact me with more information.` : ''
      });
      // Clear alert after 5 seconds
      setTimeout(() => setIsSubmitted(false), 5000);
    }, 1500);
  };

  return (
    <div className="rounded-2xl border border-slate-200/60 bg-white p-6 shadow-md dark:border-slate-800/60 dark:bg-slate-900/60 transition-colors duration-300">
      <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-6">
        {type === 'inquiry' ? 'Inquire About Property' : 'Send Us a Message'}
      </h3>

      {isSubmitted ? (
        <div className="rounded-xl bg-emerald-50 p-6 text-center text-emerald-850 dark:bg-emerald-950/20 dark:text-emerald-450 border border-emerald-500/20 animate-fade-in">
          <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600 dark:text-emerald-500 mb-3" />
          <h4 className="font-bold text-sm">Message Sent Successfully!</h4>
          <p className="mt-2 text-xs leading-relaxed">
            Thank you for reaching out. One of our senior luxury agents will contact you shortly.
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Name */}
          <div>
            <label htmlFor="form-name" className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-1.5">
              Full Name
            </label>
            <input
              type="text"
              id="form-name"
              name="name"
              required
              value={formData.name}
              onChange={handleChange}
              placeholder="John Doe"
              className="w-full rounded-xl border border-slate-200 bg-slate-50/30 px-4 py-2.5 text-sm text-slate-850 focus:border-amber-500 focus:bg-white focus:outline-none dark:border-slate-800 dark:bg-slate-950/30 dark:text-white dark:focus:border-amber-500"
            />
          </div>

          {/* Email & Phone grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="form-email" className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-1.5">
                Email Address
              </label>
              <input
                type="email"
                id="form-email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="john@example.com"
                className="w-full rounded-xl border border-slate-200 bg-slate-50/30 px-4 py-2.5 text-sm text-slate-850 focus:border-amber-500 focus:bg-white focus:outline-none dark:border-slate-800 dark:bg-slate-950/30 dark:text-white dark:focus:border-amber-500"
              />
            </div>
            <div>
              <label htmlFor="form-phone" className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-1.5">
                Phone Number
              </label>
              <input
                type="tel"
                id="form-phone"
                name="phone"
                required
                value={formData.phone}
                onChange={handleChange}
                placeholder="+1 (555) 000-0000"
                className="w-full rounded-xl border border-slate-200 bg-slate-50/30 px-4 py-2.5 text-sm text-slate-850 focus:border-amber-500 focus:bg-white focus:outline-none dark:border-slate-800 dark:bg-slate-950/30 dark:text-white dark:focus:border-amber-500"
              />
            </div>
          </div>

          {/* Subject (only for general) */}
          {type === 'general' && (
            <div>
              <label htmlFor="form-subject" className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-1.5">
                Subject
              </label>
              <input
                type="text"
                id="form-subject"
                name="subject"
                required
                value={formData.subject}
                onChange={handleChange}
                placeholder="Listing partnership, careers..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50/30 px-4 py-2.5 text-sm text-slate-850 focus:border-amber-500 focus:bg-white focus:outline-none dark:border-slate-800 dark:bg-slate-950/30 dark:text-white dark:focus:border-amber-500"
              />
            </div>
          )}

          {/* Message */}
          <div>
            <label htmlFor="form-message" className="block text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-1.5">
              Message
            </label>
            <textarea
              id="form-message"
              name="message"
              required
              rows={type === 'inquiry' ? 4 : 5}
              value={formData.message}
              onChange={handleChange}
              placeholder="Write your message here..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50/30 px-4 py-2.5 text-sm text-slate-850 focus:border-amber-500 focus:bg-white focus:outline-none dark:border-slate-800 dark:bg-slate-950/30 dark:text-white dark:focus:border-amber-500 resize-none"
            ></textarea>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="flex w-full items-center justify-center space-x-2 rounded-xl bg-amber-600 hover:bg-amber-500 py-3 text-sm font-bold text-white shadow-md transition-all duration-300 disabled:opacity-70 active:scale-98"
          >
            {isSubmitting ? (
              <span className="flex items-center space-x-2">
                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <span>Sending...</span>
              </span>
            ) : (
              <>
                <Send className="h-4 w-4" />
                <span>{type === 'inquiry' ? 'Submit Inquiry' : 'Send Message'}</span>
              </>
            )}
          </button>
        </form>
      )}
    </div>
  );
}
