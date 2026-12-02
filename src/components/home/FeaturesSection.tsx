import { Code2, ShieldCheck, TrendingUp, Zap } from "lucide-react";
import type { Dictionary } from "@/lib/i18n/types";

const featureIcons = {
  security: ShieldCheck,
  checkout: Zap,
  analytics: TrendingUp,
  integration: Code2,
};

export function FeaturesSection({ dict }: { dict: Dictionary }) {
  const { features } = dict.home;

  return (
    <section className="mx-auto flex w-full max-w-[1240px] flex-col gap-[16px] px-[20px] py-[32px] md:gap-[24px] md:px-[32px] md:py-[48px] lg:gap-[32px] lg:py-[96px]">
      <div className="flex max-w-[672px] flex-col gap-[4px] md:gap-[8px]">
        <h2 className="text-[26px] font-bold leading-[34px] tracking-[-0.3px] text-[#17251f] md:hidden">
          {features.titleMobile.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </h2>
        <h2 className="hidden text-[34px] font-bold leading-[42px] tracking-[-0.5px] text-[#17251f] md:block lg:hidden">
          {features.titleTablet}
        </h2>
        <h2 className="hidden text-[34px] font-bold leading-[42px] tracking-[-0.5px] text-[#17251f] lg:block">
          {features.titleDesktop.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </h2>

        <p className="hidden text-[15px] leading-[24px] text-[#495750] md:block lg:text-[18px] lg:leading-[28px]">
          {features.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-[16px] md:grid-cols-2 lg:grid-cols-4 lg:gap-[24px]">
        {features.items.map((item) => {
          const Icon = featureIcons[item.id];
          return (
            <article
              key={item.id}
              className="flex flex-col gap-[8px] rounded-[16px] border border-[#e2e8e3] bg-white p-[25px] drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)] lg:gap-[16px]"
            >
              {/* Mobile header row with inline icon + title */}
              <div className="flex items-center gap-[16px] md:flex-col md:items-start md:gap-[8px] lg:gap-[16px]">
                <div className="flex size-[40px] shrink-0 items-center justify-center rounded-[12px] bg-[#e4f5eb] text-[#087a55] lg:size-[44px]">
                  <Icon className="size-[20px] lg:size-[22px]" aria-hidden="true" />
                </div>
                <h3 className="text-[18px] font-semibold leading-[26px] text-[#17251f]">
                  {item.title}
                </h3>
              </div>

              <p className="text-[15px] leading-[24px] text-[#495750]">
                {item.description}
              </p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
