"use client";

import Link from "next/link";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { OfferPromo } from "@/data/offersData";
import { FigmaMenuGroup } from "@/data/menuData";
import SmartImage from "./SmartImage";

interface OfferBannerProps {
  offer: OfferPromo;
  variant?: "top" | "inline";
  currentTab?: "all" | FigmaMenuGroup;
  onSelectTab?: (tab: "all" | FigmaMenuGroup) => void;
}

export default function OfferBanner({
  offer,
  variant = "inline",
  currentTab,
  onSelectTab,
}: OfferBannerProps) {
  const isEspresso = offer.accentTheme === "espresso";
  const isAmber = offer.accentTheme === "amber";

  const themeClasses = isEspresso
    ? "bg-[#19140F] text-[#f6efe3] border-[#362C23]"
    : isAmber
    ? "bg-[#FAF2E4] text-[#2C2F24] border-[#E4D3B6]"
    : "bg-[#FDF3F3] text-[#2C2F24] border-[#EED3D6]";

  const badgeClasses = isEspresso
    ? "bg-[#e4c287] text-[#17120E]"
    : isAmber
    ? "bg-[#AD343E] text-white"
    : "bg-[#AD343E] text-white";

  const subClasses = isEspresso ? "text-[#c9beb0]" : "text-[#574D42]";
  const canFilterTab =
    Boolean(offer.targetTab) &&
    Boolean(onSelectTab) &&
    currentTab !== offer.targetTab;

  return (
    <div
      className={`rounded-[18px] border px-3.5 py-3 sm:px-5 sm:py-3.5 flex items-center justify-between gap-3 shadow-[0_6px_22px_rgba(44,47,36,0.06)] ${themeClasses} ${
        variant === "top" ? "mb-5 md:mb-8" : "my-4 md:my-7"
      }`}
    >
      <div className="flex items-center gap-3 min-w-0 flex-1">
        <div className="relative w-12 h-12 sm:w-13 sm:h-13 rounded-[12px] overflow-hidden shrink-0 border border-white/15">
          <SmartImage
            src={offer.image}
            alt={offer.title}
            fill
            sizes="56px"
            className="object-cover"
          />
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-1.5 mb-0.5">
            <span
              className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full font-ui text-[9px] sm:text-[10px] font-bold uppercase tracking-wider ${badgeClasses}`}
            >
              <Sparkles className="w-2.5 h-2.5 shrink-0" />
              {offer.badge}
            </span>
            {offer.code && (
              <span
                className={`px-2 py-0.5 rounded-full font-ui text-[9px] sm:text-[10px] font-bold tracking-wider border border-dashed ${
                  isEspresso
                    ? "border-[#dfc085]/50 text-[#dfc085]"
                    : "border-[#AD343E]/40 text-[#AD343E]"
                }`}
              >
                {offer.code}
              </span>
            )}
          </div>

          <h4 className="font-ui font-bold text-xs sm:text-sm leading-snug truncate">
            {offer.title}
          </h4>
          <p className={`text-[11px] sm:text-xs truncate ${subClasses}`}>
            {offer.subtitle}
          </p>
        </div>
      </div>

      {canFilterTab ? (
        <button
          type="button"
          onClick={() => onSelectTab?.(offer.targetTab!)}
          className={`shrink-0 rounded-full px-3.5 sm:px-4 py-2 font-ui text-[11px] sm:text-xs font-bold inline-flex items-center gap-1 cursor-pointer transition-transform active:scale-95 ${
            isEspresso
              ? "bg-white/12 hover:bg-white/20 text-[#f6efe3] border border-white/20"
              : "bg-[#2C2F24] hover:bg-[#19140F] text-white"
          }`}
        >
          <span className="hidden min-[380px]:inline">{offer.ctaLabel}</span>
          <span className="min-[380px]:hidden">View</span>
          <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
        </button>
      ) : (
        <Link
          href="/offers"
          className={`shrink-0 rounded-full px-3.5 sm:px-4 py-2 font-ui text-[11px] sm:text-xs font-bold inline-flex items-center gap-1 transition-transform active:scale-95 ${
            isEspresso
              ? "bg-white/12 hover:bg-white/20 text-[#f6efe3] border border-white/20"
              : "bg-[#2C2F24] hover:bg-[#19140F] text-white"
          }`}
        >
          <span>Claim</span>
          <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
        </Link>
      )}
    </div>
  );
}
