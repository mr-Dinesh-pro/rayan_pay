"use client";

import { Link2, RefreshCw, Zap } from "lucide-react";
import type { Dictionary } from "@/lib/i18n/types";
import { Button } from "@/components/ui/Button";
import { DirectionalArrow } from "@/components/ui/DirectionalArrow";
import { useModal } from "@/components/ui/ModalContext";

export function SolutionsHeroSection({ dict }: { dict: Dictionary }) {
  const { openModal } = useModal();
  const { solutions } = dict;

  return (
    <section className="mx-auto w-full max-w-[1240px] px-[20px] py-[32px] md:px-[32px] md:py-[48px] lg:pb-[96px] lg:pt-[96px]">
      <div className="flex flex-col gap-[24px] md:gap-[32px] lg:grid lg:grid-cols-12 lg:items-center lg:gap-[48px]">
        {/* Left Copy */}
        <div className="flex flex-col items-start gap-[16px] lg:col-span-6 lg:gap-[24px]">
          <div className="inline-flex items-center gap-[4px] rounded-full bg-[#ffeed8] px-[16px] py-[4px]">
            <span
              aria-hidden="true"
              className="size-[6px] shrink-0 rounded-full bg-[#c6932f]"
            />
            <span className="text-[11px] font-semibold leading-[16px] tracking-[0.4px] text-[#5f4100]">
              {solutions.badge}
            </span>
          </div>

          <h1 className="text-[32px] font-bold leading-[40px] tracking-[-0.5px] text-[#17251f] md:hidden">
            {solutions.heroTitleLines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h1>

          <h1 className="hidden text-[40px] font-bold leading-[48px] tracking-[-0.8px] text-[#17251f] md:block lg:hidden">
            {solutions.heroTitleTabletLines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h1>

          <h1 className="hidden text-[52px] font-bold leading-[60px] tracking-[-1.2px] text-[#17251f] lg:block">
            {solutions.heroTitleLines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h1>

          <p className="max-w-[540px] text-[15px] leading-[24px] text-[#495750] md:max-w-[680px] md:text-[18px] md:leading-[28px]">
            {solutions.heroSubtitle}
          </p>

          <div className="flex w-full flex-col gap-[8px] pt-[4px] md:w-auto md:flex-row md:flex-wrap md:items-center md:gap-[16px] lg:pt-[8px]">
            <Button
              variant="primary"
              size="lg"
              onClick={() => openModal("getStarted")}
              className="w-full px-[25px] py-[17px] md:w-auto"
            >
              <span>{solutions.primaryCta}</span>
              <DirectionalArrow locale={dict.locale} />
            </Button>

            <Button
              variant="secondary"
              size="lg"
              href="#core-solutions"
              className="w-full px-[25px] py-[17px] md:w-auto"
            >
              {solutions.secondaryCta}
            </Button>
          </div>
        </div>

        {/* Right Payment Interface Illustration */}
        <div className="w-full lg:col-span-6">
          {/* Mobile Compact Card (<768px) */}
          <div className="flex flex-col gap-[16px] rounded-[24px] border border-[#e2e8e3] bg-white p-[17px] shadow-[0px_4px_6px_-1px_rgba(0,0,0,0.1),0px_2px_4px_-2px_rgba(0,0,0,0.1)] md:hidden">
            <div className="flex items-center justify-between border-b border-[#e2e8e3] pb-[9px]">
              <span className="text-[16px] font-semibold leading-[24px] text-[#17251f]">
                {solutions.channelsCard.titleMobile}
              </span>
              <span className="rounded-full bg-[#e4f5eb] px-[8px] py-[4px] text-[11px] font-semibold leading-[16px] tracking-[0.4px] text-[#003825]">
                {solutions.channelsCard.status}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-[8px]">
              {solutions.channelsCard.kpis.map((kpi) => (
                <div
                  key={kpi.label}
                  className="flex flex-col rounded-[16px] border border-[#e2e8e3] bg-[#f1f4ee] p-[9px]"
                >
                  <span className="text-[11px] font-semibold leading-[16px] tracking-[0.4px] text-[#495750]">
                    {kpi.labelMobile}
                  </span>
                  <span className="text-[16px] font-semibold leading-[24px] text-[#17251f]">
                    {kpi.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Tablet Stacked Card (768px..1023px) */}
          <div className="hidden flex-col gap-[16px] rounded-[24px] border border-[#e2e8e3] bg-white p-[25px] shadow-[0px_4px_6px_-1px_rgba(0,0,0,0.1),0px_2px_4px_-2px_rgba(0,0,0,0.1)] md:flex lg:hidden">
            <div className="flex items-center justify-between border-b border-[#e2e8e3] pb-[9px]">
              <span className="text-[16px] font-semibold leading-[24px] text-[#17251f]">
                {solutions.channelsCard.title}
              </span>
              <span className="rounded-full bg-[#e4f5eb] px-[16px] py-[4px] text-[11px] font-semibold leading-[16px] tracking-[0.4px] text-[#003825]">
                {solutions.channelsCard.status}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-[16px]">
              {solutions.channelsCard.kpis.map((kpi) => (
                <div
                  key={kpi.label}
                  className="flex flex-col rounded-[16px] border border-[#e2e8e3] bg-[#f1f4ee] p-[17px]"
                >
                  <span className="text-[13px] font-medium leading-[18px] tracking-[0.2px] text-[#495750]">
                    {kpi.label}
                  </span>
                  <span className="text-[24px] font-semibold leading-[32px] tracking-[-0.2px] text-[#17251f]">
                    {kpi.value}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between rounded-[16px] bg-[#064b39] p-[16px]">
              <div className="flex flex-col">
                <span className="text-[11px] font-semibold leading-[16px] tracking-[0.4px] text-[#ffeed8]">
                  {solutions.channelsCard.floatingCard.eyebrow}
                </span>
                <span className="text-[13px] leading-[20px] text-[#d6e6dd]">
                  {solutions.channelsCard.floatingCard.sub}
                </span>
              </div>
              <span className="text-[18px] font-semibold leading-[26px] text-white">
                {solutions.channelsCard.floatingCard.amount}
              </span>
            </div>
          </div>

          {/* Desktop Rich Channels Card + Floating Element (>=1024px) */}
          <div className="relative hidden h-[544px] lg:block">
            <div className="flex flex-col gap-[16px] rounded-[24px] border border-[#e2e8e3] bg-white p-[25px] shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)]">
              <div className="flex items-center justify-between border-b border-[#e2e8e3] pb-[17px]">
                <div className="flex items-center gap-[8px]">
                  <span
                    aria-hidden="true"
                    className="size-[10px] rounded-full bg-[#087a55]"
                  />
                  <span className="text-[16px] font-semibold leading-[24px] text-[#17251f]">
                    {solutions.channelsCard.title}
                  </span>
                </div>
                <span className="rounded-full bg-[#e4f5eb] px-[16px] py-[4px] text-[11px] font-semibold leading-[16px] tracking-[0.4px] text-[#003825]">
                  {solutions.channelsCard.status}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-[16px]">
                {solutions.channelsCard.kpis.map((kpi) => (
                  <div
                    key={kpi.label}
                    className="flex flex-col gap-[4px] rounded-[16px] border border-[#e2e8e3] bg-[#f1f4ee] p-[17px]"
                  >
                    <span className="text-[13px] font-medium leading-[18px] tracking-[0.2px] text-[#495750]">
                      {kpi.label}
                    </span>
                    <span className="text-[24px] font-semibold leading-[32px] tracking-[-0.2px] text-[#17251f]">
                      {kpi.value}
                    </span>
                    <span
                      className={`text-[11px] font-semibold leading-[16px] tracking-[0.4px] ${
                        kpi.accent === "emerald"
                          ? "text-[#087a55]"
                          : "text-[#5f4100]"
                      }`}
                    >
                      {kpi.sub}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex flex-col gap-[8px] rounded-[16px] border border-[#e2e8e3] bg-[#f1f4ee] p-[17px]">
                <div className="flex items-center justify-between">
                  <span className="text-[13px] font-medium leading-[18px] tracking-[0.2px] text-[#17251f]">
                    {solutions.channelsCard.distributionTitle}
                  </span>
                  <span className="rounded-full bg-[#ffeed8] px-[8px] py-[4px] text-[11px] font-semibold leading-[16px] tracking-[0.4px] text-[#5f4100]">
                    {solutions.channelsCard.currencyBadge}
                  </span>
                </div>

                <div className="flex h-[12px] w-full overflow-hidden rounded-full bg-[#e8ede6]">
                  <div className="h-full w-1/2 bg-[#087a55]" />
                  <div className="h-full w-1/4 bg-[#c6932f]" />
                  <div className="h-full w-1/4 bg-[#064b39]" />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-y-[8px] pt-[4px] text-[13px] leading-[20px] text-[#495750]">
                  {solutions.channelsCard.legend.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-[8px]">
                {solutions.channelsCard.activities.map((act, idx) => (
                  <div
                    key={act.title}
                    className={`flex items-center justify-between py-[4px] ${
                      idx === 0 ? "border-b border-[#e2e8e3] pb-[5px]" : ""
                    }`}
                  >
                    <div className="flex items-center gap-[8px]">
                      <div
                        className={`flex size-[32px] shrink-0 items-center justify-center rounded-[12px] ${
                          act.variant === "emerald"
                            ? "bg-[#e4f5eb] text-[#087a55]"
                            : "bg-[#ffeed8] text-[#c6932f]"
                        }`}
                      >
                        {act.variant === "emerald" ? (
                          <Link2 className="size-[18px]" aria-hidden="true" />
                        ) : (
                          <RefreshCw className="size-[18px]" aria-hidden="true" />
                        )}
                      </div>
                      <div className="flex flex-col">
                        <span className="text-[13px] font-medium leading-[18px] tracking-[0.2px] text-[#17251f]">
                          {act.title}
                        </span>
                        <span className="text-[13px] leading-[20px] text-[#495750]">
                          {act.subtitle}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-[8px]">
                      <span className="text-[13px] font-medium leading-[18px] tracking-[0.2px] text-[#17251f]">
                        {act.amount}
                      </span>
                      <span className="rounded-full bg-[#e4f5eb] px-[8px] py-[4px] text-[11px] font-semibold leading-[16px] tracking-[0.4px] text-[#003825]">
                        {act.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Floating Instant Link Paid Card */}
            <div className="absolute -start-[24px] top-[434px] w-[256px] rounded-[16px] border border-[#087a55] bg-[#064b39] p-[17px] shadow-[0px_20px_25px_-5px_rgba(0,0,0,0.1),0px_8px_10px_-6px_rgba(0,0,0,0.1)]">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold leading-[16px] tracking-[0.4px] text-[#ffeed8]">
                  {solutions.channelsCard.floatingCard.eyebrow}
                </span>
                <Zap className="size-[18px] text-[#ffeed8]" aria-hidden="true" />
              </div>
              <p className="mt-[4px] text-[18px] font-semibold leading-[26px] text-white">
                {solutions.channelsCard.floatingCard.amount}
              </p>
              <p className="text-[13px] leading-[20px] text-[#d6e6dd]">
                {solutions.channelsCard.floatingCard.sub}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
