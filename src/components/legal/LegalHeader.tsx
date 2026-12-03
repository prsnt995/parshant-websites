import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { legalConfig } from "@/config/legal";

export function LegalHeader({ title, description }: { title: string; description: string }) {
  return (
    <div className="mb-10 pb-8 border-b border-[#E5E7EB]">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#3899DA] hover:text-[#2C82BC] mb-6 transition-colors"
      >
        <ArrowLeft size={14} /> Back to Home
      </Link>
      <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-[#17212D] mb-3">
        {title}
      </h1>
      <p className="text-sm text-[#626C78] leading-relaxed mb-3">{description}</p>
      <p className="text-xs text-[#626C78]">
        Effective: {legalConfig.effectiveDate} · Last updated: {legalConfig.lastUpdated}
      </p>
    </div>
  );
}
