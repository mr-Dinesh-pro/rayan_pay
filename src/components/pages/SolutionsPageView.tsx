import { getDictionary, getPageHref, type Locale } from "@/lib/i18n";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SolutionsHeroSection } from "@/components/solutions/SolutionsHeroSection";
import { CoreSolutionsSection } from "@/components/solutions/CoreSolutionsSection";
import { PaymentExperienceSection } from "@/components/solutions/PaymentExperienceSection";
import { UseCasesSection } from "@/components/solutions/UseCasesSection";
import { IntegrationSection } from "@/components/solutions/IntegrationSection";
import { WavyTransitionSection } from "@/components/sections/WavyTransitionSection";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";

export function SolutionsPageView({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const homeHref = getPageHref(locale, "home");

  return (
    <div className="flex min-h-screen w-full flex-col bg-[#f8f9f5]">
      <SiteHeader dict={dict} currentPage="solutions" />
      <main className="flex flex-1 flex-col items-center">
        <SolutionsHeroSection dict={dict} />
        <CoreSolutionsSection dict={dict} />
        <PaymentExperienceSection dict={dict} />
        <UseCasesSection dict={dict} />
        <IntegrationSection dict={dict} />
        <WavyTransitionSection
          locale={locale}
          targetHref={homeHref}
          reverseArrow
          eyebrowDesktop={dict.solutions.transition.eyebrowDesktop}
          eyebrowTablet={dict.solutions.transition.eyebrowTablet}
          eyebrowMobile={dict.solutions.transition.eyebrowMobile}
          linkDesktop={dict.solutions.transition.linkDesktop}
          linkTablet={dict.solutions.transition.linkTablet}
          linkMobile={dict.solutions.transition.linkMobile}
        />
        <FinalCtaSection
          locale={locale}
          titleLines={dict.solutions.finalCta.titleDesktop}
          subtitleDesktop={dict.solutions.finalCta.subtitle}
          buttonLabel={dict.solutions.finalCta.button}
          hideMobileSubtitle
        />
      </main>
      <SiteFooter dict={dict} currentPage="solutions" />
    </div>
  );
}
