import { Activity, Lock, ShieldCheck } from "lucide-react";
import type { Dictionary } from "@/lib/i18n/types";

const securityIcons = {
  encryption: Lock,
  monitoring: Activity,
  fraud: ShieldCheck,
};

export function SecuritySection({ dict }: { dict: Dictionary }) {
  const { security } = dict.home;

  return (
    <section
      id="security"
      className="hidden w-full border-t border-[#e2e8e3] bg-[#f1f4ee] pb-[72px] pt-[73px] lg:block"
    >
      <div className="mx-auto grid max-w-[1240px] grid-cols-12 items-center gap-[32px] px-[32px]">
        <div className="col-span-5 flex flex-col items-start gap-[16px]">
          <span className="rounded-full bg-[#ffeed8] px-[16px] py-[4px] text-[13px] font-medium leading-[18px] tracking-[0.2px] text-[#5f4100]">
            {security.badge}
          </span>
          <h2 className="text-[34px] font-bold leading-[42px] tracking-[-0.5px] text-[#17251f]">
            {security.title.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h2>
          <p className="text-[15px] leading-[24px] text-[#495750]">
            {security.subtitle}
          </p>
        </div>

        <div className="col-span-7 grid grid-cols-3 gap-[16px]">
          {security.cards.map((card) => {
            const Icon = securityIcons[card.id];
            return (
              <div
                key={card.id}
                className="flex flex-col gap-[8px] rounded-[16px] border border-[#e2e8e3] bg-white p-[25px]"
              >
                <Icon
                  className="size-[24px] text-[#087a55]"
                  aria-hidden="true"
                />
                <h3 className="text-[16px] font-semibold leading-[24px] text-[#17251f]">
                  {card.title}
                </h3>
                <p className="text-[13px] leading-[20px] text-[#495750]">
                  {card.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
