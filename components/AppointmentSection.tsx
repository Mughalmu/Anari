'use client';

import React, { useState } from 'react';
import { Calendar, Clock, User, Phone as PhoneIcon, MessageSquare, CheckCircle2, Sparkles, MessageCircle, AlertCircle } from 'lucide-react';
import { SERVICES_DATA, SALON_INFO, getWhatsAppLink } from '@/data/salonData';

export default function AppointmentSection() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    phoneNumber: '',
    service: 'Hair Styling',
    preferredDate: '',
    preferredTime: '12:00 PM',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const generateWhatsAppBookingUrl = () => {
    const text = `Hello Style Cave Salon, I would like to request an appointment:

• Name: ${formData.fullName || 'N/A'}
• Phone: ${formData.phoneNumber || 'N/A'}
• Service: ${formData.service}
• Date: ${formData.preferredDate || 'Earliest available'}
• Preferred Time: ${formData.preferredTime}
${formData.message ? `• Note: ${formData.message}` : ''}`;

    return getWhatsAppLink(text);
  };

  return (
    <section id="booking" className="py-24 bg-[#121215] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Context & Working Hours */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center space-x-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#d4af37]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>RESERVATIONS</span>
            </div>

            <h2 className="font-serif-luxury text-3xl sm:text-5xl font-bold text-white leading-tight">
              BOOK YOUR <span className="text-gold-gradient">MOMENT</span>
            </h2>

            <p className="text-[#a39e93] text-base font-light leading-relaxed">
              Reserve your personalized skin, hair, or aesthetic experience at Style Cave Salon in Bahria Town, Rawalpindi. Select your preferred timing and our team will confirm your slot.
            </p>

            {/* Quick Contact & Hours Box */}
            <div className="glass-card p-6 rounded-2xl border border-white/10 space-y-4">
              <div className="flex items-center space-x-3 text-sm text-[#e6e4df]">
                <Clock className="w-5 h-5 text-[#d4af37]" />
                <div>
                  <p className="text-xs uppercase tracking-wider text-[#a39e93]">Salon Opening Hours</p>
                  <p className="font-semibold text-white">{SALON_INFO.hours}</p>
                </div>
              </div>

              <div className="flex items-center space-x-3 text-sm text-[#e6e4df] pt-2 border-t border-white/5">
                <PhoneIcon className="w-5 h-5 text-[#d4af37]" />
                <div>
                  <p className="text-xs uppercase tracking-wider text-[#a39e93]">Direct Call / WhatsApp</p>
                  <p className="font-semibold text-white">{SALON_INFO.phone}</p>
                </div>
              </div>
            </div>

            {/* Salon Owner Demo Notice */}
            <div className="p-4 rounded-xl bg-black/40 border border-[#d4af37]/20 flex items-start space-x-3 text-xs text-[#a39e93]">
              <AlertCircle className="w-4 h-4 text-[#d4af37] flex-shrink-0 mt-0.5" />
              <span>
                <strong>Integration Note:</strong> This appointment form is frontend-ready. It provides instant visual confirmation and direct WhatsApp routing, and can easily be connected to your backend database, SMS gateway, or email notification service.
              </span>
            </div>
          </div>

          {/* Right Column: Appointment Form */}
          <div className="lg:col-span-7">
            <div className="glass-card p-8 sm:p-10 rounded-3xl border border-[#d4af37]/30 shadow-2xl relative">
              
              {submitted ? (
                /* Confirmation Screen */
                <div className="py-12 text-center space-y-6 animate-in fade-in duration-300">
                  <div className="w-20 h-20 rounded-full bg-[#d4af37]/20 border border-[#d4af37] flex items-center justify-center mx-auto text-[#d4af37]">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>

                  <div className="space-y-2 max-w-md mx-auto">
                    <h3 className="font-serif-luxury text-3xl font-bold text-white">
                      Appointment Request Received
                    </h3>
                    <p className="text-sm text-[#a39e93] leading-relaxed">
                      Thank you! Your appointment request has been received. We’ll contact you shortly.
                    </p>
                  </div>

                  {/* Immediate WhatsApp Dispatch Action */}
                  <div className="pt-4 max-w-sm mx-auto space-y-3">
                    <a
                      href={generateWhatsAppBookingUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white bg-emerald-600 hover:bg-emerald-500 rounded-xl transition-all shadow-lg shadow-emerald-900/30"
                    >
                      <MessageCircle className="w-4 h-4 mr-2" />
                      Send Booking Request via WhatsApp
                    </a>

                    <button
                      onClick={() => setSubmitted(false)}
                      className="text-xs text-[#a39e93] hover:text-[#d4af37] underline transition-colors"
                    >
                      Book another appointment
                    </button>
                  </div>
                </div>
              ) : (
                /* Form UI */
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    
                    {/* Full Name */}
                    <div>
                      <label className="block text-xs font-medium uppercase tracking-wider text-[#e6e4df] mb-2">
                        Full Name <span className="text-[#d4af37]">*</span>
                      </label>
                      <div className="relative">
                        <User className="w-4 h-4 text-[#a39e93] absolute left-3.5 top-3.5" />
                        <input
                          type="text"
                          name="fullName"
                          required
                          value={formData.fullName}
                          onChange={handleChange}
                          placeholder="e.g. Sara Khan"
                          className="w-full pl-10 pr-4 py-3 bg-black/50 border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-[#d4af37] transition-colors"
                        />
                      </div>
                    </div>

                    {/* Phone Number */}
                    <div>
                      <label className="block text-xs font-medium uppercase tracking-wider text-[#e6e4df] mb-2">
                        Phone Number <span className="text-[#d4af37]">*</span>
                      </label>
                      <div className="relative">
                        <PhoneIcon className="w-4 h-4 text-[#a39e93] absolute left-3.5 top-3.5" />
                        <input
                          type="tel"
                          name="phoneNumber"
                          required
                          value={formData.phoneNumber}
                          onChange={handleChange}
                          placeholder="+92 3XX XXXXXXX"
                          className="w-full pl-10 pr-4 py-3 bg-black/50 border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-[#d4af37] transition-colors"
                        />
                      </div>
                    </div>

                  </div>

                  {/* Select Service */}
                  <div>
                    <label className="block text-xs font-medium uppercase tracking-wider text-[#e6e4df] mb-2">
                      Select Service <span className="text-[#d4af37]">*</span>
                    </label>
                    <select
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-black/50 border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-[#d4af37] transition-colors"
                    >
                      {SERVICES_DATA.map((srv) => (
                        <option key={srv.id} value={srv.name} className="bg-[#121215] text-white">
                          {srv.name} ({srv.category})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    
                    {/* Preferred Date */}
                    <div>
                      <label className="block text-xs font-medium uppercase tracking-wider text-[#e6e4df] mb-2">
                        Preferred Date
                      </label>
                      <div className="relative">
                        <Calendar className="w-4 h-4 text-[#a39e93] absolute left-3.5 top-3.5" />
                        <input
                          type="date"
                          name="preferredDate"
                          value={formData.preferredDate}
                          onChange={handleChange}
                          className="w-full pl-10 pr-4 py-3 bg-black/50 border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-[#d4af37] transition-colors"
                        />
                      </div>
                    </div>

                    {/* Preferred Time */}
                    <div>
                      <label className="block text-xs font-medium uppercase tracking-wider text-[#e6e4df] mb-2">
                        Preferred Time
                      </label>
                      <div className="relative">
                        <Clock className="w-4 h-4 text-[#a39e93] absolute left-3.5 top-3.5" />
                        <select
                          name="preferredTime"
                          value={formData.preferredTime}
                          onChange={handleChange}
                          className="w-full pl-10 pr-4 py-3 bg-black/50 border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-[#d4af37] transition-colors"
                        >
                          {['12:00 PM', '02:00 PM', '04:00 PM', '06:00 PM', '08:00 PM', '10:00 PM'].map((t) => (
                            <option key={t} value={t} className="bg-[#121215] text-white">
                              {t}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                  </div>

                  {/* Optional Message */}
                  <div>
                    <label className="block text-xs font-medium uppercase tracking-wider text-[#e6e4df] mb-2">
                      Message / Special Requests
                    </label>
                    <div className="relative">
                      <MessageSquare className="w-4 h-4 text-[#a39e93] absolute left-3.5 top-3.5" />
                      <textarea
                        name="message"
                        rows={3}
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Any specific treatment requirements or preferences..."
                        className="w-full pl-10 pr-4 py-3 bg-black/50 border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-[#d4af37] transition-colors"
                      />
                    </div>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full py-4 px-6 text-xs font-bold uppercase tracking-widest text-[#0d0d0f] bg-gradient-to-r from-[#e8d5a3] via-[#d4af37] to-[#b8860b] hover:brightness-110 rounded-xl transition-all shadow-xl shadow-[#d4af37]/20 transform hover:-translate-y-0.5 cursor-pointer"
                  >
                    REQUEST APPOINTMENT
                  </button>

                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
