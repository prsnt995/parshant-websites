"use client";

import Image from "next/image";
import {
  Shirt,
  Layers,
  Tag,
  Package,
  Scissors,
  Sparkles,
  Footprints,
  ArrowRight,
  ShoppingBag,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { Reveal } from "@/components/ui/Reveal";

const CATEGORY_ICONS = [
  Shirt,
  ShoppingBag,
  Layers,
  Tag,
  Package,
  Footprints,
  Scissors,
  Sparkles,
];

const GALLERY_IMAGES = [
  {
    src: "https://images.unsplash.com/photo-1742280924377-3c847791a7fc?auto=format&fit=crop&w=900&q=80",
    alt: "Garment factory sewing specialists producing export-grade apparel",
  },
  {
    src: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=900&q=80",
    alt: "Clothing warehouse inventory and international order fulfillment",
  },
  {
    src: "https://images.unsplash.com/photo-1606053929013-311c13f97b5f?auto=format&fit=crop&w=900&q=80",
    alt: "Textile manufacturing rolls and woven fabric quality inspection",
  },
  {
    src: "https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?auto=format&fit=crop&w=900&q=80",
    alt: "International shipping port handling export freight containers",
  },
];

export function ImportExport() {
  const { t, setInquiryCategory } = useLanguage();

  const handleRequestQuote = () => {
    setInquiryCategory("Clothing Import & Export");
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="import-export"
      className="section-padding bg-white border-b border-[#E5E7EB] scroll-mt-20"
    >
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Narrative + 8 Product Categories + CTA */}
          <div className="lg:col-span-6 space-y-8">
            <Reveal>
              <div>
                <span className="inline-block text-xs font-bold uppercase tracking-[0.15em] text-[#3899DA] mb-3">
                  {t.importExport.eyebrow}
                </span>
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-[#17212D] mb-4">
                  {t.importExport.title}
                </h2>
                <p className="text-base sm:text-lg text-[#626C78] leading-relaxed">
                  {t.importExport.description}
                </p>
              </div>
            </Reveal>

            <Reveal delayMs={80}>
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#17212D] mb-4">
                  {t.importExport.categoriesHeading}
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {t.importExport.categories.map((category, idx) => {
                    const Icon = CATEGORY_ICONS[idx % CATEGORY_ICONS.length];
                    return (
                      <div
                        key={category}
                        className="flex items-center gap-3 p-3.5 rounded-xl bg-white border border-[#E5E7EB] hover:border-[#3899DA] transition-colors group"
                      >
                        <div className="w-9 h-9 rounded-lg border border-[#E5E7EB] bg-white flex items-center justify-center text-[#3899DA] shrink-0 group-hover:border-[#3899DA] transition-colors">
                          <Icon size={17} strokeWidth={1.8} />
                        </div>
                        <span className="text-sm font-medium text-[#17212D]">
                          {category}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </Reveal>

            <Reveal delayMs={140}>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={handleRequestQuote}
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg bg-[#3899DA] text-white text-sm font-semibold hover:bg-[#2C82BC] transition-colors shadow-xs cursor-pointer"
                >
                  <span>{t.importExport.cta}</span>
                  <ArrowRight size={16} />
                </button>
              </div>
            </Reveal>
          </div>

          {/* Right Column: 4-Photo Trade & Manufacturing Grid */}
          <div className="lg:col-span-6">
            <Reveal delayMs={100}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {GALLERY_IMAGES.map((photo, idx) => (
                  <figure
                    key={photo.src}
                    className="group bg-white border border-[#E5E7EB] rounded-2xl overflow-hidden hover:border-[#3899DA] transition-colors"
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-[#E5E7EB]">
                      <Image
                        src={photo.src}
                        alt={photo.alt}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-cover group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                      />
                    </div>
                    <figcaption className="px-4 py-3 text-xs font-semibold text-[#17212D] flex items-center justify-between">
                      <span>{t.importExport.galleryCaptions[idx]}</span>
                      <span
                        className="w-2 h-2 rounded-full bg-[#3899DA]"
                        aria-hidden="true"
                      />
                    </figcaption>
                  </figure>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
