"use client";

import { ArrowRight, CheckCircle2, AlertCircle, Mail, MapPin, Globe2 } from "lucide-react";
import { FormEvent, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { siteConfig } from "@/config/site";
import { Reveal } from "@/components/ui/Reveal";

const BUSINESS_CATEGORIES = [
  "Clothing Import & Export",
  "Garment & Textile Sourcing",
  "Wholesale & B2B Trade",
  "Fashion & Retail Partnership",
  "Technology & AI Solutions",
  "Web & Mobile App Development",
  "Other Partnership",
];

export function Contact() {
  const { t, inquiryCategory, setInquiryCategory } = useLanguage();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<{ type: "success" | "error"; message: string } | null>(null);

  const [formData, setFormData] = useState({
    fullName: "",
    companyName: "",
    email: "",
    phone: "",
    country: "",
    productRequirements: "",
    estimatedQuantity: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    if (name === "businessCategory") {
      setInquiryCategory(value);
      return;
    }
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          businessCategory: inquiryCategory || "Clothing Import & Export",
        }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setStatus({
          type: "success",
          message:
            data.message ||
            "Thank you! Your business inquiry has been submitted. Our team will respond shortly.",
        });
        setFormData({
          fullName: "",
          companyName: "",
          email: "",
          phone: "",
          country: "",
          productRequirements: "",
          estimatedQuantity: "",
          message: "",
        });
        setInquiryCategory("Clothing Import & Export");
      } else {
        setStatus({
          type: "error",
          message: data.error || data.hint || "Failed to submit inquiry. Please try again.",
        });
      }
    } catch (err: unknown) {
      const errMsg = err instanceof Error ? err.message : "Network error. Please try again later.";
      setStatus({
        type: "error",
        message: errMsg,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClass =
    "w-full border border-[#E5E7EB] rounded-lg px-3.5 py-2.5 bg-white text-[#17212D] placeholder:text-[#626C78]/65 focus:border-[#3899DA] focus:ring-2 focus:ring-[#3899DA]/15 focus:outline-none transition-all text-sm";

  const labelClass = "text-xs font-semibold text-[#17212D]";

  return (
    <section
      id="contact"
      className="section-padding bg-white scroll-mt-20"
    >
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Partnership Overview & Verified Contact Info */}
          <div className="lg:col-span-5 space-y-8">
            <Reveal>
              <div>
                <span className="inline-block text-xs font-bold uppercase tracking-[0.15em] text-[#3899DA] mb-3">
                  {t.contact.eyebrow}
                </span>
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-[#17212D] mb-4">
                  {t.contact.title}
                </h2>
                <p className="text-base text-[#626C78] leading-relaxed">
                  {t.contact.subtitle}
                </p>
              </div>
            </Reveal>

            <Reveal delayMs={80}>
              <div className="space-y-4 pt-2">
                <div className="p-5 rounded-2xl bg-white border border-[#E5E7EB] flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl border border-[#E5E7EB] bg-white flex items-center justify-center text-[#3899DA] shrink-0">
                    <Mail size={18} />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#626C78] mb-0.5">
                      Direct Email
                    </p>
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="text-sm font-semibold text-[#17212D] hover:text-[#3899DA] transition-colors"
                    >
                      {siteConfig.email}
                    </a>
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-white border border-[#E5E7EB] flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl border border-[#E5E7EB] bg-white flex items-center justify-center text-[#3899DA] shrink-0">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#626C78] mb-0.5">
                      Headquarters Region
                    </p>
                    <p className="text-sm font-semibold text-[#17212D]">
                      {siteConfig.location}
                    </p>
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-white border border-[#E5E7EB] flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl border border-[#E5E7EB] bg-white flex items-center justify-center text-[#3899DA] shrink-0">
                    <Globe2 size={18} />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#626C78] mb-0.5">
                      Trade & Sourcing Markets
                    </p>
                    <p className="text-sm font-medium text-[#17212D]">
                      🇮🇳 India &nbsp;·&nbsp; 🇨🇳 China &nbsp;·&nbsp; 🇰🇷 South Korea
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Column: B2B Inquiry Form */}
          <div className="lg:col-span-7">
            <Reveal delayMs={100}>
              <div className="bg-white border border-[#E5E7EB] rounded-2xl p-6 sm:p-8 shadow-2xs">
                {status && (
                  <div
                    role="alert"
                    className={`mb-6 p-4 rounded-xl flex items-start gap-3 text-sm font-medium ${
                      status.type === "success"
                        ? "bg-emerald-50 border border-emerald-200 text-emerald-800"
                        : "bg-red-50 border border-red-200 text-red-800"
                    }`}
                  >
                    {status.type === "success" ? (
                      <CheckCircle2 size={18} className="shrink-0 mt-0.5" />
                    ) : (
                      <AlertCircle size={18} className="shrink-0 mt-0.5" />
                    )}
                    <span>{status.message}</span>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="fullName" className={labelClass}>
                        {t.contact.fields.fullName} <span className="text-[#3899DA]">*</span>
                      </label>
                      <input
                        type="text"
                        id="fullName"
                        name="fullName"
                        required
                        value={formData.fullName}
                        onChange={handleChange}
                        className={inputClass}
                        placeholder="Jane Doe"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="companyName" className={labelClass}>
                        {t.contact.fields.companyName} <span className="text-[#3899DA]">*</span>
                      </label>
                      <input
                        type="text"
                        id="companyName"
                        name="companyName"
                        required
                        value={formData.companyName}
                        onChange={handleChange}
                        className={inputClass}
                        placeholder="Global Apparel Trading Co."
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="email" className={labelClass}>
                        {t.contact.fields.email} <span className="text-[#3899DA]">*</span>
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className={inputClass}
                        placeholder="partner@company.com"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="phone" className={labelClass}>
                        {t.contact.fields.phone}
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className={inputClass}
                        placeholder="+82 10 0000 0000"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="country" className={labelClass}>
                        {t.contact.fields.country} <span className="text-[#3899DA]">*</span>
                      </label>
                      <input
                        type="text"
                        id="country"
                        name="country"
                        required
                        value={formData.country}
                        onChange={handleChange}
                        className={inputClass}
                        placeholder="South Korea, India, China, etc."
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="businessCategory" className={labelClass}>
                        {t.contact.fields.businessCategory} <span className="text-[#3899DA]">*</span>
                      </label>
                      <select
                        id="businessCategory"
                        name="businessCategory"
                        required
                        value={inquiryCategory}
                        onChange={handleChange}
                        className={inputClass}
                      >
                        {BUSINESS_CATEGORIES.map((category) => (
                          <option key={category} value={category}>
                            {category}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="productRequirements" className={labelClass}>
                        {t.contact.fields.productRequirements}
                      </label>
                      <input
                        type="text"
                        id="productRequirements"
                        name="productRequirements"
                        value={formData.productRequirements}
                        onChange={handleChange}
                        className={inputClass}
                        placeholder="e.g., Cotton T-shirts, Hoodies, Custom App"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="estimatedQuantity" className={labelClass}>
                        {t.contact.fields.estimatedQuantity}
                      </label>
                      <input
                        type="text"
                        id="estimatedQuantity"
                        name="estimatedQuantity"
                        value={formData.estimatedQuantity}
                        onChange={handleChange}
                        className={inputClass}
                        placeholder="e.g., 1,000 units / Monthly supply"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="message" className={labelClass}>
                      {t.contact.fields.message} <span className="text-[#3899DA]">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      className={`${inputClass} resize-y`}
                      placeholder="Share details on your sourcing goals, target timelines, or partnership inquiry..."
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto mt-2 bg-[#3899DA] text-white px-7 py-3.5 rounded-lg font-semibold text-sm hover:bg-[#2C82BC] transition-colors flex items-center justify-center gap-2 disabled:opacity-70 shadow-xs cursor-pointer"
                  >
                    <span>
                      {isSubmitting ? t.contact.submitting : t.contact.submitButton}
                    </span>
                    {!isSubmitting && <ArrowRight size={16} />}
                  </button>
                </form>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
