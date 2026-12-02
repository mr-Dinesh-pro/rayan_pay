import { Check } from "lucide-react";
import type { Dictionary } from "@/lib/i18n/types";

export function BenefitsSection({ dict }: { dict: Dictionary }) {
  const { benefits } = dict.home;

  return (
    <section className="hidden w-full border-y border-[#e2e8e3] bg-white md:block md:px-[32px] md:py-[49px] lg:py-[73px]">
      {/* Tablet Layout (768px..1023px) */}
      <div className="mx-auto flex max-w-[1240px] flex-col gap-[24px] lg:hidden">
        <div className="flex flex-col gap-[8px]">
          <h2 className="text-[34px] font-bold leading-[42px] tracking-[-0.5px] text-[#17251f]">
            {benefits.title}
          </h2>
          <p className="text-[15px] leading-[24px] text-[#495750]">
            {benefits.subtitle}
          </p>
        </div>
        <div className="grid grid-cols-3 gap-[16px]">
          {benefits.miniKpis.map((kpi) => (
            <div
              key={kpi.label}
              className="flex flex-col rounded-[12px] border border-[#e2e8e3] bg-[#f8f9f5] p-[17px]"
            >
              <span className="text-[11px] font-semibold leading-[16px] tracking-[0.4px] text-[#495750]">
                {kpi.label}
              </span>
              <span
                className={`text-[20px] font-semibold leading-[28px] tracking-[-0.1px] ${
                  kpi.accent ? "text-[#087a55]" : "text-[#17251f]"
                }`}
              >
                {kpi.value}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Desktop Two-Column Layout (>=1024px) */}
      <div className="mx-auto hidden max-w-[1240px] grid-cols-12 items-center gap-[32px] px-[32px] lg:grid">
        <div className="col-span-6 flex flex-col gap-[16px] rounded-[24px] border border-[#e2e8e3] bg-[#f8f9f5] p-[25px]">
          <div className="flex items-center justify-between">
            <span className="text-[16px] font-semibold leading-[24px] text-[#17251f]">
              {benefits.mockupTitle}
            </span>
            <span className="rounded-full bg-[#e4f5eb] px-[8px] py-[4px] text-[11px] font-semibold leading-[16px] tracking-[0.4px] text-[#003825]">
              {benefits.mockupBadge}
            </span>
          </div>

          <div className="grid grid-cols-3 gap-[8px]">
            {benefits.miniKpis.map((kpi) => (
              <div
                key={kpi.label}
                className="flex flex-col rounded-[12px] border border-[#e2e8e3] bg-white p-[17px]"
              >
                <span className="text-[11px] font-semibold leading-[16px] tracking-[0.4px] text-[#495750]">
                  {kpi.label}
                </span>
                <span
                  className={`text-[20px] font-semibold leading-[28px] tracking-[-0.1px] ${
                    kpi.accent ? "text-[#087a55]" : "text-[#17251f]"
                  }`}
                >
                  {kpi.value}
                </span>
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-[8px] rounded-[12px] border border-[#e2e8e3] bg-white p-[17px]">
            {benefits.branches.map((branch, idx) => (
              <div
                key={branch.name}
                className={`flex flex-col gap-[8px] ${idx === 1 ? "pt-[4px]" : ""}`}
              >
                <div className="flex items-center justify-between text-[13px] font-medium leading-[18px] tracking-[0.2px]">
                  <span className="text-[#17251f]">{branch.name}</span>
                  <span className="text-[#087a55]">{branch.amount}</span>
                </div>
                <div className="h-[8px] w-full overflow-hidden rounded-full bg-[#e8ede6]">
                  <div
                    className={`h-full rounded-full ${
                      branch.color === "emerald"
                        ? "bg-[#087a55]"
                        : "bg-[#c6932f]"
                    }`}
                    style={{ width: branch.percentWidth }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="col-span-6 flex flex-col gap-[24px]">
          <h2 className="text-[34px] font-bold leading-[42px] tracking-[-0.5px] text-[#17251f]">
            {benefits.title}
          </h2>
          <p className="text-[18px] leading-[28px] text-[#495750]">
            {benefits.subtitle}
          </p>

          <div className="flex flex-col gap-[16px]">
            {benefits.items.map((item) => (
              <div key={item.title} className="flex items-start gap-[16px]">
                <div className="flex size-[32px] shrink-0 items-center justify-center rounded-full bg-[#e4f5eb] text-[#087a55]">
                  <Check className="size-[18px]" aria-hidden="true" />
                </div>
                <div className="flex flex-col">
                  <h3 className="text-[16px] font-semibold leading-[24px] text-[#17251f]">
                    {item.title}
                  </h3>
                  <p className="text-[15px] leading-[24px] text-[#495750]">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
