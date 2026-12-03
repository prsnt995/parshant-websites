"use client";

import Image from "next/image";
import Link from "next/link";
import { Ship, Cpu, Shirt, Globe2, ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { Reveal } from "@/components/ui/Reveal";

const DIVISION_MEDIA = {
  "import-export": {
    image:
      "https://images.unsplash.com/photo-1439246854758-f686a415d9da?auto=format&fit=crop&w=1000&q=80",
    alt: "International container vessel and maritime cargo port",
    icon: Ship,
  },
  "technology-ai": {
    image:
      "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1000&q=80",
    alt: "Modern technology engineering studio and digital workspace",
    icon: Cpu,
  },
  "fashion-retail": {
    image:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1000&q=80",
    alt: "Minimalist modern clothing retail showroom and apparel collection",
    icon: Shirt,
  },
  "global-sourcing": {
    image:
      "https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?auto=format&fit=crop&w=1000&q=80",
    alt: "Wholesale garment sourcing and folded apparel inventory",
    icon: Globe2,
  },
} as const;

export function BusinessDivisions() {
  const { t } = useLanguage();

  return (
    <section
      id="our-business"
      className="section-padding bg-white border-b border-[#E5E7EB] scroll-mt-20"
    >
      <div className="container">
        <Reveal>
          <div className="max-w-3xl mb-14">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.15em] text-[#3899DA] mb-3">
              {t.divisions.eyebrow}
            </span>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-[#17212D] mb-4">
              {t.divisions.title}
            </h2>
            <p className="text-base sm:text-lg text-[#626C78] leading-relaxed">
              {t.divisions.subtitle}
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {t.divisions.cards.map((division, idx) => {
            const media =
              DIVISION_MEDIA[division.id as keyof typeof DIVISION_MEDIA] ??
              DIVISION_MEDIA["import-export"];
            const Icon = media.icon;

            return (
              <Reveal key={division.id} delayMs={idx * 70}>
                <Link
                  href={division.href}
                  className="group flex flex-col h-full bg-white border border-[#E5E7EB] rounded-2xl overflow-hidden hover:border-[#3899DA] hover:shadow-md transition-all duration-300"
                >
                  <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-[#E5E7EB] bg-white">
                    <Image
                      src={media.image}
                      alt={media.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                    />
                  </div>

                  <div className="p-7 sm:p-8 flex flex-col flex-1 justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-4 mb-4">
                        <div className="w-11 h-11 rounded-xl border border-[#E5E7EB] bg-white flex items-center justify-center text-[#3899DA] group-hover:border-[#3899DA] transition-colors">
                          <Icon size={21} strokeWidth={1.8} />
                        </div>
                        <ArrowUpRight
                          size={18}
                          className="text-[#626C78] group-hover:text-[#3899DA] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                        />
                      </div>

                      <h3 className="text-xl sm:text-2xl font-bold text-[#3899DA] tracking-tight mb-3">
                        {division.title}
                      </h3>

                      <p className="text-sm sm:text-base text-[#626C78] leading-relaxed">
                        {division.description}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-[#E5E7EB] flex items-center text-xs font-semibold uppercase tracking-wider text-[#3899DA]">
                      <span>{t.divisions.learnMore}</span>
                    </div>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
