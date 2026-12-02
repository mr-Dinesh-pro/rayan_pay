import Link from "next/link";
import type { Locale } from "@/lib/i18n/types";
import { DirectionalArrow } from "@/components/ui/DirectionalArrow";

export function WavyTransitionSection({
  locale,
  targetHref,
  reverseArrow = false,
  eyebrowDesktop,
  eyebrowTablet,
  eyebrowMobile,
  linkDesktop,
  linkTablet,
  linkMobile,
  mobileStacked = false,
}: {
  locale: Locale;
  targetHref: string;
  reverseArrow?: boolean;
  eyebrowDesktop: string;
  eyebrowTablet: string;
  eyebrowMobile: string;
  linkDesktop: string;
  linkTablet: string;
  linkMobile?: string;
  mobileStacked?: boolean;
}) {
  const waveBack =
    locale === "ar" ? "/assets/figma/588f4.svg" : "/assets/figma/5ff4f.svg";
  const waveMid =
    locale === "ar" ? "/assets/figma/46f87.svg" : "/assets/figma/051ba.svg";
  const waveFront =
    locale === "ar" ? "/assets/figma/ca6bb.svg" : "/assets/figma/b45a0.svg";

  return (
    <section
      aria-label={eyebrowDesktop}
      className="relative flex w-full flex-col items-center overflow-hidden bg-white md:bg-[#f8f9f5] lg:bg-[#f1f4ee]"
    >
      <div
        className={`relative z-[2] mx-auto flex w-full max-w-[1240px] ${
          mobileStacked
            ? "flex-col items-start gap-[4px] px-[20px] py-[16px] md:flex-row md:items-center md:justify-between md:px-[32px] lg:py-[24px]"
            : "items-center justify-between px-[20px] py-[16px] md:px-[32px] lg:py-[24px]"
        }`}
      >
        <div className="flex items-center gap-[8px]">
          <span
            aria-hidden="true"
            className="hidden size-[10px] shrink-0 rounded-full bg-[#c6932f] lg:inline-block"
          />
          <p className="text-[11px] font-semibold leading-[16px] tracking-[0.4px] text-[#495750] md:hidden">
            {eyebrowMobile}
          </p>
          <p className="hidden text-[13px] font-medium leading-[18px] tracking-[0.2px] text-[#17251f] md:block lg:hidden">
            {eyebrowTablet}
          </p>
          <p className="hidden text-[13px] font-medium leading-[18px] tracking-[0.2px] text-[#17251f] lg:block">
            {eyebrowDesktop}
          </p>
        </div>

        <Link
          href={targetHref}
          className="inline-flex items-center gap-[4px] text-[13px] font-medium leading-[18px] tracking-[0.2px] text-[#087a55] transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#087a55] lg:text-[15px] lg:font-semibold lg:leading-[20px] lg:tracking-normal"
        >
          <span className="md:hidden">
            {linkMobile ?? linkDesktop}
          </span>
          <span className="hidden md:inline lg:hidden">{linkTablet}</span>
          <span className="hidden lg:inline">{linkDesktop}</span>
          <DirectionalArrow
            locale={locale}
            reverse={reverseArrow}
            className="size-[16px] shrink-0 md:size-[18px]"
          />
        </Link>
      </div>

      <div
        aria-hidden="true"
        className="relative z-[1] h-[64px] w-full overflow-hidden md:h-[80px] lg:h-[96px]"
      >
        <img
          src={waveBack}
          alt=""
          className="absolute inset-x-0 bottom-0 h-[66.87%] w-full object-cover object-bottom"
        />
        <img
          src={waveMid}
          alt=""
          className="absolute inset-x-0 bottom-0 h-[63.87%] w-full object-cover object-bottom"
        />
        <img
          src={waveFront}
          alt=""
          className="absolute inset-x-0 bottom-0 h-[52.47%] w-full object-cover object-bottom"
        />
      </div>
    </section>
  );
}
