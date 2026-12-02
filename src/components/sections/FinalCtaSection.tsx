"use client";

import type { Locale } from "@/lib/i18n/types";
import { Button } from "@/components/ui/Button";
import { DirectionalArrow } from "@/components/ui/DirectionalArrow";
import { useModal } from "@/components/ui/ModalContext";

export function FinalCtaSection({
  locale,
  titleLines,
  subtitleDesktop,
  subtitleTablet,
  subtitleMobile,
  buttonLabel,
  hideMobileSubtitle = false,
}: {
  locale: Locale;
  titleLines: string[];
  subtitleDesktop: string;
  subtitleTablet?: string;
  subtitleMobile?: string;
  buttonLabel: string;
  hideMobileSubtitle?: boolean;
}) {
  const { openModal } = useModal();
  const gradientClass =
    locale === "ar"
      ? "bg-gradient-to-l from-[#064b39] via-[#087a55] to-[#5f4100]"
      : "bg-gradient-to-r from-[#064b39] via-[#087a55] to-[#5f4100]";

  return (
    <section
      id="get-started"
      className={`w-full overflow-hidden ${gradientClass} px-[20px] py-[32px] md:px-[32px] md:py-[48px] lg:py-[96px]`}
    >
      <div className="mx-auto flex w-full max-w-[1240px] flex-col items-start justify-between gap-[16px] md:flex-row md:items-center md:gap-[24px] lg:px-[32px]">
        <div className="flex max-w-[576px] flex-col gap-[4px] md:gap-[8px]">
          <h2 className="text-[26px] font-bold leading-[34px] tracking-[-0.3px] text-white md:text-[34px] md:leading-[42px] md:tracking-[-0.5px] lg:text-[40px] lg:leading-[48px] lg:tracking-[-0.8px]">
            {titleLines.map((line, index) => (
              <span key={line} className="block">
                {line}
                {index < titleLines.length - 1 ? " " : ""}
              </span>
            ))}
          </h2>
          {!hideMobileSubtitle && subtitleMobile && (
            <p className="text-[15px] leading-[24px] text-[#e4f5eb] md:hidden">
              {subtitleMobile}
            </p>
          )}
          <p className="hidden text-[15px] leading-[24px] text-[#e4f5eb] md:block lg:hidden">
            {subtitleTablet ?? subtitleDesktop}
          </p>
          <p className="hidden text-[18px] leading-[28px] text-[#e4f5eb] lg:block">
            {subtitleDesktop}
          </p>
        </div>

        <Button
          variant="white"
          size="lg"
          onClick={() => openModal("getStarted")}
          className="w-full px-[24px] py-[16px] md:w-auto lg:px-[32px]"
        >
          <span>{buttonLabel}</span>
          <DirectionalArrow locale={locale} className="hidden size-[18px] md:inline-block" />
        </Button>
      </div>
    </section>
  );
}
