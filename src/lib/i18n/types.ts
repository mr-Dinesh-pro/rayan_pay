export type Locale = "en" | "ar";

export type PageRoute = "home" | "solutions";

export interface Dictionary {
  locale: Locale;
  dir: "ltr" | "rtl";
  brandName: string;
  nav: {
    home: string;
    solutions: string;
    developers: string;
    pricing: string;
    login: string;
    getStarted: string;
    openMenuLabel: string;
    closeMenuLabel: string;
  };
  langSwitch: {
    enLabel: string;
    arLabel: string;
  };
  home: {
    badge: string;
    heroTitleLines: string[];
    heroTitleTabletLines: string[];
    heroSubtitle: string;
    primaryCta: string;
    secondaryCta: string;
    dashboard: {
      title: string;
      statusLiveFull: string;
      statusLiveShort: string;
      kpiVolumeLabel: string;
      kpiVolumeValue: string;
      kpiVolumeSub: string;
      kpiVolumeSubShort: string;
      kpiPaymentsLabel: string;
      kpiPaymentsValue: string;
      kpiPaymentsSub: string;
      kpiPaymentsSubShort: string;
      chartTitle: string;
      chartBadge: string;
      recentTitle: string;
      transactions: {
        merchant: string;
        method: string;
        amount: string;
        status: string;
        variant: "emerald" | "gold";
      }[];
      floatingCard: {
        eyebrow: string;
        amount: string;
        sub: string;
      };
    };
    paymentStrip: {
      labelDesktop: string;
      labelMobile: string;
      methods: {
        id: "mada" | "visa" | "mastercard" | "applepay";
        label: string;
      }[];
    };
    features: {
      titleDesktop: string[];
      titleTablet: string;
      titleMobile: string[];
      subtitle: string;
      items: {
        id: "security" | "checkout" | "analytics" | "integration";
        title: string;
        description: string;
      }[];
    };
    benefits: {
      mockupTitle: string;
      mockupBadge: string;
      miniKpis: {
        label: string;
        value: string;
        accent?: boolean;
      }[];
      branches: {
        name: string;
        amount: string;
        percentWidth: string;
        color: "emerald" | "gold";
      }[];
      title: string;
      subtitle: string;
      items: {
        title: string;
        description: string;
      }[];
    };
    howItWorks: {
      titleDesktop: string[];
      titleTablet: string;
      titleMobile: string;
      subtitle: string;
      steps: {
        num: string;
        title: string;
        description: string;
        descriptionShort: string;
      }[];
    };
    security: {
      badge: string;
      title: string[];
      subtitle: string;
      cards: {
        id: "encryption" | "monitoring" | "fraud";
        title: string;
        description: string;
      }[];
    };
    transition: {
      eyebrowDesktop: string;
      eyebrowTablet: string;
      eyebrowMobile: string;
      linkDesktop: string;
      linkTablet: string;
    };
    finalCta: {
      titleDesktop: string[];
      subtitleDesktop: string;
      subtitleTablet: string;
      subtitleMobile: string;
      button: string;
    };
  };
  solutions: {
    badge: string;
    heroTitleLines: string[];
    heroTitleTabletLines: string[];
    heroSubtitle: string;
    primaryCta: string;
    secondaryCta: string;
    channelsCard: {
      title: string;
      titleMobile: string;
      status: string;
      kpis: {
        label: string;
        labelMobile: string;
        value: string;
        sub: string;
        accent: "emerald" | "gold";
      }[];
      distributionTitle: string;
      currencyBadge: string;
      legend: string[];
      activities: {
        title: string;
        subtitle: string;
        amount: string;
        status: string;
        variant: "emerald" | "gold";
      }[];
      floatingCard: {
        eyebrow: string;
        amount: string;
        sub: string;
      };
    };
    coreSolutions: {
      eyebrow: string;
      title: string[];
      titleMobile: string;
      subtitle: string;
      items: {
        id: "online" | "links" | "ecommerce" | "recurring" | "invoicing" | "analytics";
        title: string;
        description: string;
        tone: "emerald" | "gold";
      }[];
    };
    paymentExperience: {
      eyebrow: string;
      title: string[];
      titleMobile: string[];
      subtitle: string;
      subtitleTablet: string;
      checkoutPreview: {
        eyebrow: string;
        merchantName: string;
        amount: string;
        tabCard: string;
        tabApplePay: string;
        cardNumber: string;
        cardBrand: string;
        expiry: string;
        cvv: string;
        payButton: string;
        paidSuccess: string;
        resetLabel: string;
        applePayReady: string;
      };
      highlights: {
        id: "wallets" | "bilingual";
        title: string;
        description: string;
        tone: "emerald" | "gold";
      }[];
    };
    useCases: {
      eyebrow: string;
      title: string[];
      titleMobile: string;
      items: {
        id: "ecommerce" | "retail" | "subscriptions" | "digital";
        title: string;
        shortTitle: string;
        description: string;
        tone: "emerald" | "gold";
      }[];
    };
    integration: {
      eyebrow: string;
      title: string[];
      titleMobile: string;
      steps: {
        num: string;
        title: string;
        description: string;
      }[];
      buttonDesktop: string;
      buttonTablet: string;
      apiCard: {
        endpoint: string;
        statusBadge: string;
        footerLeft: string;
        footerRight: string;
        tabletSummary: string;
      };
    };
    transition: {
      eyebrowDesktop: string;
      eyebrowTablet: string;
      eyebrowMobile: string;
      linkDesktop: string;
      linkTablet: string;
      linkMobile: string;
    };
    finalCta: {
      titleDesktop: string[];
      subtitle: string;
      button: string;
    };
  };
  footer: {
    descriptionDesktop: string;
    descriptionTablet: string;
    descriptionMobile: string;
    descriptionSolutionsMobile: string;
    columns: {
      product: { title: string; links: { label: string; href: string }[] };
      company: { title: string; links: { label: string; href: string }[] };
      support: { title: string; links: { label: string; href: string }[] };
      contact: { title: string; lines: string[] };
    };
    copyrightDesktop: string;
    copyrightMobile: string;
    privacyDesktop: string;
    privacyMobile: string;
    termsDesktop: string;
    termsMobile: string;
  };
  modals: {
    getStarted: {
      title: string;
      subtitle: string;
      companyLabel: string;
      companyPlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      crLabel: string;
      crPlaceholder: string;
      submit: string;
      successTitle: string;
      successMessage: string;
      close: string;
    };
    login: {
      title: string;
      subtitle: string;
      emailLabel: string;
      emailPlaceholder: string;
      passwordLabel: string;
      submit: string;
      successMessage: string;
      close: string;
    };
    docs: {
      title: string;
      subtitle: string;
      endpointLabel: string;
      close: string;
    };
  };
}
