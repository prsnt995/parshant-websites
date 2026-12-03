"use client";

import { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import {
  InteractiveWorldMap,
  NetworkCountryId,
} from "@/components/ui/InteractiveWorldMap";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowUpRight } from "lucide-react";

export function GlobalNetwork() {
  const { t } = useLanguage();
  const [activeCountry, setActiveCountry] = useState<NetworkCountryId>("korea");

  const countryLabels: Record<NetworkCountryId, string> = {
    india: "India",
    china: "China",
    korea: "South Korea",
  };

  return (
    <section
      id="global-network"
      className="section-padding bg-white border-b border-[#E5E7EB] scroll-mt-20"
    >
      <div className="container">
        <Reveal>
          <div className="max-w-3xl mb-12">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.15em] text-[#3899DA] mb-3">
              {t.globalNetwork.eyebrow}
            </span>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-[#17212D] mb-4">
              {t.globalNetwork.title}
            </h2>
            <p className="text-base sm:text-lg text-[#626C78] leading-relaxed">
              {t.globalNetwork.subtitle}
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Interactive World Map */}
          <div className="lg:col-span-7">
            <Reveal>
              <InteractiveWorldMap
                activeCountry={activeCountry}
                onSelectCountry={setActiveCountry}
                countryLabels={countryLabels}
              />
            </Reveal>
          </div>

          {/* 3 Country Focus Cards */}
          <div className="lg:col-span-5 space-y-4">
            {t.globalNetwork.countries.map((country, idx) => {
              const id = country.id as NetworkCountryId;
              const isSelected = activeCountry === id;

              return (
                <Reveal key={country.id} delayMs={idx * 70}>
                  <button
                    type="button"
                    onClick={() => setActiveCountry(id)}
                    onMouseEnter={() => setActiveCountry(id)}
                    className={`w-full text-left p-6 rounded-2xl bg-white border transition-all duration-200 cursor-pointer ${
                      isSelected
                        ? "border-[#3899DA] shadow-sm ring-1 ring-[#3899DA]/20"
                        : "border-[#E5E7EB] hover:border-[#3899DA]"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-4 mb-2">
                      <div className="flex items-center gap-2.5">
                        <span className="text-xl" aria-hidden="true">
                          {country.flag}
                        </span>
                        <h3 className="text-lg font-bold text-[#17212D]">
                          {country.name}
                        </h3>
                      </div>
                      <ArrowUpRight
                        size={17}
                        className={`shrink-0 transition-colors ${
                          isSelected ? "text-[#3899DA]" : "text-[#626C78]"
                        }`}
                      />
                    </div>

                    <p className="text-sm font-semibold text-[#3899DA] mb-1.5">
                      {country.focus}
                    </p>
                    <p className="text-xs sm:text-sm text-[#626C78] leading-relaxed">
                      {country.detail}
                    </p>
                  </button>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
