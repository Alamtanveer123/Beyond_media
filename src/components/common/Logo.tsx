import React from 'react';
import { motion } from 'framer-motion';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
}

export const Logo: React.FC<LogoProps> = ({
  className = '',
  size = 'md',
  showText = true
}) => {
  const sizeMap = {
    sm: {
      img: 'h-6 sm:h-7',
      text: 'text-sm sm:text-base',
      badge: 'text-[9px] px-1 py-0.2',
      sub: 'text-[8px] sm:text-[9px]'
    },
    md: {
      img: 'h-7 sm:h-8 md:h-9',
      text: 'text-base sm:text-lg md:text-xl',
      badge: 'text-[10px] px-1.5 py-0.5',
      sub: 'text-[9px] sm:text-[10px]'
    },
    lg: {
      img: 'h-10 sm:h-12',
      text: 'text-xl sm:text-2xl',
      badge: 'text-xs px-2 py-0.5',
      sub: 'text-[10px] sm:text-xs'
    },
    xl: {
      img: 'h-14 sm:h-16',
      text: 'text-2xl sm:text-3xl',
      badge: 'text-sm px-2.5 py-1',
      sub: 'text-xs sm:text-sm'
    },
  };

  const currentSize = sizeMap[size];

  return (
    <a href="#" className={`inline-flex items-center gap-2.5 sm:gap-3 group select-none text-left ${className}`}>
      {/* Original Golden BM Monogram Logo provided by the client */}
      <motion.div
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.96 }}
        className="relative shrink-0 flex items-center justify-center transition-transform duration-300"
      >
        <img
          src="/images/beyond-media-monogram.png"
          alt="Beyond Media 360 Golden Monogram"
          className={`${currentSize.img} w-auto object-contain drop-shadow-[0_0_12px_rgba(197,164,77,0.35)] group-hover:drop-shadow-[0_0_16px_rgba(229,9,32,0.4)] transition-all duration-300`}
          loading="eager"
        />
      </motion.div>

      {/* Brand Logotype Typography: BEYOND MEDIA 360 */}
      {showText && (
        <div className="flex flex-col justify-center">
          <div className="flex items-center gap-1 sm:gap-1.5 leading-none">
            <span className={`font-display font-extrabold tracking-wider text-white ${currentSize.text}`}>
              BEYOND
            </span>
            <span className={`font-display font-extrabold tracking-wider text-white ${currentSize.text}`}>
              MEDIA
            </span>
            {/* Clean typographic 360 badge/element */}
            <span className={`font-display font-black tracking-tight text-brand-red ml-0.5 drop-shadow-[0_0_10px_rgba(229,9,32,0.4)] ${currentSize.text}`}>
              360
            </span>
          </div>

          <span className={`font-sans tracking-[0.18em] sm:tracking-[0.22em] text-neutral-400 uppercase font-semibold ${currentSize.sub} mt-0.5 sm:mt-1 group-hover:text-brand-gold transition-colors duration-300 whitespace-nowrap`}>
            Full-Service Digital Marketing Agency
          </span>
        </div>
      )}
    </a>
  );
};
