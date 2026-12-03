"use client";

import { siteConfig } from "@/config/site";
import { useLanguage } from "@/context/LanguageContext";
import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin, Video, Code2, Camera } from "lucide-react";

export function Footer() {
  const { t } = useLanguage();

  const quickLinks = [
    { label: t.nav.home, href: "/#home" },
    { label: t.nav.about, href: "/#about" },
    { label: t.nav.business, href: "/#our-business" },
    { label: t.nav.importExport, href: "/#import-export" },
    { label: t.nav.technology, href: "/#technology" },
    { label: t.nav.brands, href: "/#our-brands" },
    { label: t.nav.globalNetwork, href: "/#global-network" },
    { label: t.nav.contact, href: "/#contact" },
  ];

  return (
    <footer className="bg-white border-t border-[#E5E7EB] pt-16 pb-10 text-sm text-[#626C78]">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#E5E7EB]">
          {/* Brand & Company Description */}
          <div className="lg:col-span-4 space-y-4">
            <Link href="/#home" className="inline-flex items-center gap-2.5 group">
              <div className="relative w-9 h-9 rounded-lg overflow-hidden shrink-0 bg-white border border-[#E5E7EB] p-0.5 group-hover:border-[#3899DA] transition-colors">
                <Image
                  src="/images/noeul-enterprises-logo.png"
                  alt={`${siteConfig.name} Logo`}
                  fill
                  sizes="36px"
                  className="object-contain p-0.5"
                />
              </div>
              <span className="font-bold text-base tracking-tight text-[#17212D]">
                {siteConfig.name}
              </span>
            </Link>

            <p className="text-sm leading-relaxed text-[#626C78] max-w-sm">
              {t.footer.description}
            </p>

            <p className="text-xs font-semibold tracking-wider uppercase text-[#3899DA] pt-1">
              {t.footer.tagline}
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#17212D] mb-4">
              {t.footer.quickLinksTitle}
            </h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[#626C78] hover:text-[#3899DA] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Business Divisions */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#17212D] mb-4">
              {t.footer.divisionsTitle}
            </h3>
            <ul className="space-y-2.5 text-sm">
              {t.divisions.cards.map((card) => (
                <li key={card.id}>
                  <Link
                    href={card.href}
                    className="text-[#626C78] hover:text-[#3899DA] transition-colors"
                  >
                    {card.title.split(" (")[0]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social Links */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#17212D]">
              {t.footer.contactTitle}
            </h3>

            <div className="space-y-2.5 text-sm">
              <a
                href={`mailto:${siteConfig.email}`}
                className="flex items-center gap-2 text-[#626C78] hover:text-[#3899DA] transition-colors"
              >
                <Mail size={15} className="text-[#3899DA] shrink-0" />
                <span>{siteConfig.email}</span>
              </a>
              <div className="flex items-center gap-2 text-[#626C78]">
                <MapPin size={15} className="text-[#3899DA] shrink-0" />
                <span>{siteConfig.location}</span>
              </div>
            </div>

            <div className="flex items-center gap-2 pt-2">
              <a
                href={siteConfig.socials.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-white border border-[#E5E7EB] rounded-lg text-[#626C78] hover:text-[#3899DA] hover:border-[#3899DA] transition-colors"
                title="YouTube"
                aria-label="NOEUL Enterprises on YouTube"
              >
                <Video size={16} />
              </a>
              <a
                href={siteConfig.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-white border border-[#E5E7EB] rounded-lg text-[#626C78] hover:text-[#3899DA] hover:border-[#3899DA] transition-colors"
                title="GitHub"
                aria-label="NOEUL Enterprises on GitHub"
              >
                <Code2 size={16} />
              </a>
              <a
                href={siteConfig.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-white border border-[#E5E7EB] rounded-lg text-[#626C78] hover:text-[#3899DA] hover:border-[#3899DA] transition-colors"
                title="Instagram"
                aria-label="NOEUL Enterprises on Instagram"
              >
                <Camera size={16} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Copyright Row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#626C78]">
          <p>{t.footer.copyright}</p>

          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            <Link
              href={siteConfig.legal.privacy}
              className="hover:text-[#3899DA] transition-colors"
            >
              {t.footer.privacy}
            </Link>
            <Link
              href={siteConfig.legal.terms}
              className="hover:text-[#3899DA] transition-colors"
            >
              {t.footer.terms}
            </Link>
            <Link
              href={siteConfig.legal.cookies}
              className="hover:text-[#3899DA] transition-colors"
            >
              {t.footer.cookies}
            </Link>
            <Link
              href={siteConfig.legal.disclaimer}
              className="hover:text-[#3899DA] transition-colors"
            >
              {t.footer.disclaimer}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
