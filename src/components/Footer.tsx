import { Instagram, Facebook, MessageCircle, Phone, MapPin, Sparkles, ArrowRight, ShieldCheck } from 'lucide-react';
import { CATEGORIES } from '../data/products';
import { STORE_CONFIG } from '../config/store';
import { AppView } from '../types/store';
import { buildWhatsAppUrl } from '../utils/commerce';

interface FooterProps {
  onNavigate: (view: AppView) => void;
  onJumpContact: () => void;
}

export function Footer({ onNavigate, onJumpContact }: FooterProps) {
  const whatsappUrl = buildWhatsAppUrl(
    STORE_CONFIG.whatsappNumber,
    "Hello DIMS GADGETS, I have a question about your products."
  );

  return (
    <footer className="bg-[#0B0B0E] text-white border-t-2 border-[#FF7900]/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                onNavigate({ page: 'home' });
              }}
              aria-label="DIMS GADGETS Home"
              className="inline-flex items-center px-3.5 py-2 rounded-2xl bg-white shadow-sm group"
            >
              <img
                src={STORE_CONFIG.logoUrl}
                alt="DIMS GADGETS"
                className="h-11 sm:h-12 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
              />
            </a>

            <div>
              <p className="text-sm font-bold text-[#FF8C24] tracking-wide">{STORE_CONFIG.tagline}</p>
              <p className="mt-1 text-xs font-mono font-bold tracking-widest text-neutral-400">
                {STORE_CONFIG.valuePillars.join('  |  ')}
              </p>
            </div>

            <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed max-w-sm">
              Your premier Nigerian tech retailer for verified smartphones, MacBook workstations, GaN fast charging, and studio-grade acoustics.
            </p>

            <div className="pt-2 flex items-center gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Contact on WhatsApp"
                className="w-10 h-10 rounded-xl bg-white/[0.08] hover:bg-[#FF7900] border border-white/15 hover:border-[#FF7900] inline-flex items-center justify-center text-white transition-all"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              <a
                href={STORE_CONFIG.socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 rounded-xl bg-white/[0.08] hover:bg-[#FF7900] border border-white/15 hover:border-[#FF7900] inline-flex items-center justify-center text-white transition-all"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={STORE_CONFIG.socialLinks.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-10 h-10 rounded-xl bg-white/[0.08] hover:bg-[#FF7900] border border-white/15 hover:border-[#FF7900] inline-flex items-center justify-center text-white transition-all"
              >
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-bold text-white uppercase tracking-wider mb-5">
              Quick Links
            </h3>
            <ul className="space-y-3 text-xs sm:text-sm font-medium text-neutral-300">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'home' })}
                  className="hover:text-[#FF7900] transition-colors"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'shop', category: 'all' })}
                  className="hover:text-[#FF7900] transition-colors"
                >
                  Shop Catalog
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'shop', category: 'all', dealsOnly: true })}
                  className="hover:text-[#FF7900] transition-colors flex items-center gap-1.5"
                >
                  <span>Special Offers</span>
                  <span className="px-1.5 py-0.5 rounded text-[10px] bg-[#FF7900]/20 text-[#FF9020] font-bold">
                    Deals
                  </span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onJumpContact}
                  className="hover:text-[#FF7900] transition-colors"
                >
                  Contact &amp; Concierge
                </button>
              </li>
              <li className="pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'admin' })}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.08] hover:bg-[#FF7900] text-[#FF9020] hover:text-white border border-[#FF7900]/40 transition-all font-mono text-xs font-bold"
                >
                  <Sparkles className="w-3 h-3" />
                  <span>Admin Upload</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold text-white uppercase tracking-wider mb-5">
              Hardware Categories
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm font-medium text-neutral-300">
              {CATEGORIES.map((category) => (
                <li key={category.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate({ page: 'shop', category: category.id })}
                    className="hover:text-[#FF7900] transition-colors flex items-center justify-between w-full group text-left"
                  >
                    <span>{category.name}</span>
                    <ArrowRight className="w-3 h-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-[#FF7900]" />
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-display text-sm font-bold text-white uppercase tracking-wider mb-5">
              Direct Contact
            </h3>
            <div className="p-4 rounded-xl bg-white/[0.06] border border-white/12 space-y-3 text-xs sm:text-sm">
              <div className="flex items-start gap-3 text-neutral-300">
                <Phone className="w-4 h-4 mt-0.5 text-[#FF7900] shrink-0" />
                <div>
                  <p className="text-[11px] text-neutral-400">Call / WhatsApp</p>
                  <a
                    href={`tel:+${STORE_CONFIG.whatsappNumber}`}
                    className="font-bold text-white hover:text-[#FF7900] transition-colors tabular-nums"
                  >
                    {STORE_CONFIG.displayPhone}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3 text-neutral-300 pt-2 border-t border-white/10">
                <MapPin className="w-4 h-4 mt-0.5 text-[#FF7900] shrink-0" />
                <div>
                  <p className="text-[11px] text-neutral-400">Location</p>
                  <span className="text-white font-medium">{STORE_CONFIG.location}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 text-[11px] text-neutral-200 bg-[#FF7900]/15 border border-[#FF7900]/30 rounded-lg p-2.5">
              <ShieldCheck className="w-4 h-4 text-[#FF8C24] shrink-0" />
              <span>Full warranty verification on all shipments</span>
            </div>
          </div>
        </div>

        {/* Bottom copyright & tagline */}
        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-400 font-mono">
          <p>&copy; {new Date().getFullYear()} {STORE_CONFIG.brandName}. All rights reserved.</p>
          <div className="flex items-center gap-4 text-neutral-300">
            <span className="text-[#FF8C24] font-sans font-bold">{STORE_CONFIG.tagline}</span>
            <span>·</span>
            <span>Nigeria (₦ NGN)</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
