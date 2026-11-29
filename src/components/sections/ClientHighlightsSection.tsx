import React from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  ArrowUpRight,
  ExternalLink,
  Bookmark,
  PlusCircle,
  Instagram,
  MapPin
} from 'lucide-react';
import { SectionHeading } from '../common/SectionHeading';
import { clientHighlights, agencyConfig } from '../../data/agencyData';

interface ClientHighlightsSectionProps {
  onOpenConsultation: () => void;
}

export const ClientHighlightsSection: React.FC<ClientHighlightsSectionProps> = ({
  onOpenConsultation,
}) => {
  return (
    <section id="highlights" className="py-20 sm:py-28 bg-[#080808] relative overflow-hidden border-t border-[#181818]">
      {/* Background glow */}
      <div className="absolute top-1/2 right-1/4 w-80 h-80 bg-brand-gold/10 blur-[130px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          badge="Featured References & Project Highlights"
          badgeColor="gold"
          title="Curated Brand Showcases &"
          highlightText="Instagram Highlights."
          subtitle="Verified campaign references from Beyond Media 360's official Instagram profile stories and highlight reels, alongside open partnership slots for upcoming businesses."
        />

        {/* Highlights Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 mb-14">
          {clientHighlights.map((client, idx) => {
            const isDPS = client.name.toLowerCase().includes('dps');

            return (
              <motion.div
                key={client.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className={`relative rounded-3xl p-6 sm:p-8 bg-[#121212] border transition-all flex flex-col justify-between group shadow-xl ${
                  isDPS
                    ? 'border-brand-gold/40 shadow-gold-glow/20'
                    : 'border-[#242424] hover:border-brand-gold/30'
                }`}
              >
                <div>
                  {/* Header */}
                  <div className="flex items-center justify-between mb-5">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border ${client.badgeColor}`}>
                      {client.status}
                    </span>

                    <span className="text-[11px] font-semibold text-neutral-400">
                      {client.category}
                    </span>
                  </div>

                  {/* Name / Brand Title & Uniform Logo Container */}
                  <div className="flex items-center gap-3.5 mb-3">
                    <div className="w-14 h-14 rounded-2xl bg-[#161616] border border-[#2a2a2a] p-2 flex items-center justify-center shrink-0 group-hover:border-brand-gold/50 transition-colors">
                      {client.logoUrl ? (
                        <img
                          src={client.logoUrl}
                          alt={client.name}
                          className="w-full h-full object-contain"
                        />
                      ) : (
                        <span className="font-display font-black text-lg text-white">
                          {client.name.substring(0, 2).toUpperCase()}
                        </span>
                      )}
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <h3 className="font-display font-extrabold text-xl text-white truncate">
                          {client.name}
                        </h3>
                        {isDPS && (
                          <span className="px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider bg-brand-gold/15 text-brand-gold border border-brand-gold/30 whitespace-nowrap">
                            Main Profile
                          </span>
                        )}
                      </div>

                      {client.location && (
                        <div className="flex items-center gap-1 text-[11px] text-neutral-400 mt-0.5">
                          <MapPin className="w-3 h-3 text-neutral-500 shrink-0" />
                          <span className="truncate">{client.location}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  <p className="text-neutral-300 text-xs sm:text-sm leading-relaxed mb-6 mt-3">
                    {client.summary}
                  </p>

                  {/* Deliverables tags */}
                  <div className="space-y-2 mb-6 pt-4 border-t border-[#202020]">
                    <span className="text-[10px] uppercase font-bold tracking-wider text-neutral-400 block mb-2">
                      Scope & Assets
                    </span>
                    {client.deliverables.map((item, dIdx) => (
                      <div key={dIdx} className="flex items-center gap-2 text-xs text-neutral-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-brand-gold shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Action */}
                <div className="pt-4 border-t border-[#202020]">
                  {client.id === 'client-placeholder-1' ? (
                    <button
                      onClick={onOpenConsultation}
                      className="w-full py-2.5 px-4 rounded-xl bg-brand-gold hover:bg-brand-gold-light text-black text-xs font-bold tracking-wide transition-colors flex items-center justify-center gap-1.5 shadow-gold-glow"
                    >
                      <PlusCircle className="w-4 h-4" />
                      <span>Claim Client Slot</span>
                    </button>
                  ) : (
                    <a
                      href={agencyConfig.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-2.5 px-4 rounded-xl bg-surface-light hover:bg-[#202020] border border-[#2a2a2a] text-xs font-semibold text-white transition-colors flex items-center justify-center gap-1.5"
                    >
                      <Instagram className="w-3.5 h-3.5 text-brand-red" />
                      <span>View Highlight on Instagram</span>
                      <ExternalLink className="w-3 h-3 text-neutral-400" />
                    </a>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Authentic Agency Assurance Box */}
        <div className="p-6 rounded-3xl bg-[#0e0e0e] border border-[#202020] flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <h4 className="text-base font-bold text-white flex items-center justify-center md:justify-start gap-2">
              <Bookmark className="w-4 h-4 text-brand-gold" />
              Verified Client Integrity Policy
            </h4>
            <p className="text-xs text-neutral-400 max-w-2xl">
              Beyond Media 360 strictly adheres to truthful representation. Every project featured is either verified directly from our public Instagram profile highlights (@beyondmedia.inn) or clearly demarcated as internal agency concept work.
            </p>
          </div>

          <button
            onClick={onOpenConsultation}
            className="px-6 py-3 rounded-xl bg-brand-red hover:bg-brand-red-hover text-white text-xs font-bold tracking-wider uppercase shadow-red-glow shrink-0 transition-all flex items-center gap-2"
          >
            <span>LET'S BUILD</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
