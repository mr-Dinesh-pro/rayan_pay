import Link from "next/link";
import { getPageHref, type Dictionary, type PageRoute } from "@/lib/i18n";

export function SiteFooter({
  dict,
  currentPage,
}: {
  dict: Dictionary;
  currentPage: PageRoute;
}) {
  const homeHref = getPageHref(dict.locale, "home");

  if (currentPage === "solutions") {
    return (
      <footer className="w-full border-t border-[#064b39] bg-[#064b39]">
        {/* Mobile Compact Solutions Footer (<768px) */}
        <div className="flex flex-col gap-[16px] px-[20px] py-[32px] md:hidden">
          <Link
            href={homeHref}
            className="text-[16px] font-semibold leading-[24px] text-white"
          >
            {dict.brandName}
          </Link>
          <p className="text-[13px] leading-[20px] text-[#d6e6dd]">
            {dict.footer.descriptionSolutionsMobile}
          </p>
          <p className="text-[13px] leading-[20px] text-[#d6e6dd]">
            {dict.footer.copyrightMobile} • {dict.footer.privacyDesktop} •{" "}
            {dict.footer.termsMobile}
          </p>
        </div>

        {/* Tablet Compact Solutions Footer (768px..1023px) */}
        <div className="hidden flex-col gap-[16px] px-[32px] py-[32px] md:flex lg:hidden">
          <div className="flex items-center justify-between border-b border-[#e4f5eb]/20 pb-[16px]">
            <Link
              href={homeHref}
              className="text-[16px] font-semibold leading-[24px] text-white"
            >
              {dict.brandName}
            </Link>
            <p className="text-[13px] leading-[20px] text-[#d6e6dd]">
              +966 11 000 0000 • support@rayanpay.sa
            </p>
          </div>
          <div className="flex items-center justify-between text-[13px] leading-[20px] text-[#d6e6dd]">
            <p>{dict.footer.copyrightMobile}</p>
            <div className="flex items-center gap-[16px]">
              <Link href={homeHref} className="hover:text-white">
                {dict.footer.privacyDesktop}
              </Link>
              <Link href={homeHref} className="hover:text-white">
                {dict.footer.termsMobile}
              </Link>
            </div>
          </div>
        </div>

        {/* Desktop Full Footer (>=1024px) */}
        <DesktopFooterContent dict={dict} homeHref={homeHref} />
      </footer>
    );
  }

  return (
    <footer className="w-full border-t border-[#064b39] bg-[#064b39]">
      {/* Mobile Home Footer (<768px) */}
      <div className="flex flex-col gap-[24px] px-[20px] py-[32px] md:hidden">
        <div className="flex flex-col gap-[4px]">
          <Link
            href={homeHref}
            className="text-[16px] font-semibold leading-[24px] text-white"
          >
            {dict.brandName}
          </Link>
          <p className="text-[13px] leading-[20px] text-[#d6e6dd]">
            {dict.footer.descriptionMobile}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-[16px]">
          <div className="flex flex-col gap-[4px]">
            <h3 className="text-[13px] font-medium leading-[18px] tracking-[0.2px] text-[#ffeed8]">
              {dict.footer.columns.product.title}
            </h3>
            {dict.footer.columns.product.links.slice(0, 3).map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-[13px] leading-[20px] text-[#d6e6dd] hover:text-white"
              >
                {link.label}
              </Link>
            ))}
          </div>
          <div className="flex flex-col gap-[4px]">
            <h3 className="text-[13px] font-medium leading-[18px] tracking-[0.2px] text-[#ffeed8]">
              {dict.footer.columns.contact.title}
            </h3>
            {dict.footer.columns.contact.lines.slice(1).map((line) => (
              <p
                key={line}
                dir="ltr"
                className={`text-[13px] leading-[20px] text-[#d6e6dd] ${
                  dict.locale === "ar" ? "text-right" : "text-left"
                }`}
              >
                {line}
              </p>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-[#e4f5eb]/20 pt-[17px] text-[13px] leading-[20px] text-[#d6e6dd]">
          <p>{dict.footer.copyrightMobile}</p>
          <div className="flex items-center gap-[16px]">
            <Link href={homeHref} className="hover:text-white">
              {dict.footer.privacyMobile}
            </Link>
            <Link href={homeHref} className="hover:text-white">
              {dict.footer.termsMobile}
            </Link>
          </div>
        </div>
      </div>

      {/* Tablet Home Footer (768px..1023px) */}
      <div className="hidden flex-col gap-[24px] px-[32px] py-[48px] md:flex lg:hidden">
        <div className="grid grid-cols-4 gap-[24px]">
          <div className="flex flex-col gap-[8px]">
            <Link
              href={homeHref}
              className="text-[16px] font-semibold leading-[24px] text-white"
            >
              {dict.brandName}
            </Link>
            <p className="text-[13px] leading-[20px] text-[#d6e6dd]">
              {dict.footer.descriptionTablet}
            </p>
          </div>

          <div className="flex flex-col gap-[4px]">
            <h3 className="text-[13px] font-medium leading-[18px] tracking-[0.2px] text-[#ffeed8]">
              {dict.footer.columns.product.title}
            </h3>
            {dict.footer.columns.product.links.slice(0, 2).map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-[13px] leading-[20px] text-[#d6e6dd] hover:text-white"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="flex flex-col gap-[4px]">
            <h3 className="text-[13px] font-medium leading-[18px] tracking-[0.2px] text-[#ffeed8]">
              {dict.footer.columns.company.title}
            </h3>
            {dict.footer.columns.company.links
              .filter((_, i) => i === 0 || i === 2)
              .map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="text-[13px] leading-[20px] text-[#d6e6dd] hover:text-white"
                >
                  {link.label}
                </Link>
              ))}
          </div>

          <div className="flex flex-col gap-[4px]">
            <h3 className="text-[13px] font-medium leading-[18px] tracking-[0.2px] text-[#ffeed8]">
              {dict.footer.columns.contact.title}
            </h3>
            {dict.footer.columns.contact.lines.slice(1).map((line) => (
              <p
                key={line}
                dir="ltr"
                className={`text-[13px] leading-[20px] text-[#d6e6dd] ${
                  dict.locale === "ar" ? "text-right" : "text-left"
                }`}
              >
                {line}
              </p>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-[#e4f5eb]/20 pt-[17px] text-[13px] leading-[20px] text-[#d6e6dd]">
          <p>{dict.footer.copyrightMobile}</p>
          <div className="flex items-center gap-[16px]">
            <Link href={homeHref} className="hover:text-white">
              {dict.footer.privacyDesktop}
            </Link>
            <Link href={homeHref} className="hover:text-white">
              {dict.footer.termsMobile}
            </Link>
          </div>
        </div>
      </div>

      {/* Desktop Full Footer (>=1024px) */}
      <DesktopFooterContent dict={dict} homeHref={homeHref} />
    </footer>
  );
}

function DesktopFooterContent({
  dict,
  homeHref,
}: {
  dict: Dictionary;
  homeHref: string;
}) {
  return (
    <div className="mx-auto hidden max-w-[1240px] flex-col gap-[32px] px-[32px] pb-[72px] pt-[73px] lg:flex">
      <div className="grid grid-cols-12 gap-[32px]">
        <div className="col-span-4 flex flex-col gap-[16px]">
          <Link href={homeHref} className="flex items-center gap-[8px]">
            <span className="flex size-[32px] shrink-0 items-center justify-center rounded-[12px] bg-[#087a55]">
              <img
                src="/assets/figma/69168.svg"
                alt=""
                className="size-[18px]"
                aria-hidden="true"
              />
            </span>
            <span className="text-[18px] font-semibold leading-[26px] text-white">
              {dict.brandName}
            </span>
          </Link>
          <p className="max-w-[320px] text-[13px] leading-[20px] text-[#d6e6dd]">
            {dict.footer.descriptionDesktop}
          </p>
        </div>

        <div className="col-span-2 flex flex-col gap-[8px]">
          <h3 className="text-[13px] font-medium leading-[18px] tracking-[0.2px] text-[#ffeed8]">
            {dict.footer.columns.product.title}
          </h3>
          {dict.footer.columns.product.links.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-[13px] leading-[20px] text-[#d6e6dd] transition-colors hover:text-white"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="col-span-2 flex flex-col gap-[8px]">
          <h3 className="text-[13px] font-medium leading-[18px] tracking-[0.2px] text-[#ffeed8]">
            {dict.footer.columns.company.title}
          </h3>
          {dict.footer.columns.company.links.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-[13px] leading-[20px] text-[#d6e6dd] transition-colors hover:text-white"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="col-span-2 flex flex-col gap-[8px]">
          <h3 className="text-[13px] font-medium leading-[18px] tracking-[0.2px] text-[#ffeed8]">
            {dict.footer.columns.support.title}
          </h3>
          {dict.footer.columns.support.links.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-[13px] leading-[20px] text-[#d6e6dd] transition-colors hover:text-white"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="col-span-2 flex flex-col gap-[8px]">
          <h3 className="text-[13px] font-medium leading-[18px] tracking-[0.2px] text-[#ffeed8]">
            {dict.footer.columns.contact.title}
          </h3>
          {dict.footer.columns.contact.lines.map((line, idx) => (
            <p
              key={line}
              dir={idx === 1 ? "ltr" : undefined}
              className={`text-[13px] leading-[20px] text-[#d6e6dd] ${
                idx === 1 && dict.locale === "ar" ? "text-right" : ""
              }`}
            >
              {line}
            </p>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-[#e4f5eb]/20 pt-[25px] text-[13px] leading-[20px] text-[#d6e6dd]">
        <p>{dict.footer.copyrightDesktop}</p>
        <div className="flex items-center gap-[24px]">
          <Link href={homeHref} className="transition-colors hover:text-white">
            {dict.footer.privacyDesktop}
          </Link>
          <Link href={homeHref} className="transition-colors hover:text-white">
            {dict.footer.termsDesktop}
          </Link>
        </div>
      </div>
    </div>
  );
}
