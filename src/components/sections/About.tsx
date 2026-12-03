"use client";

import { siteConfig } from "@/config/site";
import { useLanguage } from "@/context/LanguageContext";
import { Reveal } from "@/components/ui/Reveal";
import Link from "next/link";
import { ArrowRight, Globe2, Handshake, Layers, Sparkles } from "lucide-react";

const pillars = [
  {
    title: "International Trade",
    desc: "Cross-border apparel and textile trade linking manufacturing hubs with international retail demand.",
    icon: Globe2,
  },
  {
    title: "Fashion Innovation",
    desc: "Modern apparel collections, brand curation, and consumer-focused retail platforms.",
    icon: Sparkles,
  },
  {
    title: "Technology & Digital",
    desc: "Custom AI models, web ecosystems, and mobile software built for scalable modern commerce.",
    icon: Layers,
  },
  {
    title: "Sustainable Partnerships",
    desc: "Long-term supplier, manufacturer, and B2B alliances built on transparency and shared growth.",
    icon: Handshake,
  },
];

export function About() {
  const { t } = useLanguage();

  return (
    <section
      id="about"
      className="section-padding bg-white border-b border-[#E5E7EB] scroll-mt-20"
    >
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Vision Statement & Leadership */}
          <div className="lg:col-span-6 space-y-7">
            <Reveal>
              <div>
                <span className="inline-block text-xs font-bold uppercase tracking-[0.15em] text-[#3899DA] mb-3">
                  {t.about.eyebrow}
                </span>
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-[#17212D] mb-5">
                  {t.about.title}
                </h2>
                <p className="text-base sm:text-lg text-[#626C78] leading-relaxed">
                  {t.about.description}
                </p>
              </div>
            </Reveal>

            {/* Verified Leadership Card */}
            <Reveal delayMs={80}>
              <div className="bg-white border border-[#E5E7EB] rounded-2xl p-5 flex items-center gap-4 max-w-md">
                <div className="w-12 h-12 rounded-full bg-[#3899DA] text-white flex items-center justify-center font-bold text-lg shrink-0">
                  P
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-0.5">
                    <h3 className="font-bold text-base text-[#17212D]">
                      {siteConfig.founder}
                    </h3>
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-white text-[#3899DA] border border-[#3899DA]/35 uppercase tracking-wider">
                      Leadership
                    </span>
                  </div>
                  <p className="text-xs font-semibold text-[#626C78]">
                    {siteConfig.role}
                  </p>
                  <p className="text-xs text-[#626C78] mt-0.5">{siteConfig.name}</p>
                </div>
              </div>
            </Reveal>

            <Reveal delayMs={140}>
              <div>
                <Link
                  href="/#contact"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#3899DA] text-white text-sm font-semibold hover:bg-[#2C82BC] transition-colors shadow-xs"
                >
                  <span>{t.about.cta}</span>
                  <ArrowRight size={16} />
                </Link>
              </div>
            </Reveal>
          </div>

          {/* Right Column: 4 Strategic Pillars */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {pillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <Reveal key={pillar.title} delayMs={idx * 70}>
                  <div className="h-full bg-white border border-[#E5E7EB] rounded-2xl p-6 hover:border-[#3899DA] transition-colors group">
                    <div className="w-10 h-10 rounded-xl border border-[#E5E7EB] bg-white flex items-center justify-center text-[#3899DA] mb-4 group-hover:border-[#3899DA] transition-colors">
                      <Icon size={19} strokeWidth={1.8} />
                    </div>
                    <h3 className="font-bold text-base text-[#17212D] mb-2">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-[#626C78] leading-relaxed">
                      {pillar.desc}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
