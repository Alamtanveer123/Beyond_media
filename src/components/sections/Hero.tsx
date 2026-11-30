import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  ChevronRight,
  Flame,
  Rocket,
  Store,
  UtensilsCrossed,
  Building2,
  GraduationCap,
  ShoppingBag,
  TrendingUp,
  Instagram
} from 'lucide-react';
import { agencyConfig, agencyStats, targetAudiences } from '../../data/agencyData';

interface HeroProps {
  onExploreServices: () => void;
  onOpenConsultation: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreServices, onOpenConsultation }) => {
  const [selectedAudience, setSelectedAudience] = useState(targetAudiences[0]);

  const audienceIcons: Record<string, React.ReactNode> = {
    Rocket: <Rocket className="w-4 h-4" />,
    Store: <Store className="w-4 h-4" />,
    UtensilsCrossed: <UtensilsCrossed className="w-4 h-4" />,
    Building2: <Building2 className="w-4 h-4" />,
    GraduationCap: <GraduationCap className="w-4 h-4" />,
    ShoppingBag: <ShoppingBag className="w-4 h-4" />,
    Sparkles: <Sparkles className="w-4 h-4" />,
    TrendingUp: <TrendingUp className="w-4 h-4" />,
  };

  return (
    <section className="relative min-h-screen pt-28 pb-20 flex flex-col justify-center overflow-hidden bg-[#080808]">
      {/* Dynamic Background Atmosphere */}
      <div className="absolute inset-0 bg-grid-pattern opacity-25 pointer-events-none" />

      {/* Top subtle red glow orb */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] sm:w-[750px] h-[350px] bg-gradient-to-tr from-brand-red/20 via-brand-red/10 to-transparent blur-[120px] rounded-full pointer-events-none" />

      {/* Gold accent ambient glow */}
      <div className="absolute top-1/3 right-10 w-72 h-72 bg-brand-gold/10 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        {/* Top Tag & Official Bio */}
        <div className="flex flex-col items-center text-center mb-6">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-surface-light border border-[#262626] backdrop-blur-xl shadow-lg mb-4"
          >
            <span className="w-2 h-2 rounded-full bg-brand-red animate-ping" />
            <span className="text-xs font-bold uppercase tracking-widest text-brand-red">
              Official Agency
            </span>
            <span className="text-neutral-500">•</span>
            <a
              href={agencyConfig.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-semibold text-neutral-300 hover:text-white transition-colors flex items-center gap-1"
            >
              <Instagram className="w-3.5 h-3.5 text-brand-gold" />
              {agencyConfig.instagramHandle}
            </a>
          </motion.div>

          {/* Sub bio badge */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-xs sm:text-sm font-semibold tracking-widest text-neutral-400 uppercase"
          >
            {agencyConfig.bio}
          </motion.div>
        </div>

        {/* Central Kinetic Headline */}
        <div className="text-center max-w-7xl mx-auto">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="font-display font-black text-[14px] sm:text-2xl md:text-[2.05rem] lg:text-[2.65rem] xl:text-[3.45rem] text-white tracking-tight leading-[1.1] whitespace-nowrap"
          >
            Helping Brands{' '}
            <span className="relative inline-block mt-1 sm:mt-0">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-red via-red-500 to-brand-gold">
                Go Beyond.
              </span>
              {/* Subtle underline stroke accent */}
              <motion.span
                initial={{ width: 0 }}
                animate={{ width: '100%' }}
                transition={{ duration: 1, delay: 0.8 }}
                className="absolute -bottom-1 sm:-bottom-2 left-0 h-1 sm:h-1.5 bg-gradient-to-r from-brand-red to-brand-gold rounded-full"
              />
            </span>
          </motion.h1>

          {/* Supporting Headline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-6 sm:mt-8 text-base sm:text-lg md:text-xl text-neutral-300 font-normal max-w-3xl mx-auto leading-relaxed"
          >
            {agencyConfig.subTagline}
          </motion.p>

          {/* Primary CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-5"
          >
            <button
              onClick={onOpenConsultation}
              className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-brand-red hover:bg-brand-red-hover text-white text-base font-extrabold tracking-wide flex items-center justify-center gap-2.5 shadow-red-glow hover:shadow-red-glow-lg transition-all duration-300 group uppercase"
            >
              <span>Let's Build</span>
              <img src="/images/beyond-media-monogram.png" alt="" aria-hidden="true" className="h-5 w-5 object-contain transition-transform group-hover:scale-110" />
            </button>

            <button
              onClick={onExploreServices}
              className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-[#141414] hover:bg-[#1a1a1a] border border-[#2b2b2b] hover:border-brand-gold/60 text-white text-base font-bold tracking-wide flex items-center justify-center gap-2.5 transition-all duration-300 group"
            >
              <Sparkles className="w-4 h-4 text-brand-gold group-hover:rotate-12 transition-transform" />
              <span>Explore Services</span>
            </button>
          </motion.div>
        </div>

        {/* Dynamic Logo Animation Showcase */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.6 }}
          className="my-12 sm:my-16 max-w-3xl mx-auto"
        >
          <div className="relative p-5 sm:p-7 rounded-3xl bg-surface/80 border border-surface-border shadow-2xl backdrop-blur-xl overflow-hidden">
            <div className="flex flex-col items-start sm:flex-row sm:items-center">
              <div className="flex w-full min-w-0 items-center gap-3 sm:gap-4">
              <div className="relative w-20 h-14 sm:w-24 sm:h-16 rounded-2xl bg-[#080808] border border-brand-gold/40 p-2 shadow-gold-glow/20 flex items-center justify-center shrink-0">
                <img
                  src="/images/beyond-media-monogram.png"
                  alt="Beyond Media monogram"
                  className="h-full w-auto object-contain drop-shadow-[0_0_10px_rgba(197,164,77,0.4)]"
                />
              </div>

                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="text-base sm:text-xl font-display font-extrabold text-white whitespace-nowrap">
                      BEYOND MEDIA
                    </h3>
                  </div>
                  <p className="text-[11px] sm:text-sm text-neutral-400 mt-1">
                    Full-Service Digital Marketing Agency • Branding • Content • Performance Marketing
                  </p>
                  <div className="mt-2 flex flex-wrap items-center gap-2">
                    <span className="px-2 py-1 sm:px-2.5 rounded text-[9px] sm:text-[10px] font-bold uppercase tracking-wider bg-brand-gold/15 text-brand-gold border border-brand-gold/30 whitespace-nowrap">
                      Official Identity
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-2 py-1 sm:px-3 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[10px] sm:text-xs font-semibold whitespace-nowrap">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shrink-0" />
                      <span>Accepting New Clients</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Agency Key Stats Counter */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 max-w-5xl mx-auto mb-16">
          {agencyStats.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="p-5 rounded-2xl bg-surface/60 border border-surface-border text-center backdrop-blur-md hover:border-brand-red/40 transition-colors"
            >
              <div className="font-display font-black text-3xl sm:text-4xl text-white">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-neutral-200">
                  {stat.value}
                </span>
              </div>
              <div className="text-xs sm:text-sm font-bold text-brand-red mt-1">
                {stat.label}
              </div>
              <div className="text-[11px] text-neutral-400 mt-0.5">
                {stat.subtext}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Interactive Target Audience Playbook Selector */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-5xl mx-auto p-6 sm:p-8 rounded-3xl bg-[#0e0e0e] border border-[#222222] shadow-2xl"
        >
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-red mb-1">
                <Flame className="w-4 h-4" />
                Tailored Solutions For Your Industry
              </div>
              <h3 className="text-lg sm:text-xl font-display font-bold text-white">
                How Beyond Media Scales Your Specific Business:
              </h3>
            </div>
            <span className="text-xs text-neutral-400">
              Select your category below:
            </span>
          </div>

          {/* Audience Filter Pills */}
          <div className="flex flex-wrap gap-2 mb-6">
            {targetAudiences.map((aud) => {
              const isSelected = selectedAudience.id === aud.id;
              return (
                <button
                  key={aud.id}
                  onClick={() => setSelectedAudience(aud)}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all ${
                    isSelected
                      ? 'bg-brand-red text-white shadow-red-glow'
                      : 'bg-[#181818] text-neutral-300 hover:text-white hover:bg-[#222222] border border-[#262626]'
                  }`}
                >
                  {audienceIcons[aud.icon]}
                  <span>{aud.title.split('&')[0]}</span>
                </button>
              );
            })}
          </div>

          {/* Selected Audience Playbook Card */}
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedAudience.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="p-5 rounded-2xl bg-[#141414] border border-[#262626] grid grid-cols-1 md:grid-cols-3 gap-5 items-center"
            >
              <div className="md:col-span-2 space-y-2">
                <div className="flex items-center gap-2">
                  <span className="p-2 rounded-lg bg-brand-red/10 text-brand-red">
                    {audienceIcons[selectedAudience.icon]}
                  </span>
                  <h4 className="text-base font-bold text-white">
                    {selectedAudience.title}
                  </h4>
                </div>
                <p className="text-xs sm:text-sm text-neutral-400">
                  <span className="text-red-400 font-semibold">Common Bottleneck: </span>
                  {selectedAudience.painPoint}
                </p>
                <p className="text-xs sm:text-sm text-neutral-200">
                  <span className="text-brand-gold font-semibold">Our Strategy: </span>
                  {selectedAudience.solution}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#1b1b1b] border border-[#2a2a2a] text-center md:text-left flex flex-col justify-between">
                <div>
                  <span className="text-[10px] uppercase font-bold tracking-wider text-neutral-400">
                    Recommended Package
                  </span>
                  <div className="text-sm font-bold text-white mt-1 mb-3">
                    {selectedAudience.recommendedService}
                  </div>
                </div>
                <button
                  onClick={onOpenConsultation}
                  className="w-full py-2 px-3 rounded-lg bg-brand-red/20 border border-brand-red/40 text-brand-red hover:bg-brand-red hover:text-white text-xs font-bold transition-all flex items-center justify-center gap-1.5"
                >
                  <span>Inquire For This Playbook</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};
