import { useState } from 'react';
import { BUSINESS_INFO, SERVICES, buildWhatsAppUrl } from '../data/siteData';
import { IconWhatsApp, IconClose, IconPhone, IconArrowRight } from './PremiumIcons';

export default function FloatingWhatsApp() {
  const [open, setOpen] = useState(false);
  const [carModel, setCarModel] = useState('');
  const [selectedService, setSelectedService] = useState('car detailing');

  const customMessage = `Hi Shine Star Hand Car Wash, I would like to enquire about your ${selectedService} services. My car model is ${
    carModel.trim() ? carModel.trim() : '______'
  }.`;

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-50 flex flex-col items-end gap-3">
      {open && (
        <div className="w-[calc(100vw-2rem)] max-w-[340px] bg-[#181725] border border-white/15 rounded-2xl shadow-2xl overflow-hidden text-white">
          <div className="bg-[#EE3131] px-4 py-3.5 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-white/15 flex items-center justify-center">
                <IconWhatsApp className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-[15px] font-semibold leading-tight">Shine Star WhatsApp</p>
                <p className="text-[11px] text-white/85">Instant Price &amp; Service Enquiry</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close WhatsApp widget"
              className="p-1.5 rounded-lg hover:bg-black/20 transition-colors cursor-pointer"
            >
              <IconClose className="w-4 h-4" />
            </button>
          </div>

          <div className="p-4 space-y-3.5">
            <p className="text-xs text-[#D1D1D3] leading-relaxed">
              Send us your car model on WhatsApp and we&apos;ll reply with an exact price for your
              vehicle.
            </p>

            <div>
              <label className="block text-[11px] font-medium uppercase tracking-wider text-[#9B9CA4] mb-1.5">
                Select Service
              </label>
              <select
                value={selectedService}
                onChange={(e) => setSelectedService(e.target.value)}
                className="w-full bg-[#2B283B] border border-white/15 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-[#EE3131]"
              >
                <option value="car detailing">General Enquiry</option>
                {SERVICES.map((s) => (
                  <option key={s.id} value={`${s.name} (${s.priceDisplay})`}>
                    {s.name} — {s.priceDisplay}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-medium uppercase tracking-wider text-[#9B9CA4] mb-1.5">
                Your Car Model (Optional)
              </label>
              <input
                type="text"
                value={carModel}
                onChange={(e) => setCarModel(e.target.value)}
                placeholder="e.g. VW Golf, Range Rover, BMW X5"
                className="w-full bg-[#2B283B] border border-white/15 rounded-lg px-3 py-2 text-xs text-white placeholder:text-[#9B9CA4] focus:outline-none focus:border-[#EE3131]"
              />
            </div>

            <div className="flex items-center gap-2 pt-1">
              <a
                href={buildWhatsAppUrl(customMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1ebe5b] text-black font-semibold text-xs py-2.5 px-4 rounded-lg transition-colors"
              >
                <span>Start WhatsApp Chat</span>
                <IconArrowRight className="w-3.5 h-3.5" />
              </a>
              <a
                href={BUSINESS_INFO.phoneHref}
                aria-label="Call Shine Star Hand Car Wash"
                className="inline-flex items-center justify-center p-2.5 rounded-lg bg-white/10 hover:bg-white/15 text-white border border-white/10 transition-colors"
              >
                <IconPhone className="w-4 h-4 text-[#EE3131]" />
              </a>
            </div>
          </div>
        </div>
      )}

      <div className="flex items-center gap-2.5">
        {!open && (
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 bg-[#181725]/95 backdrop-blur-md border border-white/15 text-white text-xs font-medium px-3.5 py-2 rounded-full shadow-xl hover:border-[#EE3131]/60 transition-colors"
          >
            <span className="w-2 h-2 rounded-full bg-[#25D366] animate-pulse" />
            <span>WhatsApp Quote</span>
          </a>
        )}
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Open WhatsApp enquiry menu"
          className="whatsapp-pulse w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-[#25D366] hover:bg-[#1ebe5b] text-black flex items-center justify-center shadow-2xl transition-transform hover:scale-105 cursor-pointer"
        >
          {open ? <IconClose className="w-6 h-6" /> : <IconWhatsApp className="w-7 h-7" />}
        </button>
      </div>
    </div>
  );
}
