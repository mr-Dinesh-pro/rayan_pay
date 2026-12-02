import { Briefcase, Repeat, ShoppingCart, Store } from "lucide-react";
import type { Dictionary } from "@/lib/i18n/types";

const useCaseIcons = {
  ecommerce: ShoppingCart,
  retail: Store,
  subscriptions: Repeat,
  digital: Briefcase,
};

export function UseCasesSection({ dict }: { dict: Dictionary }) {
  const { useCases } = dict.solutions;

  return (
    <section className="w-full border-y border-[#e2e8e3] bg-white px-[20px] py-[33px] md:px-[32px] md:py-[49px] lg:py-[97px]">
      <div className="mx-auto flex w-full max-w-[1240px] flex-col gap-[16px] md:gap-[24px] lg:gap-[32px] lg:px-[32px]">
        <div className="flex max-w-[672px] flex-col gap-[8px]">
          <span className="hidden text-[13px] font-medium leading-[18px] tracking-[0.2px] text-[#087a55] lg:block">
            {useCases.eyebrow}
          </span>
          <h2 className="text-[26px] font-bold leading-[34px] tracking-[-0.3px] text-[#17251f] md:hidden">
            {useCases.titleMobile}
          </h2>
          <h2 className="hidden text-[34px] font-bold leading-[42px] tracking-[-0.5px] text-[#17251f] md:block lg:text-[40px] lg:leading-[48px] lg:tracking-[-0.8px]">
            {useCases.title.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h2>
        </div>

        {/* Mobile 2x2 Compact Pills (<768px) */}
        <div className="grid grid-cols-2 gap-[8px] md:hidden">
          {useCases.items.map((item) => (
            <div
              key={item.id}
              className="rounded-[16px] border border-[#e2e8e3] bg-[#f8f9f5] p-[9px]"
            >
              <span className="text-[13px] font-medium leading-[18px] tracking-[0.2px] text-[#17251f]">
                {item.shortTitle}
              </span>
            </div>
          ))}
        </div>

        {/* Tablet 2x2 Cards & Desktop 4-Column Cards */}
        <div className="hidden grid-cols-2 gap-[16px] md:grid lg:grid-cols-4 lg:gap-[24px]">
          {useCases.items.map((item) => {
            const Icon = useCaseIcons[item.id];
            const isEmerald = item.tone === "emerald";

            return (
              <article
                key={item.id}
                className="flex flex-col gap-[8px] rounded-[16px] border border-[#e2e8e3] bg-[#f8f9f5] p-[25px]"
              >
                <div
                  className={`hidden size-[40px] shrink-0 items-center justify-center rounded-[12px] lg:flex ${
                    isEmerald
                      ? "bg-[#e4f5eb] text-[#087a55]"
                      : "bg-[#ffeed8] text-[#c6932f]"
                  }`}
                >
                  <Icon className="size-[20px]" aria-hidden="true" />
                </div>
                <h3 className="text-[16px] font-semibold leading-[24px] text-[#17251f] lg:text-[18px] lg:leading-[26px]">
                  {item.title}
                </h3>
                <p className="text-[13px] leading-[20px] text-[#495750] lg:text-[15px] lg:leading-[24px]">
                  {item.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
