"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import {
  getPageHref,
  getSwitchLocaleHref,
  type Dictionary,
  type PageRoute,
} from "@/lib/i18n";
import { Button } from "@/components/ui/Button";
import { useModal } from "@/components/ui/ModalContext";

export function SiteHeader({
  dict,
  currentPage,
}: {
  dict: Dictionary;
  currentPage: PageRoute;
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { openModal } = useModal();

  const homeHref = getPageHref(dict.locale, "home");
  const solutionsHref = getPageHref(dict.locale, "solutions");
  const developersHref = `${solutionsHref}#developer-integration`;
  const pricingHref = `${homeHref}#get-started`;
  const switchHref = getSwitchLocaleHref(dict.locale, currentPage);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [mobileMenuOpen]);

  const navItems = [
    { label: dict.nav.home, href: homeHref, active: currentPage === "home" },
    {
      label: dict.nav.solutions,
      href: solutionsHref,
      active: currentPage === "solutions",
    },
    { label: dict.nav.developers, href: developersHref, active: false },
    { label: dict.nav.pricing, href: pricingHref, active: false },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#e2e8e3] bg-white">
      <div className="mx-auto flex w-full max-w-[1240px] items-center justify-between gap-[16px] px-[20px] py-[16px] md:px-[32px]">
        <Link
          href={homeHref}
          className="flex shrink-0 items-center gap-[8px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#087a55]"
        >
          <span className="flex size-[32px] shrink-0 items-center justify-center rounded-[12px] bg-[#087a55] lg:size-[36px]">
            <img
              src="/assets/figma/33be9.svg"
              alt=""
              className="size-[18px] lg:size-[20px]"
              aria-hidden="true"
            />
          </span>
          <span
            className={`whitespace-nowrap text-[16px] font-semibold leading-[24px] text-[#17251f] lg:text-[18px] lg:leading-[26px] ${
              dict.locale === "en" ? "tracking-[-0.45px]" : ""
            }`}
          >
            {dict.brandName}
          </span>
        </Link>

        <nav
          aria-label="Primary"
          className="hidden items-center md:flex md:gap-[24px] lg:gap-[32px]"
        >
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={`whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#087a55] md:text-[13px] md:font-medium md:leading-[18px] md:tracking-[0.2px] lg:text-[15px] lg:font-semibold lg:leading-[20px] lg:tracking-normal ${
                item.active
                  ? "text-[#087a55]"
                  : "text-[#495750] hover:text-[#17251f]"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-[8px] lg:gap-[16px]">
          <div
            className="flex shrink-0 items-center gap-[4px] rounded-[12px] border border-[#e2e8e3] bg-[#f1f4ee] px-[9px] py-[5px]"
            role="group"
            aria-label="Language switcher"
          >
            {dict.locale === "en" ? (
              <>
                <span className="text-[11px] font-semibold leading-[16px] tracking-[0.4px] text-[#087a55] lg:text-[13px] lg:font-medium lg:leading-[18px] lg:tracking-[0.2px]">
                  {dict.langSwitch.enLabel}
                </span>
                <span
                  aria-hidden="true"
                  className="text-[11px] font-semibold leading-[16px] text-[#cbd5ce] lg:text-[13px] lg:font-medium lg:leading-[18px]"
                >
                  |
                </span>
                <Link
                  href={switchHref}
                  lang="ar"
                  hrefLang="ar"
                  className="text-[11px] font-bold leading-[16px] tracking-[0.4px] text-[#495750] transition-colors hover:text-[#17251f] lg:text-[13px] lg:font-medium lg:leading-[18px] lg:tracking-[0.2px]"
                >
                  {dict.langSwitch.arLabel}
                </Link>
              </>
            ) : (
              <>
                <span className="text-[11px] font-semibold leading-[16px] tracking-[0.4px] text-[#087a55] lg:text-[13px] lg:font-medium lg:leading-[18px] lg:tracking-[0.2px]">
                  {dict.langSwitch.arLabel}
                </span>
                <span
                  aria-hidden="true"
                  className="text-[11px] font-semibold leading-[16px] text-[#cbd5ce] lg:text-[13px] lg:font-medium lg:leading-[18px]"
                >
                  |
                </span>
                <Link
                  href={switchHref}
                  lang="en"
                  hrefLang="en"
                  className="text-[11px] font-semibold leading-[16px] tracking-[0.4px] text-[#495750] transition-colors hover:text-[#17251f] lg:text-[13px] lg:font-medium lg:leading-[18px] lg:tracking-[0.2px]"
                >
                  {dict.langSwitch.enLabel}
                </Link>
              </>
            )}
          </div>

          <div className="hidden lg:block">
            <Button
              variant="tertiary"
              size="md"
              onClick={() => openModal("login")}
              className="px-[16px] py-[8px]"
            >
              {dict.nav.login}
            </Button>
          </div>

          <div className="hidden md:block">
            <Button
              variant="primary"
              size="md"
              onClick={() => openModal("getStarted")}
              className="md:px-[17px] md:py-[9px] md:text-[13px] md:font-medium md:leading-[18px] md:tracking-[0.2px] lg:px-[25px] lg:py-[9px] lg:text-[15px] lg:font-semibold lg:leading-[20px] lg:tracking-normal"
            >
              {dict.nav.getStarted}
            </Button>
          </div>

          <button
            type="button"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={
              mobileMenuOpen ? dict.nav.closeMenuLabel : dict.nav.openMenuLabel
            }
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="flex size-[40px] shrink-0 items-center justify-center rounded-[12px] border border-[#e2e8e3] bg-white text-[#17251f] transition-colors hover:bg-[#f1f4ee] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087a55] md:hidden"
          >
            {mobileMenuOpen ? (
              <X className="size-[20px]" aria-hidden="true" />
            ) : (
              <Menu className="size-[20px]" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div
          id="mobile-navigation-drawer"
          className="border-t border-[#e2e8e3] bg-white px-[20px] pb-[20px] pt-[12px] md:hidden"
        >
          <nav aria-label="Mobile" className="flex flex-col gap-[4px]">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`rounded-[12px] px-[12px] py-[10px] text-[15px] font-semibold leading-[20px] transition-colors ${
                  item.active
                    ? "bg-[#e4f5eb] text-[#087a55]"
                    : "text-[#495750] hover:bg-[#f1f4ee] hover:text-[#17251f]"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="mt-[12px] flex flex-col gap-[8px] border-t border-[#e2e8e3] pt-[12px]">
            <Button
              variant="secondary"
              size="md"
              fullWidth
              onClick={() => {
                setMobileMenuOpen(false);
                openModal("login");
              }}
            >
              {dict.nav.login}
            </Button>
            <Button
              variant="primary"
              size="md"
              fullWidth
              onClick={() => {
                setMobileMenuOpen(false);
                openModal("getStarted");
              }}
            >
              {dict.nav.getStarted}
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
