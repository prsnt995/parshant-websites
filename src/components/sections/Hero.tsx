"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { Reveal } from "@/components/ui/Reveal";

export function Hero() {
  const { t } = useLanguage();

  return (
    <section
      id="home"
      className="bg-white border-b border-[#E5E7EB] pt-12 pb-16 md:pt-20 md:pb-24 lg:pt-24 lg:pb-28 scroll-mt-20"
    >
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Corporate Value Proposition */}
          <div className="lg:col-span-6 space-y-7">
            <Reveal>
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#3899DA]">
                <span className="w-6 h-0.5 bg-[#3899DA] rounded-full" aria-hidden="true" />
                {t.hero.eyebrow}
              </span>
            </Reveal>

            <Reveal delayMs={60}>
              <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight leading-[1.08]">
                <span className="block text-[#17212D]">{t.hero.headlineLine1}</span>
                <span className="block text-[#3899DA] mt-1">{t.hero.headlineLine2}</span>
              </h1>
            </Reveal>

            <Reveal delayMs={120}>
              <p className="text-base sm:text-lg text-[#626C78] leading-relaxed max-w-xl">
                {t.hero.description}
              </p>
            </Reveal>

            {/* Primary & Secondary CTAs */}
            <Reveal delayMs={180}>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1">
                <Link
                  href="/#our-business"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg bg-[#3899DA] text-white text-sm font-semibold hover:bg-[#2C82BC] transition-colors shadow-xs"
                >
                  <span>{t.hero.primaryCta}</span>
                  <ArrowRight size={16} />
                </Link>
                <Link
                  href="/#contact"
                  className="inline-flex items-center justify-center px-7 py-3.5 rounded-lg bg-white text-[#3899DA] border border-[#3899DA] text-sm font-semibold hover:bg-[#3899DA]/6 transition-colors"
                >
                  {t.hero.secondaryCta}
                </Link>
              </div>
            </Reveal>

            {/* Three Countries Corridor Strip */}
            <Reveal delayMs={240}>
              <div className="pt-4 border-t border-[#E5E7EB]">
                <p className="text-[11px] font-semibold uppercase tracking-widest text-[#626C78] mb-3">
                  {t.hero.corridorLabel}
                </p>
                <div className="flex flex-wrap items-center gap-y-2 text-sm font-semibold text-[#17212D]">
                  {t.hero.countries.map((country, idx) => (
                    <div key={country.name} className="flex items-center">
                      <Link
                        href="/#global-network"
                        className="inline-flex items-center gap-2 hover:text-[#3899DA] transition-colors"
                      >
                        <span className="text-base" aria-hidden="true">
                          {country.flag}
                        </span>
                        <span>{country.name}</span>
                      </Link>
                      {idx < t.hero.countries.length - 1 && (
                        <span
                          aria-hidden="true"
                          className="mx-3.5 text-[#E5E7EB] font-light select-none"
                        >
                          |
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Column: Editorial Global Trade Photography Grid */}
          <div className="lg:col-span-6">
            <Reveal delayMs={120}>
              <div className="grid grid-cols-12 gap-4">
                {/* Main Feature Photo: International Shipping Port & Cargo Containers */}
                <div className="col-span-12 relative aspect-[16/10] rounded-2xl overflow-hidden border border-[#E5E7EB] bg-white shadow-xs group">
                  <Image
                    src="https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?auto=format&fit=crop&w=1400&q=85"
                    alt="International shipping port and cargo containers representing global maritime commerce"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover group-hover:scale-[1.02] transition-transform duration-700 ease-out"
                  />
                </div>

                {/* Supporting Left Photo: Modern Business Infrastructure */}
                <div className="col-span-6 relative aspect-[4/3] rounded-2xl overflow-hidden border border-[#E5E7EB] bg-white shadow-xs group">
                  <Image
                    src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=80"
                    alt="Modern glass corporate infrastructure and international business architecture"
                    fill
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    className="object-cover group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                  />
                </div>

                {/* Supporting Right Photo: Global Logistics & Apparel Commerce */}
                <div className="col-span-6 relative aspect-[4/3] rounded-2xl overflow-hidden border border-[#E5E7EB] bg-white shadow-xs group">
                  <Image
                    src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=900&q=80"
                    alt="Global commerce logistics warehouse and international freight distribution"
                    fill
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    className="object-cover group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
