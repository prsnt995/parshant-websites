"use client";

import { Smartphone, Code2, Brain, CheckCircle2, Globe, SmartphoneNfc } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { Reveal } from "@/components/ui/Reveal";

const services = [
  {
    id: "ai-ml",
    title: "AI & Machine Learning",
    badge: "Artificial Intelligence",
    icon: Brain,
    items: [
      "AI model development",
      "AI-powered applications",
      "Intelligent automation",
    ],
  },
  {
    id: "web-dev",
    title: "Web Development",
    badge: "Web Applications",
    icon: Globe,
    items: [
      "Modern websites",
      "E-commerce websites",
      "Business websites",
      "Web applications",
    ],
  },
  {
    id: "android-dev",
    title: "Android Development",
    badge: "Mobile Apps",
    icon: Smartphone,
    items: [
      "Android applications",
      "Mobile solutions",
      "Native Android performance",
    ],
  },
  {
    id: "ios-dev",
    title: "iOS Development",
    badge: "Apple Ecosystem",
    icon: SmartphoneNfc,
    items: [
      "iPhone and iPad applications",
      "Native mobile experiences",
      "App Store publishing",
    ],
  },
  {
    id: "software-dev",
    title: "Software Development",
    badge: "Custom Engineering",
    icon: Code2,
    items: [
      "Custom software",
      "APIs & Integration",
      "Backend systems",
      "Database integration",
    ],
  },
];

export function Services() {
  const { t } = useLanguage();

  return (
    <section
      id="technology"
      className="section-padding bg-white border-b border-[#E5E7EB] relative scroll-mt-20"
    >
      <div id="services" className="sr-only" aria-hidden="true" />
      <div id="ai-solutions" className="sr-only" aria-hidden="true" />

      <div className="container">
        <Reveal>
          <div className="max-w-3xl mb-14">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.15em] text-[#3899DA] mb-3">
              {t.technology.eyebrow}
            </span>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4 text-[#17212D]">
              {t.technology.title}
            </h2>
            <p className="text-[#626C78] text-base sm:text-lg leading-relaxed">
              {t.technology.subtitle}
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, idx) => {
            const Icon = service.icon;
            return (
              <Reveal key={service.id} delayMs={idx * 60}>
                <div className="h-full bg-white border border-[#E5E7EB] p-7 rounded-2xl hover:border-[#3899DA] hover:shadow-sm transition-all duration-300 flex flex-col justify-between group">
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-11 h-11 rounded-xl bg-white border border-[#E5E7EB] flex items-center justify-center text-[#3899DA] group-hover:border-[#3899DA] transition-colors">
                        <Icon className="w-5 h-5" strokeWidth={1.8} />
                      </div>
                      <span className="text-xs font-semibold px-3 py-1 rounded-full bg-white text-[#626C78] border border-[#E5E7EB]">
                        {service.badge}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold mb-4 tracking-tight text-[#17212D] group-hover:text-[#3899DA] transition-colors">
                      {service.title}
                    </h3>
                    <ul className="space-y-2.5 text-sm text-[#626C78]">
                      {service.items.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <CheckCircle2
                            size={16}
                            className="text-[#3899DA] mt-0.5 shrink-0"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
