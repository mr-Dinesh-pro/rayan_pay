import { getDictionary, getPageHref, type Locale } from "@/lib/i18n";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { HomeHeroSection } from "@/components/home/HomeHeroSection";
import { PaymentMethodsStrip } from "@/components/home/PaymentMethodsStrip";
import { FeaturesSection } from "@/components/home/FeaturesSection";
import { BenefitsSection } from "@/components/home/BenefitsSection";
import { HowItWorksSection } from "@/components/home/HowItWorksSection";
import { SecuritySection } from "@/components/home/SecuritySection";
import { WavyTransitionSection } from "@/components/sections/WavyTransitionSection";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";

export function HomePageView({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const solutionsHref = getPageHref(locale, "solutions");

  return (
    <div className="flex min-h-screen w-full flex-col bg-[#f8f9f5]">
      <SiteHeader dict={dict} currentPage="home" />
      <main className="flex flex-1 flex-col items-center">
        <HomeHeroSection dict={dict} />
        <PaymentMethodsStrip dict={dict} />
        <FeaturesSection dict={dict} />
        <BenefitsSection dict={dict} />
        <HowItWorksSection dict={dict} />
        <SecuritySection dict={dict} />
        <WavyTransitionSection
          locale={locale}
          targetHref={solutionsHref}
          eyebrowDesktop={dict.home.transition.eyebrowDesktop}
          eyebrowTablet={dict.home.transition.eyebrowTablet}
          eyebrowMobile={dict.home.transition.eyebrowMobile}
          linkDesktop={dict.home.transition.linkDesktop}
          linkTablet={dict.home.transition.linkTablet}
          mobileStacked
        />
        <FinalCtaSection
          locale={locale}
          titleLines={dict.home.finalCta.titleDesktop}
          subtitleDesktop={dict.home.finalCta.subtitleDesktop}
          subtitleTablet={dict.home.finalCta.subtitleTablet}
          subtitleMobile={dict.home.finalCta.subtitleMobile}
          buttonLabel={dict.home.finalCta.button}
        />
      </main>
      <SiteFooter dict={dict} currentPage="home" />
    </div>
  );
}
