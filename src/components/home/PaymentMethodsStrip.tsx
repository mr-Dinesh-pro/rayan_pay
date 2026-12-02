import type { Dictionary } from "@/lib/i18n/types";

export function PaymentMethodsStrip({ dict }: { dict: Dictionary }) {
  const { paymentStrip } = dict.home;

  return (
    <section
      aria-label={paymentStrip.labelDesktop}
      className="w-full border-y border-[#e2e8e3] bg-white px-[20px] py-[25px] md:px-[32px] md:py-[33px] lg:py-[49px]"
    >
      <div className="mx-auto flex w-full max-w-[1240px] flex-col items-center gap-[16px] lg:flex-row lg:justify-between lg:px-[32px]">
        <p className="text-center text-[13px] font-medium leading-[18px] tracking-[0.2px] text-[#495750] md:hidden">
          {paymentStrip.labelMobile}
        </p>
        <p className="hidden text-center text-[13px] font-medium leading-[18px] tracking-[0.2px] text-[#495750] md:block lg:text-start lg:text-[15px] lg:font-semibold lg:leading-[20px] lg:tracking-normal">
          {paymentStrip.labelDesktop}
        </p>

        <div className="grid w-full grid-cols-2 gap-[8px] md:flex md:items-center md:justify-center lg:w-auto lg:flex-wrap lg:gap-[16px]">
          {paymentStrip.methods.map((method) => (
            <div
              key={method.id}
              className="flex h-[42px] items-center justify-center gap-[6px] rounded-[12px] border border-[#e2e8e3] bg-[#f8f9f5] px-[17px] py-[9px] md:flex-1 lg:h-auto lg:flex-initial lg:gap-[8px] lg:px-[25px]"
            >
              {method.id === "mada" && (
                <span
                  aria-hidden="true"
                  className="size-[8px] shrink-0 rounded-full bg-[#087a55] lg:size-[10px]"
                />
              )}
              {method.id === "mastercard" && (
                <img
                  src="/assets/figma/6be8c.svg"
                  alt=""
                  aria-hidden="true"
                  className="h-[12px] w-[20px] shrink-0 lg:h-[16px] lg:w-[26px]"
                />
              )}
              {method.id === "applepay" && (
                <img
                  src="/assets/figma/461d4.svg"
                  alt=""
                  aria-hidden="true"
                  className="size-[16px] shrink-0 lg:size-[18px]"
                />
              )}
              <span
                className={`whitespace-nowrap text-[16px] font-semibold leading-[24px] text-[#17251f] ${
                  method.id === "visa" ? "lg:tracking-[0.8px]" : ""
                }`}
              >
                {method.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
