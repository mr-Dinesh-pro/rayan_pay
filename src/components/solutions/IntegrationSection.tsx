"use client";

import { Terminal } from "lucide-react";
import type { Dictionary } from "@/lib/i18n/types";
import { Button } from "@/components/ui/Button";
import { DirectionalArrow } from "@/components/ui/DirectionalArrow";
import { useModal } from "@/components/ui/ModalContext";

export function IntegrationSection({ dict }: { dict: Dictionary }) {
  const { openModal } = useModal();
  const { integration } = dict.solutions;

  return (
    <section
      id="developer-integration"
      className="mx-auto w-full max-w-[1240px] px-[20px] py-[32px] md:px-[32px] md:py-[48px] lg:py-[96px]"
    >
      {/* Mobile & Tablet Stacked Integration (<1024px) */}
      <div className="flex flex-col gap-[16px] md:gap-[24px] lg:hidden">
        <div className="flex flex-col gap-[4px]">
          <h2 className="text-[26px] font-bold leading-[34px] tracking-[-0.3px] text-[#17251f] md:hidden">
            {integration.titleMobile}
          </h2>
          <h2 className="hidden text-[34px] font-bold leading-[42px] tracking-[-0.5px] text-[#17251f] md:block">
            {integration.title.join(" ")}
          </h2>
        </div>

        <div className="flex flex-col gap-[8px] md:gap-[12px]">
          {integration.steps.map((step) => (
            <div
              key={step.num}
              className="flex items-center gap-[8px] rounded-[16px] border border-[#e2e8e3] bg-white p-[17px] md:gap-[16px] md:p-[20px]"
            >
              <span className="flex size-[24px] shrink-0 items-center justify-center rounded-full bg-[#087a55] text-[11px] font-semibold leading-[16px] text-white md:size-[28px] md:text-[13px]">
                {step.num}
              </span>
              <span className="text-[16px] font-semibold leading-[24px] text-[#17251f]">
                {step.title}
              </span>
            </div>
          ))}
        </div>

        {/* Tablet Dark API Banner (768px..1023px) */}
        <div className="hidden items-center justify-between rounded-[16px] bg-[#064b39] p-[20px] md:flex">
          <div className="flex flex-col gap-[4px]">
            <span
              dir="ltr"
              className="text-[13px] font-medium leading-[18px] tracking-[0.2px] text-[#ffeed8]"
            >
              {integration.apiCard.tabletSummary}
            </span>
            <span className="text-[13px] leading-[20px] text-[#d6e6dd]">
              {integration.apiCard.footerLeft}
            </span>
          </div>
          <Button
            variant="primary"
            size="sm"
            onClick={() => openModal("docs")}
          >
            {integration.buttonTablet}
          </Button>
        </div>
      </div>

      {/* Desktop Two-Column Integration (>=1024px) */}
      <div className="hidden grid-cols-12 items-center gap-[48px] px-[32px] lg:grid">
        <div className="col-span-6 flex flex-col items-start gap-[24px]">
          <div className="flex flex-col gap-[8px]">
            <span className="text-[13px] font-medium leading-[18px] tracking-[0.2px] text-[#087a55]">
              {integration.eyebrow}
            </span>
            <h2 className="text-[40px] font-bold leading-[48px] tracking-[-0.8px] text-[#17251f]">
              {integration.title.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </h2>
          </div>

          <div className="flex w-full flex-col gap-[16px]">
            {integration.steps.map((step) => (
              <div
                key={step.num}
                className="flex items-start gap-[16px] rounded-[16px] border border-[#e2e8e3] bg-white p-[25px]"
              >
                <div className="flex size-[32px] shrink-0 items-center justify-center rounded-full bg-[#087a55] text-[13px] font-medium leading-[18px] tracking-[0.2px] text-white">
                  {step.num}
                </div>
                <div className="flex flex-col gap-[4px]">
                  <h3 className="text-[16px] font-semibold leading-[24px] text-[#17251f]">
                    {step.title}
                  </h3>
                  <p className="text-[15px] leading-[24px] text-[#495750]">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <Button
            variant="primary"
            size="lg"
            onClick={() => openModal("docs")}
          >
            <span>{integration.buttonDesktop}</span>
            <DirectionalArrow locale={dict.locale} />
          </Button>
        </div>

        {/* Right Dark API / Code Illustration */}
        <div className="col-span-6 flex flex-col gap-[16px] rounded-[24px] border border-[#087a55] bg-[#064b39] p-[33px] shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)]">
          <div className="flex items-center justify-between border-b border-[#e4f5eb]/20 pb-[17px]">
            <div className="flex items-center gap-[8px]">
              <Terminal
                className="size-[18px] text-[#ffeed8]"
                aria-hidden="true"
              />
              <span
                dir="ltr"
                className="text-[13px] font-medium leading-[18px] tracking-[0.2px] text-[#ffeed8]"
              >
                {integration.apiCard.endpoint}
              </span>
            </div>
            <span className="rounded-full bg-[#087a55] px-[8px] py-[4px] text-[11px] font-semibold leading-[16px] tracking-[0.4px] text-white">
              {integration.apiCard.statusBadge}
            </span>
          </div>

          <pre
            dir="ltr"
            className="overflow-x-auto text-left font-mono text-[13px] leading-[21.13px] text-[#d6e6dd]"
          >{`{
  "amount": 145000,
  "currency": "SAR",
  "method": "mada",
  "description": "Order #RP-2048",
  "callback_url": "https://merchant.sa/webhook",
  "status": "initiated"
}`}</pre>

          <div className="flex items-center justify-between border-t border-[#e4f5eb]/20 pt-[17px]">
            <span className="text-[13px] leading-[20px] text-[#d6e6dd]">
              {integration.apiCard.footerLeft}
            </span>
            <span className="text-[11px] font-semibold leading-[16px] tracking-[0.4px] text-[#ffeed8]">
              {integration.apiCard.footerRight}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
