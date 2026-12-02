"use client";

import { CreditCard, Smartphone, Wallet } from "lucide-react";
import { getPageHref, type Dictionary } from "@/lib/i18n";
import { Button } from "@/components/ui/Button";
import { DirectionalArrow } from "@/components/ui/DirectionalArrow";
import { useModal } from "@/components/ui/ModalContext";

export function HomeHeroSection({ dict }: { dict: Dictionary }) {
  const { openModal } = useModal();
  const solutionsHref = getPageHref(dict.locale, "solutions");
  const { home } = dict;

  return (
    <section className="mx-auto w-full max-w-[1240px] px-[20px] py-[32px] md:px-[32px] md:py-[48px] lg:pb-[96px] lg:pt-[96px]">
      <div className="flex flex-col gap-[24px] md:gap-[32px] lg:grid lg:grid-cols-12 lg:items-center lg:gap-[48px]">
        {/* Hero Copy */}
        <div className="flex flex-col items-start gap-[16px] lg:col-span-6 lg:gap-[24px]">
          <div className="inline-flex items-center gap-[4px] rounded-full bg-[#ffeed8] px-[16px] py-[4px]">
            <span
              aria-hidden="true"
              className="size-[6px] shrink-0 rounded-full bg-[#c6932f]"
            />
            <span className="text-[11px] font-semibold leading-[16px] tracking-[0.4px] text-[#5f4100]">
              {home.badge}
            </span>
          </div>

          <h1 className="text-[32px] font-bold leading-[40px] tracking-[-0.5px] text-[#17251f] md:hidden">
            {home.heroTitleLines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h1>

          <h1 className="hidden text-[40px] font-bold leading-[48px] tracking-[-0.8px] text-[#17251f] md:block lg:hidden">
            {home.heroTitleTabletLines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h1>

          <h1 className="hidden text-[52px] font-bold leading-[60px] tracking-[-1.2px] text-[#17251f] lg:block">
            {home.heroTitleLines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h1>

          <p className="max-w-[540px] text-[15px] leading-[24px] text-[#495750] md:max-w-[680px] md:text-[18px] md:leading-[28px]">
            {home.heroSubtitle}
          </p>

          <div className="flex w-full flex-col gap-[8px] pt-[4px] md:w-auto md:flex-row md:flex-wrap md:items-center md:gap-[16px] lg:pt-[8px]">
            <Button
              variant="primary"
              size="lg"
              onClick={() => openModal("getStarted")}
              className="w-full px-[25px] py-[17px] md:w-auto"
            >
              <span>{home.primaryCta}</span>
              <DirectionalArrow locale={dict.locale} />
            </Button>

            <Button
              variant="secondary"
              size="lg"
              href={solutionsHref}
              className="w-full px-[25px] py-[17px] md:w-auto"
            >
              {home.secondaryCta}
            </Button>
          </div>
        </div>

        {/* Hero Dashboard Illustration */}
        <div className="w-full lg:col-span-6">
          {/* Mobile Compact Dashboard (<768px) */}
          <div className="flex flex-col gap-[16px] rounded-[24px] border border-[#e2e8e3] bg-white p-[17px] drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)] md:hidden">
            <div className="flex items-center justify-between">
              <span className="text-[16px] font-semibold leading-[24px] text-[#17251f]">
                {home.dashboard.title}
              </span>
              <span className="rounded-full bg-[#e4f5eb] px-[8px] py-[4px] text-[11px] font-semibold leading-[16px] tracking-[0.4px] text-[#003825]">
                {home.dashboard.statusLiveShort}
              </span>
            </div>

            <div className="flex flex-col gap-[8px]">
              <div className="flex items-center justify-between rounded-[12px] border border-[#e2e8e3] bg-[#f1f4ee] p-[17px]">
                <div className="flex flex-col">
                  <span className="text-[11px] font-semibold leading-[16px] tracking-[0.4px] text-[#495750]">
                    {home.dashboard.kpiVolumeLabel}
                  </span>
                  <span className="text-[20px] font-semibold leading-[28px] tracking-[-0.1px] text-[#17251f]">
                    {home.dashboard.kpiVolumeValue}
                  </span>
                </div>
                <span className="text-[11px] font-semibold leading-[16px] tracking-[0.4px] text-[#087a55]">
                  {home.dashboard.kpiVolumeSubShort}
                </span>
              </div>

              <div className="flex items-center justify-between rounded-[12px] border border-[#e2e8e3] bg-[#f1f4ee] p-[17px]">
                <div className="flex flex-col">
                  <span className="text-[11px] font-semibold leading-[16px] tracking-[0.4px] text-[#495750]">
                    {home.dashboard.kpiPaymentsLabel}
                  </span>
                  <span className="text-[20px] font-semibold leading-[28px] tracking-[-0.1px] text-[#17251f]">
                    {home.dashboard.kpiPaymentsValue}
                  </span>
                </div>
                <span className="text-[11px] font-semibold leading-[16px] tracking-[0.4px] text-[#087a55]">
                  {home.dashboard.kpiPaymentsSubShort}
                </span>
              </div>
            </div>
          </div>

          {/* Tablet Stacked Dashboard (768px..1023px) */}
          <div className="hidden flex-col gap-[16px] rounded-[24px] border border-[#e2e8e3] bg-white p-[25px] shadow-[0px_4px_6px_-1px_rgba(0,0,0,0.1),0px_2px_4px_-2px_rgba(0,0,0,0.1)] md:flex lg:hidden">
            <div className="flex items-center justify-between border-b border-[#e2e8e3] pb-[9px]">
              <div className="flex items-center gap-[8px]">
                <span
                  aria-hidden="true"
                  className="size-[10px] rounded-full bg-[#087a55]"
                />
                <span className="text-[16px] font-semibold leading-[24px] text-[#17251f]">
                  {home.dashboard.title}
                </span>
              </div>
              <span className="rounded-full bg-[#e4f5eb] px-[16px] py-[4px] text-[11px] font-semibold leading-[16px] tracking-[0.4px] text-[#003825]">
                {home.dashboard.statusLiveFull}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-[16px]">
              <div className="flex flex-col gap-[4px] rounded-[16px] border border-[#e2e8e3] bg-[#f1f4ee] p-[17px]">
                <span className="text-[13px] font-medium leading-[18px] tracking-[0.2px] text-[#495750]">
                  {home.dashboard.kpiVolumeLabel}
                </span>
                <span className="text-[24px] font-semibold leading-[32px] tracking-[-0.2px] text-[#17251f]">
                  {home.dashboard.kpiVolumeValue}
                </span>
                <span className="text-[11px] font-semibold leading-[16px] tracking-[0.4px] text-[#087a55]">
                  {home.dashboard.kpiVolumeSub}
                </span>
              </div>

              <div className="flex flex-col gap-[4px] rounded-[16px] border border-[#e2e8e3] bg-[#f1f4ee] p-[17px]">
                <span className="text-[13px] font-medium leading-[18px] tracking-[0.2px] text-[#495750]">
                  {home.dashboard.kpiPaymentsLabel}
                </span>
                <span className="text-[24px] font-semibold leading-[32px] tracking-[-0.2px] text-[#17251f]">
                  {home.dashboard.kpiPaymentsValue}
                </span>
                <span className="text-[11px] font-semibold leading-[16px] tracking-[0.4px] text-[#087a55]">
                  {home.dashboard.kpiPaymentsSub}
                </span>
              </div>
            </div>

            <div className="rounded-[16px] border border-[#e2e8e3] bg-[#f1f4ee] p-[17px]">
              <div className="relative h-[96px] w-full overflow-hidden" dir="ltr">
                <div className="absolute inset-[13.33%_15.59%_16.67%_15.59%]">
                  <img
                    src="/assets/figma/77421.svg"
                    alt=""
                    aria-hidden="true"
                    className="size-full"
                  />
                </div>
                <div className="absolute inset-[8.89%_14.9%_82.22%_83.72%]">
                  <img
                    src="/assets/figma/66063.svg"
                    alt=""
                    aria-hidden="true"
                    className="size-full"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Desktop Rich Dashboard + Floating Card (>=1024px) */}
          <div className="relative hidden h-[638px] lg:block">
            <div className="flex flex-col gap-[16px] rounded-[24px] border border-[#e2e8e3] bg-white p-[25px] shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)]">
              <div className="flex items-center justify-between border-b border-[#e2e8e3] pb-[17px]">
                <div className="flex items-center gap-[8px]">
                  <span
                    aria-hidden="true"
                    className="size-[10px] rounded-full bg-[#087a55]"
                  />
                  <span className="text-[16px] font-semibold leading-[24px] text-[#17251f]">
                    {home.dashboard.title}
                  </span>
                </div>
                <span className="rounded-full bg-[#e4f5eb] px-[16px] py-[4px] text-[11px] font-semibold leading-[16px] tracking-[0.4px] text-[#003825]">
                  {home.dashboard.statusLiveFull}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-[16px]">
                <div className="flex flex-col gap-[4px] rounded-[16px] border border-[#e2e8e3] bg-[#f1f4ee] p-[17px]">
                  <span className="text-[13px] font-medium leading-[18px] tracking-[0.2px] text-[#495750]">
                    {home.dashboard.kpiVolumeLabel}
                  </span>
                  <span className="text-[24px] font-semibold leading-[32px] tracking-[-0.2px] text-[#17251f]">
                    {home.dashboard.kpiVolumeValue}
                  </span>
                  <span className="text-[11px] font-semibold leading-[16px] tracking-[0.4px] text-[#087a55]">
                    {home.dashboard.kpiVolumeSub}
                  </span>
                </div>

                <div className="flex flex-col gap-[4px] rounded-[16px] border border-[#e2e8e3] bg-[#f1f4ee] p-[17px]">
                  <span className="text-[13px] font-medium leading-[18px] tracking-[0.2px] text-[#495750]">
                    {home.dashboard.kpiPaymentsLabel}
                  </span>
                  <span className="text-[24px] font-semibold leading-[32px] tracking-[-0.2px] text-[#17251f]">
                    {home.dashboard.kpiPaymentsValue}
                  </span>
                  <span className="text-[11px] font-semibold leading-[16px] tracking-[0.4px] text-[#087a55]">
                    {home.dashboard.kpiPaymentsSub}
                  </span>
                </div>
              </div>

              <div className="flex flex-col gap-[8px] rounded-[16px] border border-[#e2e8e3] bg-[#f1f4ee] p-[17px]">
                <div className="flex items-center justify-between">
                  <span className="text-[13px] font-medium leading-[18px] tracking-[0.2px] text-[#17251f]">
                    {home.dashboard.chartTitle}
                  </span>
                  <span className="rounded-full bg-[#ffeed8] px-[8px] py-[4px] text-[11px] font-semibold leading-[16px] tracking-[0.4px] text-[#5f4100]">
                    {home.dashboard.chartBadge}
                  </span>
                </div>
                <div
                  className="relative h-[112px] w-full overflow-hidden"
                  dir="ltr"
                >
                  <div className="absolute inset-[22.73%_5.45%_77.27%_5.45%]">
                    <img
                      src="/assets/figma/35636.svg"
                      alt=""
                      aria-hidden="true"
                      className="size-full object-fill"
                    />
                  </div>
                  <div className="absolute inset-[54.55%_5.45%_45.45%_5.45%]">
                    <img
                      src="/assets/figma/35636.svg"
                      alt=""
                      aria-hidden="true"
                      className="size-full object-fill"
                    />
                  </div>
                  <div className="absolute inset-[86.36%_5.45%_13.64%_5.45%]">
                    <img
                      src="/assets/figma/2677d.svg"
                      alt=""
                      aria-hidden="true"
                      className="size-full object-fill"
                    />
                  </div>
                  <div className="absolute inset-[13.64%_7.58%]">
                    <img
                      src="/assets/figma/9cb9d.svg"
                      alt=""
                      aria-hidden="true"
                      className="size-full"
                    />
                  </div>
                  <div className="absolute inset-[13.64%_7.58%_22.73%_7.58%]">
                    <img
                      src="/assets/figma/adf5f.svg"
                      alt=""
                      aria-hidden="true"
                      className="size-full"
                    />
                  </div>
                  <div className="absolute inset-[9.55%_6.62%_82.27%_91.47%]">
                    <img
                      src="/assets/figma/28b31.svg"
                      alt=""
                      aria-hidden="true"
                      className="size-full"
                    />
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-[8px]">
                <span className="text-[13px] font-medium leading-[18px] tracking-[0.2px] text-[#495750]">
                  {home.dashboard.recentTitle}
                </span>

                {home.dashboard.transactions.map((tx, idx) => (
                  <div
                    key={tx.merchant}
                    className={`flex items-center justify-between py-[4px] ${
                      idx === 0 ? "border-b border-[#e2e8e3] pb-[5px]" : ""
                    }`}
                  >
                    <div className="flex items-center gap-[8px]">
                      <div
                        className={`flex size-[32px] shrink-0 items-center justify-center rounded-[12px] ${
                          tx.variant === "emerald"
                            ? "bg-[#e4f5eb] text-[#087a55]"
                            : "bg-[#ffeed8] text-[#c6932f]"
                        }`}
                      >
                        {tx.variant === "emerald" ? (
                          <CreditCard className="size-[18px]" aria-hidden="true" />
                        ) : (
                          <Smartphone className="size-[18px]" aria-hidden="true" />
                        )}
                      </div>
                      <div className="flex flex-col">
                        <span className="text-[13px] font-medium leading-[18px] tracking-[0.2px] text-[#17251f]">
                          {tx.merchant}
                        </span>
                        <span className="text-[13px] leading-[20px] text-[#495750]">
                          {tx.method}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-[8px]">
                      <span className="text-[13px] font-medium leading-[18px] tracking-[0.2px] text-[#17251f]">
                        {tx.amount}
                      </span>
                      <span className="rounded-full bg-[#e4f5eb] px-[8px] py-[4px] text-[11px] font-semibold leading-[16px] tracking-[0.4px] text-[#003825]">
                        {tx.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Floating Corporate Card */}
            <div className="absolute -start-[24px] top-[528px] w-[240px] rounded-[16px] border border-[#087a55] bg-[#064b39] p-[17px] shadow-[0px_20px_25px_-5px_rgba(0,0,0,0.1),0px_8px_10px_-6px_rgba(0,0,0,0.1)]">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold leading-[16px] tracking-[0.4px] text-[#ffeed8]">
                  {home.dashboard.floatingCard.eyebrow}
                </span>
                <Wallet className="size-[18px] text-[#ffeed8]" aria-hidden="true" />
              </div>
              <p className="mt-[4px] text-[18px] font-semibold leading-[26px] text-white">
                {home.dashboard.floatingCard.amount}
              </p>
              <p className="text-[13px] leading-[20px] text-[#d6e6dd]">
                {home.dashboard.floatingCard.sub}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
