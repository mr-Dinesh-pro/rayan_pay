import {
  BarChart3,
  CreditCard,
  FileText,
  Link2,
  RefreshCw,
  ShoppingBag,
} from "lucide-react";
import type { Dictionary } from "@/lib/i18n/types";

const solutionIcons = {
  online: CreditCard,
  links: Link2,
  ecommerce: ShoppingBag,
  recurring: RefreshCw,
  invoicing: FileText,
  analytics: BarChart3,
};

export function CoreSolutionsSection({ dict }: { dict: Dictionary }) {
  const { coreSolutions } = dict.solutions;

  return (
    <section
      id="core-solutions"
      className="w-full border-y border-[#e2e8e3] bg-white px-[20px] py-[33px] md:px-[32px] md:py-[49px] lg:border-b-0 lg:pb-[96px] lg:pt-[97px]"
    >
      <div className="mx-auto flex w-full max-w-[1240px] flex-col gap-[16px] md:gap-[24px] lg:gap-[32px] lg:px-[32px]">
        <div className="flex max-w-[672px] flex-col gap-[8px]">
          <span className="hidden text-[13px] font-medium leading-[18px] tracking-[0.2px] text-[#087a55] lg:block">
            {coreSolutions.eyebrow}
          </span>

          <h2 className="text-[26px] font-bold leading-[34px] tracking-[-0.3px] text-[#17251f] md:hidden">
            {coreSolutions.titleMobile}
          </h2>
          <h2 className="hidden text-[34px] font-bold leading-[42px] tracking-[-0.5px] text-[#17251f] md:block lg:text-[40px] lg:leading-[48px] lg:tracking-[-0.8px]">
            {coreSolutions.title.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h2>

          <p className="hidden text-[18px] leading-[28px] text-[#495750] lg:block">
            {coreSolutions.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-[16px] md:grid-cols-2 lg:grid-cols-3 lg:gap-[24px]">
          {coreSolutions.items.map((item) => {
            const Icon = solutionIcons[item.id];
            const isEmerald = item.tone === "emerald";

            return (
              <article
                key={item.id}
                className="flex flex-row items-start gap-[16px] rounded-[16px] border border-[#e2e8e3] bg-[#f8f9f5] p-[17px] md:flex-col md:gap-[8px] md:p-[25px] lg:gap-[16px] lg:p-[33px]"
              >
                <div
                  className={`flex shrink-0 items-center justify-center rounded-[12px] md:size-auto md:bg-transparent lg:size-[44px] ${
                    isEmerald
                      ? "text-[#087a55] lg:bg-[#e4f5eb]"
                      : "text-[#c6932f] lg:bg-[#ffeed8]"
                  }`}
                >
                  <Icon
                    className="size-[20px] lg:size-[22px]"
                    aria-hidden="true"
                  />
                </div>

                <div className="flex flex-col gap-[4px] md:gap-[8px]">
                  <h3 className="text-[16px] font-semibold leading-[24px] text-[#17251f] lg:text-[18px] lg:leading-[26px]">
                    {item.title}
                  </h3>
                  <p className="text-[13px] leading-[20px] text-[#495750] lg:text-[15px] lg:leading-[24px]">
                    {item.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
