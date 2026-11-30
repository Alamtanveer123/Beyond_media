
import React from 'react';

const clientLogos = [
  { name: 'Surya Living', src: '/images/client-logos/surya-living.png', position: 'object-center' },
  { name: 'Masaladani', src: '/images/client-logos/masaladani.png', position: 'object-center' },
  { name: 'Ramaiah University', src: '/images/client-logos/ramaiah-university.webp', position: 'object-[left_top]' },
  { name: 'Surya Lights', src: '/images/client-logos/surya-lights.webp', position: 'object-[80%_top]' },
];

export const ClientMarquee: React.FC = () => {
  const repeatedLogos = [...clientLogos, ...clientLogos];

  return (
    <section
      className="relative overflow-hidden border-y border-white/10 bg-[#0b0b0b] py-5 sm:py-7"
      aria-label="Selected client work"
    >
      <div className="mx-auto mb-4 flex max-w-7xl items-center gap-3 px-4 sm:px-6 lg:px-8">
        <span className="h-px w-8 bg-brand-red" />
        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-400">
          Selected brand work
        </p>
      </div>

      <div className="client-marquee" aria-label="Client logos scrolling continuously">
        <div className="client-marquee__track">
          {repeatedLogos.map((logo, index) => (
            <div
              className="client-marquee__item"
              key={`${logo.name}-${index}`}
              aria-hidden={index >= clientLogos.length}
            >
              <img
                src={logo.src}
                alt={index < clientLogos.length ? logo.name : ''}
                className={`h-full w-full ${logo.position}`}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
