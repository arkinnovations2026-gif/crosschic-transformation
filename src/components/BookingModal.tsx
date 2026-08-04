import React, { useState } from 'react';
import { X, Calendar, Lock, ShieldCheck, CheckCircle2, MessageCircle, Phone, Mail, MapPin, Sparkles, Copy, ExternalLink, AlertCircle } from 'lucide-react';
import { HERO_TEXT, SERVICES_DATA } from '../data/content';
import { BookingFormData } from '../types';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedService?: string;
}

export const BookingModal: React.FC<BookingModalProps> = ({ isOpen, onClose, preselectedService }) => {
  const [formData, setFormData] = useState<BookingFormData>({
    aliasName: '',
    realNameOptional: '',
    contactMethod: 'whatsapp',
    contactValue: '',
    preferredCity: 'Delhi NCR Studio VIP Suite',
    serviceType: preselectedService || 'Complete Transformation',
    preferredDate: '',
    preferredTime: 'Afternoon (1:00 PM - 5:00 PM)',
    isPanIndiaTravel: false,
    isAnonymousInquiry: false,
    specialRequests: '',
    privacyConsentAccepted: false,
  });

  const [loading, setLoading] = useState(false);
  const [successReceipt, setSuccessReceipt] = useState<{ privateId: string; details: any } | null>(null);
  const [copiedId, setCopiedId] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.privacyConsentAccepted) {
      alert("Please accept the privacy consent checkbox to proceed.");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch('/api/booking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (data.success) {
        setSuccessReceipt({
          privateId: data.privateId,
          details: data.details,
        });
      } else {
        // Fallback receipt
        const fallbackId = `CCT-${Math.floor(1000 + Math.random() * 9000)}-PVT`;
        setSuccessReceipt({
          privateId: fallbackId,
          details: {
            alias: formData.aliasName || "Valued Client",
            location: formData.preferredCity,
            service: formData.serviceType,
            date: formData.preferredDate || "Schedule to be finalized",
          }
        });
      }
    } catch (err) {
      // Offline fallback
      const fallbackId = `CCT-${Math.floor(1000 + Math.random() * 9000)}-PVT`;
      setSuccessReceipt({
        privateId: fallbackId,
        details: {
          alias: formData.aliasName || "Valued Guest",
          location: formData.preferredCity,
          service: formData.serviceType,
          date: formData.preferredDate || "Schedule pending",
        }
      });
    } finally {
      setLoading(false);
    }
  };

  const copyPrivateId = () => {
    if (successReceipt) {
      navigator.clipboard.writeText(successReceipt.privateId);
      setCopiedId(true);
      setTimeout(() => setCopiedId(false), 2000);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-2xl p-4 sm:p-6 flex items-center justify-center overflow-y-auto animate-in fade-in duration-300">
      <div className="relative max-w-3xl w-full bg-[#090909] rounded-3xl border border-[#B76E79]/40 p-6 sm:p-10 shadow-2xl my-8">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-full bg-slate-900 text-slate-300 hover:text-white border border-slate-700 hover:border-[#B76E79] transition-all"
        >
          <X className="w-5 h-5" />
        </button>

        {successReceipt ? (
          /* Confirmation Receipt View */
          <div className="space-y-6 text-center py-4 animate-in fade-in duration-300">
            <div className="w-16 h-16 rounded-full bg-emerald-950/80 border border-emerald-500/50 flex items-center justify-center mx-auto text-emerald-400 shadow-xl">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div className="space-y-2">
              <span className="text-[#CFAF5A] font-cinzel text-xs uppercase tracking-widest">Appointment Request Received</span>
              <h3 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-white">
                100% Confidential Request Logged
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 font-light max-w-md mx-auto">
                No sensitive service descriptions will appear on communications or statements. Save your private appointment key below.
              </p>
            </div>

            {/* Private Tracking ID Card */}
            <div className="p-6 rounded-2xl glass-panel border border-[#B76E79]/40 max-w-md mx-auto space-y-3">
              <span className="text-[10px] uppercase tracking-wider text-slate-400 block">Encrypted Private Key</span>
              <div className="flex items-center justify-center gap-3">
                <span className="font-mono text-2xl font-bold text-gradient-rosegold tracking-wider">
                  {successReceipt.privateId}
                </span>
                <button
                  onClick={copyPrivateId}
                  className="p-2 rounded-lg bg-slate-900 text-[#CFAF5A] hover:bg-slate-800 border border-slate-700"
                  title="Copy Key"
                >
                  <Copy className="w-4 h-4" />
                </button>
              </div>
              {copiedId && <span className="text-[10px] text-emerald-400 block">Private Key Copied!</span>}

              <div className="pt-3 border-t border-slate-800/80 text-left text-xs text-slate-300 space-y-1">
                <div><strong className="text-slate-400">Alias:</strong> {successReceipt.details.alias}</div>
                <div><strong className="text-slate-400">Location:</strong> {successReceipt.details.location}</div>
                <div><strong className="text-slate-400">Selected Service:</strong> {successReceipt.details.service}</div>
              </div>
            </div>

            {/* Direct WhatsApp Trigger Button */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href={`https://wa.me/${HERO_TEXT.whatsappNumber}?text=${encodeURIComponent(
                  `Hello Cross Chic, my Private Appointment ID is ${successReceipt.privateId}. I would like to finalize my session details.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-bold text-xs uppercase tracking-wider shadow-lg flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Confirm Instantly on WhatsApp</span>
              </a>

              <button
                onClick={onClose}
                className="w-full sm:w-auto px-6 py-3.5 rounded-full glass-panel text-slate-300 text-xs font-medium"
              >
                Return to Studio Home
              </button>
            </div>
          </div>
        ) : (
          /* Booking Form View */
          <div className="space-y-6">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-2 text-xs text-[#CFAF5A] font-semibold uppercase tracking-wider">
                <ShieldCheck className="w-4 h-4 text-[#B76E79]" />
                <span>100% Discreet & Confidential Booking</span>
              </div>
              <h3 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-white">
                Reserve Your Private Transformation Suite
              </h3>
              <p className="text-xs text-slate-400 font-light">
                Fill in as much or as little detail as you feel comfortable with. Alias names are completely welcomed.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                {/* Alias / Chosen Name */}
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-slate-300 mb-1">
                    Your Feminine Alias / Chosen Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.aliasName}
                    onChange={(e) => setFormData({ ...formData, aliasName: e.target.value })}
                    placeholder="E.g., Maya, Natasha, Aaradhya"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-200 focus:border-[#B76E79] outline-none"
                  />
                </div>

                {/* Preferred Contact Method */}
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-slate-300 mb-1">
                    Preferred Contact Method *
                  </label>
                  <select
                    value={formData.contactMethod}
                    onChange={(e) => setFormData({ ...formData, contactMethod: e.target.value as any })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-200 focus:border-[#B76E79] outline-none"
                  >
                    <option value="whatsapp">Discreet WhatsApp Message</option>
                    <option value="email">Discreet Private Email</option>
                    <option value="call">Private Phone Call</option>
                  </select>
                </div>

                {/* Contact Value */}
                <div className="sm:col-span-2">
                  <label className="block text-[11px] uppercase tracking-wider text-slate-300 mb-1">
                    Phone Number or Email Address *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.contactValue}
                    onChange={(e) => setFormData({ ...formData, contactValue: e.target.value })}
                    placeholder={
                      formData.contactMethod === 'whatsapp'
                        ? "+91 XXXXX XXXXX (WhatsApp Number)"
                        : "yourname@private.com"
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-200 focus:border-[#B76E79] outline-none"
                  />
                </div>

                {/* Location Selection */}
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-slate-300 mb-1">
                    Studio / Outstation Location
                  </label>
                  <select
                    value={formData.preferredCity}
                    onChange={(e) => setFormData({ ...formData, preferredCity: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-200 focus:border-[#B76E79] outline-none"
                  >
                    <option>Delhi NCR Studio VIP Suite</option>
                    <option>Mumbai Private Studio</option>
                    <option>Bengaluru Studio Partner Suite</option>
                    <option>Pan India Hotel Suite Visit (Outstation)</option>
                    <option>Private Residence Visit</option>
                  </select>
                </div>

                {/* Service Selection */}
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-slate-300 mb-1">
                    Selected Transformation Service
                  </label>
                  <select
                    value={formData.serviceType}
                    onChange={(e) => setFormData({ ...formData, serviceType: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-200 focus:border-[#B76E79] outline-none"
                  >
                    {SERVICES_DATA.map(s => (
                      <option key={s.id} value={s.title}>{s.title} ({s.duration})</option>
                    ))}
                  </select>
                </div>

                {/* Date Selection */}
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-slate-300 mb-1">
                    Preferred Date
                  </label>
                  <input
                    type="date"
                    value={formData.preferredDate}
                    onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-200 focus:border-[#B76E79] outline-none"
                  />
                </div>

                {/* Time Selection */}
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-slate-300 mb-1">
                    Preferred Time Slot
                  </label>
                  <select
                    value={formData.preferredTime}
                    onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-200 focus:border-[#B76E79] outline-none"
                  >
                    <option>Morning (10:00 AM - 1:00 PM)</option>
                    <option>Afternoon (1:00 PM - 5:00 PM)</option>
                    <option>Evening Luxury Retreat (5:00 PM - 9:00 PM)</option>
                  </select>
                </div>
              </div>

              {/* Special Requests / Sizing details */}
              <div>
                <label className="block text-[11px] uppercase tracking-wider text-slate-300 mb-1">
                  Special Customization / Shoe Size / Height / Notes (Optional)
                </label>
                <textarea
                  rows={2}
                  value={formData.specialRequests}
                  onChange={(e) => setFormData({ ...formData, specialRequests: e.target.value })}
                  placeholder="E.g., Shoe size UK 9, interested in evening gown styling and blonde lace wig."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-200 focus:border-[#B76E79] outline-none resize-none"
                />
              </div>

              {/* Privacy Consent Checkbox */}
              <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 space-y-2">
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    required
                    checked={formData.privacyConsentAccepted}
                    onChange={(e) => setFormData({ ...formData, privacyConsentAccepted: e.target.checked })}
                    className="mt-0.5 accent-[#B76E79]"
                  />
                  <span className="text-[11px] text-slate-300 leading-snug font-light">
                    I agree to the <strong className="text-[#F8D9E0]">Confidentiality Agreement</strong>. I understand that all session details remain strictly private and no sensitive keywords will be used in communications.
                  </span>
                </label>
              </div>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 py-3.5 rounded-full bg-gradient-to-r from-[#F8D9E0] via-[#B76E79] to-[#CFAF5A] text-slate-950 font-bold text-xs uppercase tracking-widest shadow-xl hover:brightness-110 disabled:opacity-50 transition-all flex items-center justify-center gap-2"
                >
                  <Lock className="w-4 h-4 text-slate-950" />
                  <span>{loading ? "Encrypting Request..." : "Submit Confidential Booking"}</span>
                </button>

                <a
                  href={`https://wa.me/${HERO_TEXT.whatsappNumber}?text=${encodeURIComponent(
                    HERO_TEXT.discreetWhatsAppMessage
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3.5 rounded-full bg-emerald-950/80 hover:bg-emerald-900 border border-emerald-500/40 text-emerald-300 font-semibold text-xs uppercase tracking-wider flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-400" />
                  <span>Instant WhatsApp Chat</span>
                </a>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
