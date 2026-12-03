"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/config/site";
import { LANGUAGES, LanguageCode } from "@/config/translations";
import { useLanguage } from "@/context/LanguageContext";
import { Menu, X, Globe, ChevronDown, Check } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const SECTION_IDS = [
  "home",
  "about",
  "our-business",
  "import-export",
  "technology",
  "our-brands",
  "global-network",
  "contact",
] as const;

export function Navbar() {
  const pathname = usePathname();
  const { language, setLanguage, t } = useLanguage();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("home");
  const langRef = useRef<HTMLDivElement>(null);

  const navItems = [
    { id: "home", label: t.nav.home, href: "/#home" },
    { id: "about", label: t.nav.about, href: "/#about" },
    { id: "our-business", label: t.nav.business, href: "/#our-business" },
    { id: "import-export", label: t.nav.importExport, href: "/#import-export" },
    { id: "technology", label: t.nav.technology, href: "/#technology" },
    { id: "our-brands", label: t.nav.brands, href: "/#our-brands" },
    { id: "global-network", label: t.nav.globalNetwork, href: "/#global-network" },
    { id: "contact", label: t.nav.contact, href: "/#contact" },
  ];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(event.target as Node)) {
        setIsLangOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    if (pathname !== "/") return;

    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0 && visible[0].target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.25, 0.5] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  const currentLang = LANGUAGES.find((l) => l.code === language) ?? LANGUAGES[0];

  const handleSelectLanguage = (code: LanguageCode) => {
    setLanguage(code);
    setIsLangOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-[#E5E7EB]">
      <div className="container h-18 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <Link
          href="/#home"
          className="flex items-center gap-2.5 shrink-0 group focus:outline-none"
          onClick={() => {
            setActiveSection("home");
            setIsMenuOpen(false);
          }}
        >
          <div className="relative w-9 h-9 rounded-lg overflow-hidden shrink-0 bg-white border border-[#E5E7EB] p-0.5 group-hover:border-[#3899DA] transition-colors">
            <Image
              src="/images/noeul-enterprises-logo.png"
              alt={`${siteConfig.name} Logo`}
              fill
              sizes="36px"
              className="object-contain p-0.5"
              priority
            />
          </div>
          <span className="font-bold text-[15px] sm:text-base tracking-tight text-[#17212D] whitespace-nowrap">
            {siteConfig.name}
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Main navigation" className="hidden xl:flex items-center gap-5">
          {navItems.map((item) => {
            const isActive = pathname === "/" && activeSection === item.id;
            return (
              <Link
                key={item.id}
                href={item.href}
                onClick={() => setActiveSection(item.id)}
                className={`relative text-[13px] font-medium whitespace-nowrap py-1 transition-colors ${
                  isActive
                    ? "text-[#3899DA] font-semibold"
                    : "text-[#626C78] hover:text-[#3899DA]"
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-0 right-0 h-0.5 rounded-full bg-[#3899DA]"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Actions: Language Selector + Partner CTA */}
        <div className="hidden xl:flex items-center gap-3 shrink-0">
          <div className="relative" ref={langRef}>
            <button
              type="button"
              onClick={() => setIsLangOpen((prev) => !prev)}
              aria-expanded={isLangOpen}
              aria-label="Select language"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#E5E7EB] bg-white text-xs font-medium text-[#17212D] hover:border-[#3899DA] hover:text-[#3899DA] transition-colors cursor-pointer"
            >
              <Globe size={14} className="text-[#3899DA]" />
              <span>{currentLang.nativeLabel}</span>
              <ChevronDown
                size={13}
                className={`text-[#626C78] transition-transform duration-200 ${
                  isLangOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {isLangOpen && (
              <div
                role="menu"
                aria-label="Language options"
                className="absolute right-0 mt-2 w-44 rounded-xl bg-white border border-[#E5E7EB] shadow-lg py-1.5 z-50"
              >
                {LANGUAGES.map((lang) => {
                  const selected = lang.code === language;
                  return (
                    <button
                      key={lang.code}
                      type="button"
                      role="menuitem"
                      onClick={() => handleSelectLanguage(lang.code)}
                      className={`w-full px-3.5 py-2 text-left text-xs flex items-center justify-between transition-colors cursor-pointer ${
                        selected
                          ? "bg-[#3899DA]/8 text-[#3899DA] font-semibold"
                          : "text-[#17212D] hover:bg-[#F9FAFB] hover:text-[#3899DA]"
                      }`}
                    >
                      <span>{lang.nativeLabel}</span>
                      {selected ? (
                        <Check size={14} className="text-[#3899DA]" />
                      ) : (
                        <span className="text-[11px] text-[#626C78] uppercase">{lang.code}</span>
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <Link
            href="/#contact"
            className="inline-flex items-center justify-center px-4 py-2.5 rounded-lg bg-[#3899DA] text-white text-xs font-semibold tracking-wide hover:bg-[#2C82BC] transition-colors shadow-2xs whitespace-nowrap"
          >
            {t.nav.becomePartner}
          </Link>
        </div>

        {/* Mobile / Tablet Controls */}
        <div className="flex xl:hidden items-center gap-2">
          <div className="relative">
            <select
              aria-label="Select language"
              value={language}
              onChange={(e) => setLanguage(e.target.value as LanguageCode)}
              className="appearance-none bg-white border border-[#E5E7EB] rounded-lg pl-2.5 pr-6 py-1.5 text-xs font-medium text-[#17212D] focus:border-[#3899DA] focus:outline-none"
            >
              {LANGUAGES.map((lang) => (
                <option key={lang.code} value={lang.code}>
                  {lang.nativeLabel}
                </option>
              ))}
            </select>
            <ChevronDown
              size={12}
              className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-[#626C78]"
            />
          </div>

          <button
            type="button"
            className="p-2 rounded-lg border border-[#E5E7EB] text-[#17212D] hover:border-[#3899DA] hover:text-[#3899DA] transition-colors"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Drawer */}
      {isMenuOpen && (
        <div className="xl:hidden border-t border-[#E5E7EB] bg-white px-4 py-5 space-y-1">
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
            {navItems.map((item) => {
              const isActive = pathname === "/" && activeSection === item.id;
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  onClick={() => {
                    setActiveSection(item.id);
                    setIsMenuOpen(false);
                  }}
                  className={`px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-[#3899DA]/10 text-[#3899DA] font-semibold"
                      : "text-[#626C78] hover:bg-[#F9FAFB] hover:text-[#3899DA]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="pt-3 border-t border-[#E5E7EB]">
            <Link
              href="/#contact"
              onClick={() => setIsMenuOpen(false)}
              className="block w-full text-center px-4 py-3 rounded-lg bg-[#3899DA] text-white text-sm font-semibold hover:bg-[#2C82BC] transition-colors"
            >
              {t.nav.becomePartner}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
