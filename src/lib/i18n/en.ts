import type { Dictionary } from "./types";

export const en: Dictionary = {
  locale: "en",
  dir: "ltr",
  brandName: "RAYAN PAY",
  nav: {
    home: "Home",
    solutions: "Solutions",
    developers: "Developers",
    pricing: "Pricing",
    login: "Login",
    getStarted: "Get Started",
    openMenuLabel: "Open navigation menu",
    closeMenuLabel: "Close navigation menu",
  },
  langSwitch: {
    enLabel: "EN",
    arLabel: "العربية",
  },
  home: {
    badge: "Saudi Payment Gateway",
    heroTitleLines: [
      "Powering the Future",
      "of Digital Payments",
      "in Saudi Arabia.",
    ],
    heroTitleTabletLines: [
      "Powering the Future of Digital",
      "Payments in Saudi Arabia.",
    ],
    heroSubtitle:
      "One seamless payment platform to accept, manage and grow your business with confidence.",
    primaryCta: "Get Started",
    secondaryCta: "Explore Solutions",
    dashboard: {
      title: "Merchant Overview",
      statusLiveFull: "Live • Riyadh",
      statusLiveShort: "Live",
      kpiVolumeLabel: "Transaction Volume",
      kpiVolumeValue: "SAR 2,480,920",
      kpiVolumeSub: "+18.4% this month",
      kpiVolumeSubShort: "+18.4%",
      kpiPaymentsLabel: "Successful Payments",
      kpiPaymentsValue: "14,820",
      kpiPaymentsSub: "99.4% approval rate",
      kpiPaymentsSubShort: "99.4%",
      chartTitle: "Daily Settlement Revenue (SAR)",
      chartBadge: "Last 7 Days",
      recentTitle: "Recent Transactions",
      transactions: [
        {
          merchant: "Al-Noor Retail",
          method: "mada •••• 4821",
          amount: "SAR 4,250.00",
          status: "Settled",
          variant: "emerald",
        },
        {
          merchant: "Qahwa Roasters",
          method: "Apple Pay •••• 9104",
          amount: "SAR 890.00",
          status: "Settled",
          variant: "gold",
        },
      ],
      floatingCard: {
        eyebrow: "RAYAN CORPORATE",
        amount: "SAR 128,400.00",
        sub: "Instant mada settlement",
      },
    },
    paymentStrip: {
      labelDesktop: "Accept Saudi & global payment methods out of the box",
      labelMobile: "Supported payment methods",
      methods: [
        { id: "mada", label: "mada" },
        { id: "visa", label: "VISA" },
        { id: "mastercard", label: "Mastercard" },
        { id: "applepay", label: "Apple Pay" },
      ],
    },
    features: {
      titleDesktop: [
        "Everything your business needs to",
        "collect and scale payments",
      ],
      titleTablet: "Built to collect and scale payments",
      titleMobile: ["Built to collect and scale", "payments"],
      subtitle:
        "Purpose-built infrastructure for Saudi e-commerce, SaaS, and multi-branch enterprises.",
      items: [
        {
          id: "security",
          title: "Secure Transactions",
          description:
            "End-to-end encryption, card tokenization, and automated risk checks on every SAR payment.",
        },
        {
          id: "checkout",
          title: "Seamless Checkout",
          description:
            "Frictionless Arabic and English checkout flows with one-tap Apple Pay and mada support.",
        },
        {
          id: "analytics",
          title: "Real-Time Analytics",
          description:
            "Track settlement schedules, approval rates, and branch revenue in a unified live view.",
        },
        {
          id: "integration",
          title: "Easy Integration",
          description:
            "Clean REST APIs, webhooks, and ready-made plugins so engineering teams launch in days.",
        },
      ],
    },
    benefits: {
      mockupTitle: "Merchant Settlement & Visibility",
      mockupBadge: "Auto-Reconciled",
      miniKpis: [
        { label: "Payout Cycle", value: "T+1 Day" },
        { label: "Checkout Speed", value: "1.2 sec", accent: true },
        { label: "Active Stores", value: "12 Branches" },
      ],
      branches: [
        {
          name: "Riyadh Flagship Store",
          amount: "SAR 412,800",
          percentWidth: "80%",
          color: "emerald",
        },
        {
          name: "Jeddah Online Hub",
          amount: "SAR 289,450",
          percentWidth: "60%",
          color: "gold",
        },
      ],
      title: "Built for faster collections and complete financial clarity",
      subtitle:
        "Eliminate manual reconciliation and fragmented payment tools. Rayan Pay brings every channel, settlement, and refund into one predictable workflow.",
      items: [
        {
          title: "Simplified Payment Collection",
          description:
            "Consolidate online checkout, payment links, and recurring billing under one Saudi merchant account.",
        },
        {
          title: "Faster Customer Checkout",
          description:
            "Reduce cart abandonment with localized Arabic/English forms and instant wallet confirmation.",
        },
        {
          title: "Better Merchant Visibility",
          description:
            "Monitor real-time settlements, export clean VAT-ready statements, and manage team permissions effortlessly.",
        },
      ],
    },
    howItWorks: {
      titleDesktop: ["Go live in three straightforward", "steps"],
      titleTablet: "Go live in three steps",
      titleMobile: "How it works",
      subtitle:
        "From merchant onboarding to your first settled SAR transaction.",
      steps: [
        {
          num: "1",
          title: "Create your merchant account.",
          description:
            "Submit your Saudi commercial registration details online and access your sandbox dashboard immediately.",
          descriptionShort:
            "Submit your Saudi commercial registration online.",
        },
        {
          num: "2",
          title: "Integrate your payment solution.",
          description:
            "Connect via our REST APIs, hosted checkout, or e-commerce plugins with clear bilingual documentation.",
          descriptionShort: "Connect via REST APIs or hosted checkout.",
        },
        {
          num: "3",
          title: "Start accepting payments.",
          description:
            "Accept mada, Visa, Mastercard, and Apple Pay with automated SAR settlements to your business bank account.",
          descriptionShort: "Receive automated SAR bank settlements.",
        },
      ],
    },
    security: {
      badge: "Security Architecture",
      title: [
        "Engineered for",
        "resilient, protected",
        "payment experiences",
      ],
      subtitle:
        "Security is built into every layer of Rayan Pay—protecting merchant revenues and customer cardholder data without adding checkout friction.",
      cards: [
        {
          id: "encryption",
          title: "Strong Encryption",
          description:
            "TLS-secured transport and tokenized payment credentials keep sensitive data isolated.",
        },
        {
          id: "monitoring",
          title: "24/7 Monitoring",
          description:
            "Continuous transaction telemetry and anomaly alerts across every active merchant endpoint.",
        },
        {
          id: "fraud",
          title: "Fraud Prevention",
          description:
            "Configurable velocity rules, 3D Secure flows, and real-time risk screening before authorization.",
        },
      ],
    },
    transition: {
      eyebrowDesktop:
        "Next on Rayan Pay: Explore our complete suite of Saudi payment solutions",
      eyebrowTablet: "Next: Explore Saudi payment solutions",
      eyebrowMobile: "Next on Rayan Pay",
      linkDesktop: "Continue to Page 2: Solutions",
      linkTablet: "Page 2: Solutions",
    },
    finalCta: {
      titleDesktop: ["Ready to simplify", "your payments?"],
      subtitleDesktop:
        "Launch your Rayan Pay merchant account and start accepting SAR payments with confidence.",
      subtitleTablet: "Start accepting SAR payments with Rayan Pay.",
      subtitleMobile: "Launch your Rayan Pay merchant account today.",
      button: "Get Started",
    },
  },
  solutions: {
    badge: "OUR SOLUTIONS",
    heroTitleLines: [
      "Everything You Need",
      "to Accept Payments,",
      "All in One Place.",
    ],
    heroTitleTabletLines: [
      "Everything You Need to Accept",
      "Payments, All in One Place.",
    ],
    heroSubtitle:
      "Flexible payment solutions designed to help Saudi businesses accept payments and deliver seamless customer experiences.",
    primaryCta: "Talk to Our Team",
    secondaryCta: "Explore Capabilities",
    channelsCard: {
      title: "Unified Payment Channels",
      titleMobile: "Unified Channels",
      status: "All Active",
      kpis: [
        {
          label: "Online Checkout",
          labelMobile: "Checkout",
          value: "SAR 842,150",
          sub: "64% of volume",
          accent: "emerald",
        },
        {
          label: "Links & Invoices",
          labelMobile: "Links",
          value: "SAR 473,900",
          sub: "36% of volume",
          accent: "gold",
        },
      ],
      distributionTitle: "Payment Method Distribution",
      currencyBadge: "SAR Currency",
      legend: ["mada 50%", "Apple Pay 25%", "Cards 25%"],
      activities: [
        {
          title: "Payment Link #RP-904",
          subtitle: "Shared via WhatsApp",
          amount: "SAR 3,180.00",
          status: "Paid",
          variant: "emerald",
        },
        {
          title: "Monthly Plan Renewal",
          subtitle: "Recurring billing",
          amount: "SAR 1,200.00",
          status: "Paid",
          variant: "gold",
        },
      ],
      floatingCard: {
        eyebrow: "INSTANT LINK PAID",
        amount: "SAR 6,450.00",
        sub: "Invoice #INV-2026-881 settled",
      },
    },
    coreSolutions: {
      eyebrow: "CORE PAYMENT SOLUTIONS",
      title: ["Built for every way", "your customers pay."],
      titleMobile: "Core Payment Solutions",
      subtitle:
        "Modular tools that work together seamlessly, from direct web checkout to automated invoicing.",
      items: [
        {
          id: "online",
          title: "Online Payments",
          description:
            "Accept digital payments through secure and seamless online checkout experiences.",
          tone: "emerald",
        },
        {
          id: "links",
          title: "Payment Links",
          description:
            "Create and share payment links with customers through digital channels.",
          tone: "gold",
        },
        {
          id: "ecommerce",
          title: "E-Commerce Integration",
          description:
            "Integrate payment experiences with online stores and commerce platforms.",
          tone: "emerald",
        },
        {
          id: "recurring",
          title: "Recurring Payments",
          description:
            "Support recurring billing and subscription-style payment workflows.",
          tone: "gold",
        },
        {
          id: "invoicing",
          title: "Invoicing and Billing",
          description:
            "Simplify payment collection through digital invoices and billing tools.",
          tone: "emerald",
        },
        {
          id: "analytics",
          title: "Payment Analytics",
          description:
            "Monitor transaction activity and visualize business payment performance.",
          tone: "gold",
        },
      ],
    },
    paymentExperience: {
      eyebrow: "PAYMENT EXPERIENCE",
      title: ["A checkout flow built to", "convert Saudi shoppers."],
      titleMobile: ["Checkout built for Saudi", "shoppers"],
      subtitle:
        "Reduce cart abandonment with fast, localized checkout screens that automatically support Arabic and English, mada, Apple Pay, and international cards.",
      subtitleTablet:
        "Fast, localized checkout screens supporting Arabic and English, mada, Apple Pay, and international cards.",
      checkoutPreview: {
        eyebrow: "CHECKOUT PREVIEW",
        merchantName: "Najd Coffee Supply",
        amount: "SAR 1,450.00",
        tabCard: "mada / Card",
        tabApplePay: "Apple Pay",
        cardNumber: "5412 •••• •••• 8824",
        cardBrand: "mada",
        expiry: "09 / 28",
        cvv: "•••",
        payButton: "Pay SAR 1,450.00",
        paidSuccess: "Payment Approved • Ref #RP-88412",
        resetLabel: "Try another test checkout",
        applePayReady: "Face ID & Touch ID ready • Express SAR settlement",
      },
      highlights: [
        {
          id: "wallets",
          title: "Fast One-Tap Wallets",
          description:
            "Let returning customers complete SAR purchases in seconds with Apple Pay and saved cards.",
          tone: "emerald",
        },
        {
          id: "bilingual",
          title: "Bilingual RTL & LTR Support",
          description:
            "Checkout pages adapt naturally to your customer's preferred language and device.",
          tone: "gold",
        },
      ],
    },
    useCases: {
      eyebrow: "BUSINESS USE CASES",
      title: ["Tailored for modern", "Saudi business models."],
      titleMobile: "Business Use Cases",
      items: [
        {
          id: "ecommerce",
          title: "E-commerce businesses",
          shortTitle: "E-commerce",
          description:
            "High-converting online checkouts with instant mada, Apple Pay, and card acceptance.",
          tone: "emerald",
        },
        {
          id: "retail",
          title: "Retail businesses",
          shortTitle: "Retail",
          description:
            "Unified payment links, QR invoices, and centralized settlement visibility across branches.",
          tone: "gold",
        },
        {
          id: "subscriptions",
          title: "Subscription businesses",
          shortTitle: "Subscriptions",
          description:
            "Automated recurring billing cycles and predictable revenue tracking for SaaS and memberships.",
          tone: "emerald",
        },
        {
          id: "digital",
          title: "Digital service providers",
          shortTitle: "Digital Services",
          description:
            "Shareable payment links and digital invoices to collect client retainers effortlessly.",
          tone: "gold",
        },
      ],
    },
    integration: {
      eyebrow: "DEVELOPER INTEGRATION",
      title: ["Go live in three", "straightforward steps."],
      titleMobile: "Three-step integration",
      steps: [
        {
          num: "1",
          title: "Choose your solution.",
          description:
            "Select hosted checkout, payment links, or direct API integration based on your workflow.",
        },
        {
          num: "2",
          title: "Integrate with your platform.",
          description:
            "Connect using clean REST APIs, webhooks, and sandbox keys in minutes.",
        },
        {
          num: "3",
          title: "Manage your payments.",
          description:
            "Track every SAR settlement, refund, and customer invoice from one dashboard.",
        },
      ],
      buttonDesktop: "Explore Developer Docs",
      buttonTablet: "Developer Docs",
      apiCard: {
        endpoint: "POST /v1/payments",
        statusBadge: "201 Created",
        footerLeft: "Sandbox & production keys included",
        footerRight: "99.99% API Uptime",
        tabletSummary: "POST /v1/payments • SAR",
      },
    },
    transition: {
      eyebrowDesktop:
        "Rayan Pay Platform: Return to Overview or launch your merchant account",
      eyebrowTablet: "Rayan Pay Platform Overview",
      eyebrowMobile: "Page 1 Overview",
      linkDesktop: "Back to Page 1: Home",
      linkTablet: "Back to Page 1: Home",
      linkMobile: "Home",
    },
    finalCta: {
      titleDesktop: [
        "Find the Right Payment",
        "Solution for Your Business.",
      ],
      subtitle:
        "Speak with our Saudi payments specialists or create your merchant account today.",
      button: "Talk to Our Team",
    },
  },
  footer: {
    descriptionDesktop:
      "Modern digital payment infrastructure built in Riyadh for ambitious businesses across Saudi Arabia.",
    descriptionTablet: "Saudi fintech payment gateway.",
    descriptionMobile:
      "Digital payment gateway built in Riyadh for Saudi businesses.",
    descriptionSolutionsMobile:
      "Riyadh • +966 11 000 0000 • support@rayanpay.sa",
    columns: {
      product: {
        title: "Product",
        links: [
          { label: "Payment Gateway", href: "/" },
          { label: "Payment Links", href: "/solutions" },
          { label: "Developer APIs", href: "/solutions#developer-integration" },
          { label: "Pricing", href: "/#get-started" },
        ],
      },
      company: {
        title: "Company",
        links: [
          { label: "About Rayan Pay", href: "/" },
          { label: "Careers", href: "/solutions" },
          { label: "Security", href: "/#security" },
        ],
      },
      support: {
        title: "Support",
        links: [
          { label: "Help Center", href: "/solutions" },
          { label: "Merchant Onboarding", href: "/#how-it-works" },
          { label: "System Status", href: "/#security" },
        ],
      },
      contact: {
        title: "Contact",
        lines: [
          "Riyadh, Saudi Arabia",
          "+966 11 000 0000",
          "support@rayanpay.sa",
        ],
      },
    },
    copyrightDesktop: "© 2026 Rayan Pay. All rights reserved.",
    copyrightMobile: "© 2026 Rayan Pay",
    privacyDesktop: "Privacy Policy",
    privacyMobile: "Privacy",
    termsDesktop: "Terms of Service",
    termsMobile: "Terms",
  },
  modals: {
    getStarted: {
      title: "Start with Rayan Pay",
      subtitle:
        "Create your Saudi merchant sandbox or request a tailored walkthrough with our Riyadh team.",
      companyLabel: "Business Name",
      companyPlaceholder: "e.g. Al-Noor Retail Co.",
      emailLabel: "Work Email",
      emailPlaceholder: "founder@company.sa",
      crLabel: "Commercial Registration (Optional)",
      crPlaceholder: "1010XXXXXX",
      submit: "Request Merchant Access",
      successTitle: "Application Received",
      successMessage:
        "Our Riyadh onboarding specialists have received your details and will send sandbox credentials shortly.",
      close: "Close",
    },
    login: {
      title: "Merchant Portal Login",
      subtitle: "Access your live SAR settlements, payment links, and API keys.",
      emailLabel: "Merchant Email",
      emailPlaceholder: "merchant@company.sa",
      passwordLabel: "Password",
      submit: "Sign In to Dashboard",
      successMessage:
        "Demo portal session verified. Your merchant sandbox preview is ready.",
      close: "Close",
    },
    docs: {
      title: "Rayan Pay REST API",
      subtitle:
        "Create SAR charges with mada, Apple Pay, Visa, and Mastercard using a single endpoint.",
      endpointLabel: "Create Payment Endpoint",
      close: "Close",
    },
  },
};
