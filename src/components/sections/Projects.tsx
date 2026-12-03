"use client";

import { ExternalLink, ShoppingBag, Shirt, Globe, Layers } from "lucide-react";
import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import { Reveal } from "@/components/ui/Reveal";

interface BrandItem {
  id: string;
  title: string;
  category: string;
  description: string;
  websiteDisplay: string;
  websiteUrl: string;
  logo: string;
  icon: React.ReactNode;
}

const brands: BrandItem[] = [
  {
    id: "noeul-fashion",
    title: "NOEUL",
    category: "Fashion / Clothing Brand",
    description:
      "Contemporary Korean fashion and clothing brand featuring curated apparel, minimalist streetwear, and modern designs.",
    websiteDisplay: "www.noeul.me",
    websiteUrl: "https://www.noeul.me",
    logo: "/images/noeul-logo.png",
    icon: <Shirt className="w-5 h-5 text-[#3899DA]" />,
  },
  {
    id: "namaste-mart",
    title: "Namaste Mart",
    category: "Indian Store",
    description:
      "Indian Store marketplace offering authentic groceries, daily essentials, specialty foods, and South Asian products.",
    websiteDisplay: "namastemart.me",
    websiteUrl: "https://namastemart.me",
    logo: "/images/namaste-mart-logo.jpg",
    icon: <ShoppingBag className="w-5 h-5 text-[#3899DA]" />,
  },
  {
    id: "nexpora",
    title: "NEXPORA",
    category: "Multi-Venture Portfolio",
    description:
      "Multi-venture corporate portfolio uniting engineering systems, digital studio services, AI media production, and modern brand ventures.",
    websiteDisplay: "pks-three.vercel.app",
    websiteUrl: "https://pks-three.vercel.app/",
    logo: "/images/nexpora-logo.png",
    icon: <Layers className="w-5 h-5 text-[#3899DA]" />,
  },
];

export function Projects() {
  const { t } = useLanguage();

  return (
    <section
      id="our-brands"
      className="section-padding bg-white border-b border-[#E5E7EB] scroll-mt-20"
    >
      <div id="projects" className="sr-only" aria-hidden="true" />
      <div className="container">
        <Reveal>
          <div className="max-w-3xl mb-14">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.15em] text-[#3899DA] mb-3">
              {t.brands.eyebrow}
            </span>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-[#17212D] mb-4">
              {t.brands.title}
            </h2>
            <p className="text-base sm:text-lg text-[#626C78] leading-relaxed">
              {t.brands.subtitle}
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {brands.map((brand, idx) => (
            <Reveal key={brand.id} delayMs={idx * 70}>
              <div className="h-full bg-white border border-[#E5E7EB] rounded-2xl p-7 hover:border-[#3899DA] hover:shadow-md transition-all duration-300 flex flex-col justify-between group">
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="relative w-14 h-14 rounded-full overflow-hidden border border-[#E5E7EB] shrink-0 bg-white p-0.5 group-hover:border-[#3899DA] group-hover:scale-105 transition-all">
                      <Image
                        src={brand.logo}
                        alt={`${brand.title} logo`}
                        fill
                        sizes="56px"
                        className="object-contain p-0.5 rounded-full"
                      />
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full bg-white text-[#3899DA] border border-[#3899DA]/30">
                      {brand.icon}
                      <span>{brand.category}</span>
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold text-[#17212D] mb-2.5 group-hover:text-[#3899DA] transition-colors">
                    {brand.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#626C78] leading-relaxed mb-6">
                    {brand.description}
                  </p>
                </div>

                <div className="pt-5 border-t border-[#E5E7EB] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mt-auto">
                  <div className="flex items-center gap-1.5 text-xs font-mono font-medium text-[#626C78]">
                    <Globe size={14} className="text-[#3899DA]" />
                    <span>{brand.websiteDisplay}</span>
                  </div>

                  <a
                    href={brand.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-white text-[#3899DA] border border-[#3899DA] text-xs sm:text-sm font-semibold hover:bg-[#3899DA] hover:text-white transition-colors"
                  >
                    <span>{t.brands.visitWebsite}</span>
                    <ExternalLink size={14} />
                  </a>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
