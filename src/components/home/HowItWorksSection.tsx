import type { Dictionary } from "@/lib/i18n/types";

export function HowItWorksSection({ dict }: { dict: Dictionary }) {
  const { howItWorks } = dict.home;

  return (
    <section
      id="how-it-works"
      className="w-full border-t border-[#e2e8e3] bg-white px-[20px] py-[32px] md:border-t-0 md:bg-transparent md:px-[32px] md:py-[48px] lg:py-[96px]"
    >
      <div className="mx-auto flex w-full max-w-[1240px] flex-col gap-[16px] md:gap-[24px] lg:gap-[32px] lg:px-[32px]">
        <div className="flex max-w-[576px] flex-col gap-[8px]">
          <h2 className="text-[26px] font-bold leading-[34px] tracking-[-0.3px] text-[#17251f] md:hidden">
            {howItWorks.titleMobile}
          </h2>
          <h2 className="hidden text-[34px] font-bold leading-[42px] tracking-[-0.5px] text-[#17251f] md:block lg:hidden">
            {howItWorks.titleTablet}
          </h2>
          <h2 className="hidden text-[34px] font-bold leading-[42px] tracking-[-0.5px] text-[#17251f] lg:block">
            {howItWorks.titleDesktop.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h2>
          <p className="hidden text-[18px] leading-[28px] text-[#495750] lg:block">
            {howItWorks.subtitle}
          </p>
        </div>

        {/* Mobile List (<768px) */}
        <div className="flex flex-col gap-[16px] md:hidden">
          {howItWorks.steps.map((step) => (
            <div key={step.num} className="flex items-start gap-[16px]">
              <div className="flex size-[32px] shrink-0 items-center justify-center rounded-full bg-[#087a55] text-[13px] font-medium leading-[18px] tracking-[0.2px] text-white">
                {step.num}
              </div>
              <div className="flex flex-col">
                <h3 className="text-[16px] font-semibold leading-[24px] text-[#17251f]">
                  {step.title}
                </h3>
                <p className="text-[13px] leading-[20px] text-[#495750]">
                  {step.descriptionShort}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Tablet & Desktop 3-Column Cards (>=768px) */}
        <div className="hidden grid-cols-3 gap-[16px] md:grid lg:gap-[24px]">
          {howItWorks.steps.map((step) => (
            <div
              key={step.num}
              className="flex flex-col gap-[8px] rounded-[16px] border border-[#e2e8e3] bg-white p-[25px] lg:gap-[16px] lg:p-[33px]"
            >
              <div className="flex size-[36px] shrink-0 items-center justify-center rounded-full bg-[#087a55] text-[16px] font-semibold leading-[24px] text-white lg:size-[40px]">
                {step.num}
              </div>
              <h3 className="text-[16px] font-semibold leading-[24px] text-[#17251f] lg:text-[18px] lg:leading-[26px]">
                {step.title}
              </h3>
              <p className="text-[13px] leading-[20px] text-[#495750] lg:hidden">
                {step.descriptionShort}
              </p>
              <p className="hidden text-[15px] leading-[24px] text-[#495750] lg:block">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
