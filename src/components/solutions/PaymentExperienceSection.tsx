"use client";

import { useState } from "react";
import { CheckCircle2, CreditCard, Globe, Lock, Smartphone, Zap } from "lucide-react";
import type { Dictionary } from "@/lib/i18n/types";

export function PaymentExperienceSection({ dict }: { dict: Dictionary }) {
  const [selectedTab, setSelectedTab] = useState<"card" | "applePay">("card");
  const [paid, setPaid] = useState(false);

  const { paymentExperience } = dict.solutions;
  const preview = paymentExperience.checkoutPreview;

  return (
    <section className="mx-auto w-full max-w-[1240px] px-[20px] py-[32px] md:px-[32px] md:py-[48px] lg:py-[96px]">
      <div className="flex flex-col gap-[16px] md:gap-[24px] lg:grid lg:grid-cols-12 lg:items-center lg:gap-[48px]">
        {/* Mobile & Tablet Heading Above Card */}
        <div className="flex flex-col gap-[8px] lg:hidden">
          <span className="text-[13px] font-medium leading-[18px] tracking-[0.2px] text-[#087a55]">
            {paymentExperience.eyebrow}
          </span>
          <h2 className="text-[26px] font-bold leading-[34px] tracking-[-0.3px] text-[#17251f] md:hidden">
            {paymentExperience.titleMobile.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h2>
          <h2 className="hidden text-[34px] font-bold leading-[42px] tracking-[-0.5px] text-[#17251f] md:block">
            {paymentExperience.title.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h2>
          <p className="hidden text-[15px] leading-[24px] text-[#495750] md:block">
            {paymentExperience.subtitleTablet}
          </p>
        </div>

        {/* Left Interactive Checkout Interface Mockup */}
        <div className="w-full lg:col-span-6">
          <div className="flex flex-col gap-[8px] rounded-[24px] border border-[#e2e8e3] bg-white p-[17px] shadow-[0px_4px_6px_-1px_rgba(0,0,0,0.08)] md:gap-[16px] md:p-[25px] lg:p-[33px] lg:shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)]">
            <div className="flex items-center justify-between md:border-b md:border-[#e2e8e3] md:pb-[17px]">
              <div className="flex flex-col">
                <span className="hidden text-[11px] font-semibold leading-[16px] tracking-[0.4px] text-[#495750] lg:block">
                  {preview.eyebrow}
                </span>
                <span className="text-[16px] font-semibold leading-[24px] text-[#17251f] lg:text-[18px] lg:leading-[26px]">
                  {preview.merchantName}
                </span>
              </div>
              <span className="text-[16px] font-semibold leading-[24px] text-[#087a55] md:text-[20px] md:leading-[28px] lg:text-[24px] lg:leading-[32px] lg:tracking-[-0.2px]">
                {preview.amount}
              </span>
            </div>

            {/* Express Method Tabs (Desktop) */}
            <div className="hidden grid-cols-2 gap-[8px] lg:grid">
              <button
                type="button"
                onClick={() => {
                  setSelectedTab("card");
                  setPaid(false);
                }}
                aria-pressed={selectedTab === "card"}
                className={`flex cursor-pointer items-center justify-center gap-[4px] rounded-[12px] border px-[17px] py-[9px] text-[13px] font-medium leading-[18px] tracking-[0.2px] transition-colors ${
                  selectedTab === "card"
                    ? "border-[#087a55] bg-[#e4f5eb] text-[#003825]"
                    : "border-[#e2e8e3] bg-[#f1f4ee] text-[#17251f] hover:bg-[#e8ede6]"
                }`}
              >
                <CreditCard className="size-[18px]" aria-hidden="true" />
                <span>{preview.tabCard}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setSelectedTab("applePay");
                  setPaid(false);
                }}
                aria-pressed={selectedTab === "applePay"}
                className={`flex cursor-pointer items-center justify-center gap-[4px] rounded-[12px] border px-[17px] py-[9px] text-[13px] font-medium leading-[18px] tracking-[0.2px] transition-colors ${
                  selectedTab === "applePay"
                    ? "border-[#087a55] bg-[#e4f5eb] text-[#003825]"
                    : "border-[#e2e8e3] bg-[#f1f4ee] text-[#17251f] hover:bg-[#e8ede6]"
                }`}
              >
                <Smartphone className="size-[18px]" aria-hidden="true" />
                <span>{preview.tabApplePay}</span>
              </button>
            </div>

            {/* Card Input Preview (Tablet & Desktop) */}
            {selectedTab === "card" ? (
              <div className="hidden flex-col gap-[8px] md:flex">
                <div className="flex items-center justify-between rounded-[12px] border border-[#e2e8e3] bg-[#f1f4ee] px-[17px] py-[9px]">
                  <span
                    dir="ltr"
                    className="text-[15px] leading-[24px] text-[#17251f]"
                  >
                    {preview.cardNumber}
                  </span>
                  <span className="text-[11px] font-semibold leading-[16px] tracking-[0.4px] text-[#087a55]">
                    {preview.cardBrand}
                  </span>
                </div>
                <div className="hidden grid-cols-2 gap-[8px] lg:grid">
                  <div className="rounded-[12px] border border-[#e2e8e3] bg-[#f1f4ee] px-[17px] py-[9px]">
                    <span
                      dir="ltr"
                      className="text-[15px] leading-[24px] text-[#17251f]"
                    >
                      {preview.expiry}
                    </span>
                  </div>
                  <div className="rounded-[12px] border border-[#e2e8e3] bg-[#f1f4ee] px-[17px] py-[9px]">
                    <span className="text-[15px] leading-[24px] text-[#17251f]">
                      {preview.cvv}
                    </span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="hidden items-center justify-center rounded-[12px] border border-[#e2e8e3] bg-[#f1f4ee] px-[17px] py-[28px] text-center text-[13px] font-medium text-[#17251f] lg:flex">
                {preview.applePayReady}
              </div>
            )}

            {/* Pay Button / Success Feedback */}
            {paid ? (
              <div className="flex flex-col gap-[8px]">
                <div className="flex w-full items-center justify-center gap-[8px] rounded-[12px] border border-[#087a55] bg-[#e4f5eb] px-[24px] py-[12px] text-[14px] font-semibold text-[#003825]">
                  <CheckCircle2 className="size-[18px] text-[#087a55]" aria-hidden="true" />
                  <span>{preview.paidSuccess}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setPaid(false)}
                  className="cursor-pointer text-center text-[12px] font-medium text-[#087a55] underline hover:opacity-80"
                >
                  {preview.resetLabel}
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setPaid(true)}
                className="flex w-full cursor-pointer items-center justify-center gap-[8px] rounded-[12px] bg-[#087a55] px-[24px] py-[10px] text-[15px] font-semibold leading-[20px] text-white transition-colors hover:bg-[#066345] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087a55] lg:py-[16px]"
              >
                <Lock className="hidden size-[18px] lg:inline-block" aria-hidden="true" />
                <span>{preview.payButton}</span>
              </button>
            )}
          </div>
        </div>

        {/* Right Content (Desktop >=1024px) */}
        <div className="hidden flex-col gap-[24px] lg:col-span-6 lg:flex">
          <div className="flex flex-col gap-[8px]">
            <span className="text-[13px] font-medium leading-[18px] tracking-[0.2px] text-[#087a55]">
              {paymentExperience.eyebrow}
            </span>
            <h2 className="text-[40px] font-bold leading-[48px] tracking-[-0.8px] text-[#17251f]">
              {paymentExperience.title.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </h2>
          </div>

          <p className="text-[18px] leading-[28px] text-[#495750]">
            {paymentExperience.subtitle}
          </p>

          <div className="flex flex-col gap-[16px] pt-[4px]">
            {paymentExperience.highlights.map((item) => {
              const Icon = item.id === "wallets" ? Zap : Globe;
              const isEmerald = item.tone === "emerald";
              return (
                <div key={item.id} className="flex items-start gap-[16px]">
                  <div
                    className={`flex size-[32px] shrink-0 items-center justify-center rounded-[12px] ${
                      isEmerald
                        ? "bg-[#e4f5eb] text-[#087a55]"
                        : "bg-[#ffeed8] text-[#c6932f]"
                    }`}
                  >
                    <Icon className="size-[18px]" aria-hidden="true" />
                  </div>
                  <div className="flex flex-col gap-[4px]">
                    <h3 className="text-[16px] font-semibold leading-[24px] text-[#17251f]">
                      {item.title}
                    </h3>
                    <p className="text-[15px] leading-[24px] text-[#495750]">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
