import type { Dictionary } from "./types";

export const ar: Dictionary = {
  locale: "ar",
  dir: "rtl",
  brandName: "ريان باي",
  nav: {
    home: "الرئيسية",
    solutions: "الحلول",
    developers: "المطورون",
    pricing: "الأسعار",
    login: "تسجيل الدخول",
    getStarted: "ابدأ الآن",
    openMenuLabel: "فتح قائمة التنقل",
    closeMenuLabel: "إغلاق قائمة التنقل",
  },
  langSwitch: {
    enLabel: "EN",
    arLabel: "العربية",
  },
  home: {
    badge: "بوابة دفع سعودية متكاملة",
    heroTitleLines: [
      "تمكين مستقبل المدفوعات",
      "الرقمية في المملكة",
      "العربية السعودية.",
    ],
    heroTitleTabletLines: [
      "تمكين مستقبل المدفوعات الرقمية",
      "في المملكة العربية السعودية.",
    ],
    heroSubtitle:
      "منصة مدفوعات متكاملة لقبول المدفوعات وإدارتها وتنمية أعمالك بكل ثقة وأمان.",
    primaryCta: "ابدأ الآن",
    secondaryCta: "استكشف الحلول",
    dashboard: {
      title: "نظرة عامة على التاجر",
      statusLiveFull: "مباشر • الرياض",
      statusLiveShort: "مباشر",
      kpiVolumeLabel: "حجم المعاملات",
      kpiVolumeValue: "٢٬٤٨٠٬٩٢٠ ر.س",
      kpiVolumeSub: "+١٨٫٤٪ هذا الشهر",
      kpiVolumeSubShort: "+١٨٫٤٪",
      kpiPaymentsLabel: "المدفوعات الناجحة",
      kpiPaymentsValue: "١٤٬٨٢٠",
      kpiPaymentsSub: "٩٩٫٤٪ نسبة القبول",
      kpiPaymentsSubShort: "٩٩٫٤٪",
      chartTitle: "إيرادات التسوية اليومية (ر.س)",
      chartBadge: "آخر ٧ أيام",
      recentTitle: "أحدث المعاملات",
      transactions: [
        {
          merchant: "متاجر النور",
          method: "مدى •••• ٤٨٢١",
          amount: "٤٬٢٥٠٫٠٠ ر.س",
          status: "مكتملة",
          variant: "emerald",
        },
        {
          merchant: "محمصة قهوة",
          method: "Apple Pay •••• ٩١٠٤",
          amount: "٨٩٠٫٠٠ ر.س",
          status: "مكتملة",
          variant: "gold",
        },
      ],
      floatingCard: {
        eyebrow: "حساب الشركات",
        amount: "١٢٨٬٤٠٠٫٠٠ ر.س",
        sub: "تسوية فورية عبر مدى",
      },
    },
    paymentStrip: {
      labelDesktop: "اقبل وسائل الدفع السعودية والعالمية بسهولة تامة",
      labelMobile: "وسائل الدفع المدعومة",
      methods: [
        { id: "mada", label: "مدى mada" },
        { id: "visa", label: "VISA" },
        { id: "mastercard", label: "Mastercard" },
        { id: "applepay", label: "Apple Pay" },
      ],
    },
    features: {
      titleDesktop: [
        "كل ما تحتاجه لتسريع تحصيل المدفوعات وتوسيع",
        "أعمالك",
      ],
      titleTablet: "كل ما تحتاجه لتسريع المدفوعات",
      titleMobile: ["حلول متكاملة لتحصيل", "المدفوعات"],
      subtitle:
        "بنية تقنية مصممة خصيصاً للتجارة الإلكترونية والشركات والمنصات السعودية.",
      items: [
        {
          id: "security",
          title: "معاملات آمنة",
          description:
            "تشفير كامل وترميز للبطاقات وفحص تلقائي للمخاطر في كل عملية دفع بالريال السعودي.",
        },
        {
          id: "checkout",
          title: "دفع سلس وسريع",
          description:
            "تجربة دفع مخصصة بالعربية والإنجليزية مع دعم الدفع السريع عبر Apple Pay ومدى.",
        },
        {
          id: "analytics",
          title: "تحليلات فورية",
          description:
            "راقب جداول التسوية ونسب القبول وإيرادات الفروع من لوحة تحكم موحدة لحظة بلحظة.",
        },
        {
          id: "integration",
          title: "ربط برمجي سهل",
          description:
            "واجهات برمجة تطبيقات واضحة وإشعارات فورية وإضافات جاهزة لتبدأ خلال أيام.",
        },
      ],
    },
    benefits: {
      mockupTitle: "التسوية المالية ووضوح الأداء",
      mockupBadge: "مطابقة تلقائية",
      miniKpis: [
        { label: "دورة التحويل", value: "يوم واحد" },
        { label: "سرعة الدفع", value: "١٫٢ ثانية", accent: true },
        { label: "الفروع النشطة", value: "١٢ فرعاً" },
      ],
      branches: [
        {
          name: "فرع الرياض الرئيسي",
          amount: "٤١٢٬٨٠٠ ر.س",
          percentWidth: "80%",
          color: "emerald",
        },
        {
          name: "متجر جدة الإلكتروني",
          amount: "٢٨٩٬٤٥٠ ر.س",
          percentWidth: "60%",
          color: "gold",
        },
      ],
      title: "تحصيل أسرع ووضوح مالي كامل لأعمالك",
      subtitle:
        "تخلص من المطابقة اليدوية وتعدد أنظمة الدفع. تجمع ريان باي جميع قنوات البيع والتسويات في تجربة واحدة موثوقة.",
      items: [
        {
          title: "تبسيط تحصيل المدفوعات",
          description:
            "اجمع الدفع الإلكتروني وروابط السداد والفواتير الدورية في حساب تاجر واحد.",
        },
        {
          title: "إتمام دفع أسرع للعملاء",
          description:
            "قلل من ترك سلة التسوق بفضل النماذج العربية السريعة والمحافظ الرقمية.",
        },
        {
          title: "رؤية أوضح للتاجر",
          description:
            "تابع التسويات الفورية وصدّر تقارير مالية منظمة وأدر صلاحيات فريقك بسهولة.",
        },
      ],
    },
    howItWorks: {
      titleDesktop: ["ابدأ استقبال المدفوعات في ثلاث خطوات"],
      titleTablet: "ابدأ في ثلاث خطوات",
      titleMobile: "كيف تبدأ",
      subtitle: "من تسجيل حساب التاجر إلى أول عملية تسوية بالريال السعودي.",
      steps: [
        {
          num: "١",
          title: "أنشئ حساب التاجر الخاص بك",
          description:
            "ارفع بيانات السجل التجاري إلكترونياً واحصل على بيئة التجربة فوراً.",
          descriptionShort: "ارفع بيانات السجل التجاري إلكترونياً.",
        },
        {
          num: "٢",
          title: "اربط حلول الدفع بمتجرك",
          description:
            "قم بالربط عبر واجهات API أو صفحة الدفع المستضافة مع توثيق تقني شامل.",
          descriptionShort: "قم بالربط عبر واجهات API أو الدفع المستضاف.",
        },
        {
          num: "٣",
          title: "ابدأ قبول المدفوعات فوراً",
          description:
            "استقبل مدفوعات مدى وفيزا وماستركارد وApple Pay مع تسوية تلقائية لحسابك البنكي.",
          descriptionShort: "استقبل التسويات الآلية بالريال لحسابك البنكي.",
        },
      ],
    },
    security: {
      badge: "البنية الأمنية",
      title: ["مصممة لتجربة دفع", "محمية وموثوقة"],
      subtitle:
        "الأمان مدمج في كل طبقة من طبقات ريان باي لحماية إيرادات التاجر وبيانات العملاء دون تعقيد في تجربة الشراء.",
      cards: [
        {
          id: "encryption",
          title: "تشفير متقدم",
          description:
            "نقل مشفر بالكامل وترميز آمن لبيانات البطاقات لضمان عزل المعلومات الحساسة.",
        },
        {
          id: "monitoring",
          title: "مراقبة مستمرة",
          description:
            "رصد متواصل لحالة المعاملات وتنبيهات فورية لأي نشاط غير معتاد على مدار الساعة.",
        },
        {
          id: "fraud",
          title: "الوقاية من الاحتيال",
          description:
            "قواعد تحقق ذكية وتدفقات التحقق الثلاثي الأبعاد وفحص المخاطر قبل التفويض.",
        },
      ],
    },
    transition: {
      eyebrowDesktop: "التالي في ريان باي: استكشف باقة حلول المدفوعات المتكاملة",
      eyebrowTablet: "التالي: استكشف حلول المدفوعات",
      eyebrowMobile: "التالي في ريان باي",
      linkDesktop: "الانتقال إلى الصفحة ٢: الحلول",
      linkTablet: "الصفحة ٢: الحلول",
    },
    finalCta: {
      titleDesktop: ["هل أنت مستعد لتبسيط مدفوعاتك؟"],
      subtitleDesktop:
        "أطلق حساب التاجر الخاص بك في ريان باي وابدأ قبول المدفوعات بثقة.",
      subtitleTablet: "ابدأ قبول المدفوعات بالريال السعودي مع ريان باي.",
      subtitleMobile: "أطلق حساب التاجر الخاص بك في ريان باي اليوم.",
      button: "ابدأ الآن",
    },
  },
  solutions: {
    badge: "حلولنا",
    heroTitleLines: ["كل ما تحتاجه لقبول", "المدفوعات، في مكان واحد."],
    heroTitleTabletLines: ["كل ما تحتاجه لقبول", "المدفوعات، في مكان واحد."],
    heroSubtitle:
      "حلول دفع مرنة مصممة لمساعدة الشركات السعودية على قبول المدفوعات وتقديم تجربة عملاء سلسة.",
    primaryCta: "تحدث مع فريقنا",
    secondaryCta: "استكشف الحلول",
    channelsCard: {
      title: "قنوات الدفع الموحدة",
      titleMobile: "قنوات الدفع",
      status: "نشطة بالكامل",
      kpis: [
        {
          label: "الدفع الإلكتروني",
          labelMobile: "الدفع الإلكتروني",
          value: "٨٤٢٬١٥٠ ر.س",
          sub: "٦٤٪ من الحجم",
          accent: "emerald",
        },
        {
          label: "الروابط والفواتير",
          labelMobile: "الروابط",
          value: "٤٧٣٬٩٠٠ ر.س",
          sub: "٣٦٪ من الحجم",
          accent: "gold",
        },
      ],
      distributionTitle: "توزيع وسائل الدفع",
      currencyBadge: "بالريال السعودي",
      legend: ["مدى ٥٠٪", "Apple Pay ٢٥٪", "البطاقات ٢٥٪"],
      activities: [
        {
          title: "رابط دفع #RP-904",
          subtitle: "تمت المشاركة عبر واتساب",
          amount: "٣٬١٨٠٫٠٠ ر.س",
          status: "مدفوعة",
          variant: "emerald",
        },
        {
          title: "تجديد باقة شهرية",
          subtitle: "فوترة متكررة تلقائية",
          amount: "١٬٢٠٠٫٠٠ ر.س",
          status: "مدفوعة",
          variant: "gold",
        },
      ],
      floatingCard: {
        eyebrow: "تم تحصيل الرابط",
        amount: "٦٬٤٥٠٫٠٠ ر.س",
        sub: "تسوية الفاتورة #INV-2026-881",
      },
    },
    coreSolutions: {
      eyebrow: "حلول الدفع الأساسية",
      title: ["مصممة لكل طريقة", "يفضلها عملاؤك للدفع."],
      titleMobile: "حلول الدفع الأساسية",
      subtitle:
        "أدوات مرنة تعمل بتكامل تام، من الدفع المباشر عبر المتجر حتى الفوترة التلقائية.",
      items: [
        {
          id: "online",
          title: "المدفوعات الإلكترونية",
          description:
            "اقبل المدفوعات الرقمية عبر تجارب دفع إلكترونية آمنة وسلسة.",
          tone: "emerald",
        },
        {
          id: "links",
          title: "روابط الدفع",
          description:
            "أنشئ روابط الدفع وشاركها مع العملاء عبر القنوات الرقمية بسهولة.",
          tone: "gold",
        },
        {
          id: "ecommerce",
          title: "تكامل التجارة الإلكترونية",
          description:
            "اربط تجارب الدفع مع المتاجر الإلكترونية ومنصات التجارة الرقمية.",
          tone: "emerald",
        },
        {
          id: "recurring",
          title: "المدفوعات المتكررة",
          description:
            "ادعم الفوترة الدورية وتدفقات الدفع الخاصة بالاشتراكات والعضويات.",
          tone: "gold",
        },
        {
          id: "invoicing",
          title: "الفوترة والتحصيل",
          description:
            "بسّط تحصيل المدفوعات من خلال الفواتير الرقمية وأدوات الفوترة الذكية.",
          tone: "emerald",
        },
        {
          id: "analytics",
          title: "تحليلات المدفوعات",
          description:
            "راقب نشاط المعاملات واستعرض أداء مدفوعات أعمالك في الوقت الفعلي.",
          tone: "gold",
        },
      ],
    },
    paymentExperience: {
      eyebrow: "تجربة الدفع",
      title: ["صفحة دفع مصممة لرفع", "معدل إتمام الطلبات."],
      titleMobile: ["دفع سلس لعملاء المملكة"],
      subtitle:
        "قلل من سلات التسوق المتروكة عبر واجهات دفع سريعة تدعم العربية والإنجليزية ومدى وApple Pay والبطاقات العالمية تلقائياً.",
      subtitleTablet:
        "واجهات دفع سريعة تدعم العربية والإنجليزية ومدى وApple Pay والبطاقات العالمية تلقائياً.",
      checkoutPreview: {
        eyebrow: "معاينة صفحة الدفع",
        merchantName: "محامص نجد",
        amount: "١٬٤٥٠٫٠٠ ر.س",
        tabCard: "مدى / بطاقة",
        tabApplePay: "Apple Pay",
        cardNumber: "5412 •••• •••• 8824",
        cardBrand: "مدى",
        expiry: "09 / 28",
        cvv: "•••",
        payButton: "ادفع ١٬٤٥٠٫٠٠ ر.س",
        paidSuccess: "تمت العملية بنجاح • مرجع #RP-88412",
        resetLabel: "تجربة عملية دفع جديدة",
        applePayReady: "جاهز عبر Face ID و Touch ID • تسوية فورية بالريال",
      },
      highlights: [
        {
          id: "wallets",
          title: "دفع فوري بلمسة واحدة",
          description:
            "إتمام عمليات الشراء بالريال خلال ثوانٍ عبر Apple Pay والبطاقات المحفوظة.",
          tone: "emerald",
        },
        {
          id: "bilingual",
          title: "دعم ثنائي اللغة RTL وLTR",
          description:
            "تتكيف واجهات الدفع تلقائياً مع لغة العميل ونوع جهازه.",
          tone: "gold",
        },
      ],
    },
    useCases: {
      eyebrow: "حالات الاستخدام",
      title: ["حلول مخصصة لمختلف", "نماذج الأعمال في المملكة."],
      titleMobile: "حالات الاستخدام",
      items: [
        {
          id: "ecommerce",
          title: "شركات التجارة الإلكترونية",
          shortTitle: "التجارة الإلكترونية",
          description:
            "صفحات دفع عالية التحويل مع قبول فوري لمدى وApple Pay والبطاقات.",
          tone: "emerald",
        },
        {
          id: "retail",
          title: "متاجر التجزئة",
          shortTitle: "متاجر التجزئة",
          description:
            "روابط دفع وفواتير موحدة مع متابعة مركزية للتسويات عبر الفروع.",
          tone: "gold",
        },
        {
          id: "subscriptions",
          title: "أعمال الاشتراكات",
          shortTitle: "الاشتراكات",
          description:
            "دورات فوترة متكررة تلقائياً وتتبع واضح للإيرادات الدورية.",
          tone: "emerald",
        },
        {
          id: "digital",
          title: "مقدمو الخدمات الرقمية",
          shortTitle: "الخدمات الرقمية",
          description:
            "روابط دفع قابلة للمشاركة وفواتير رقمية لتحصيل مستحقات العملاء بسهولة.",
          tone: "gold",
        },
      ],
    },
    integration: {
      eyebrow: "التكامل البرمجي",
      title: ["ابدأ العمل في ثلاث خطوات واضحة."],
      titleMobile: "تكامل في ثلاث خطوات",
      steps: [
        {
          num: "١",
          title: "اختر الحل المناسب لك.",
          description:
            "حدد الدفع المستضاف أو روابط الدفع أو الربط المباشر عبر API حسب احتياجك.",
        },
        {
          num: "٢",
          title: "اربط الحل مع منصتك.",
          description:
            "اتصل باستخدام واجهات REST API النظيفة والويب هوك ومفاتيح الاختبار.",
        },
        {
          num: "٣",
          title: "أدر مدفوعاتك بكل سهولة.",
          description:
            "تابع جميع التسويات بالريال والاستردادات والفواتير من لوحة تحكم واحدة.",
        },
      ],
      buttonDesktop: "استكشف وثائق المطورين",
      buttonTablet: "وثائق المطورين",
      apiCard: {
        endpoint: "POST /v1/payments",
        statusBadge: "201 Created",
        footerLeft: "بيئة اختبار ومفاتيح إنتاج فورية",
        footerRight: "٩٩٫٩٩٪ جاهزية API",
        tabletSummary: "POST /v1/payments • SAR",
      },
    },
    transition: {
      eyebrowDesktop: "منصة ريان باي: عد إلى الصفحة الرئيسية أو ابدأ حسابك التجاري",
      eyebrowTablet: "منصة ريان باي",
      eyebrowMobile: "الصفحة ١",
      linkDesktop: "العودة إلى الصفحة ١: الرئيسية",
      linkTablet: "العودة إلى الصفحة ١: الرئيسية",
      linkMobile: "الرئيسية",
    },
    finalCta: {
      titleDesktop: ["اختر حل الدفع الأنسب لنمو أعمالك."],
      subtitle:
        "تواصل مع فريق المدفوعات في الرياض أو أطلق حساب التاجر الخاص بك اليوم.",
      button: "تحدث مع فريقنا",
    },
  },
  footer: {
    descriptionDesktop:
      "بنية تحتية حديثة للمدفوعات الرقمية مطورة في الرياض لخدمة الشركات الطموحة في المملكة العربية السعودية.",
    descriptionTablet: "بوابة مدفوعات سعودية حديثة.",
    descriptionMobile:
      "بوابة مدفوعات رقمية مطورة في الرياض لخدمة الشركات السعودية.",
    descriptionSolutionsMobile:
      "Riyadh • +966 11 000 0000 • support@rayanpay.sa",
    columns: {
      product: {
        title: "المنتج",
        links: [
          { label: "بوابة الدفع", href: "/ar" },
          { label: "روابط الدفع", href: "/ar/solutions" },
          { label: "واجهات API", href: "/ar/solutions#developer-integration" },
          { label: "الأسعار", href: "/ar#get-started" },
        ],
      },
      company: {
        title: "الشركة",
        links: [
          { label: "عن ريان باي", href: "/ar" },
          { label: "الوظائف", href: "/ar/solutions" },
          { label: "الأمان", href: "/ar#security" },
        ],
      },
      support: {
        title: "الدعم",
        links: [
          { label: "مركز المساعدة", href: "/ar/solutions" },
          { label: "انضمام التجار", href: "/ar#how-it-works" },
          { label: "حالة النظام", href: "/ar#security" },
        ],
      },
      contact: {
        title: "تواصل معنا",
        lines: [
          "الرياض، المملكة العربية السعودية",
          "+966 11 000 0000",
          "support@rayanpay.sa",
        ],
      },
    },
    copyrightDesktop: "© ٢٠٢٦ ريان باي. جميع الحقوق محفوظة.",
    copyrightMobile: "© ٢٠٢٦ ريان باي",
    privacyDesktop: "سياسة الخصوصية",
    privacyMobile: "الخصوصية",
    termsDesktop: "الشروط والأحكام",
    termsMobile: "الشروط",
  },
  modals: {
    getStarted: {
      title: "ابدأ مع ريان باي",
      subtitle:
        "أنشئ حساب التاجر التجريبي أو اطلب جولة تعريفية مع فريقنا في الرياض.",
      companyLabel: "اسم المنشأة",
      companyPlaceholder: "مثال: شركة النور للتجارة",
      emailLabel: "البريد الإلكتروني للعمل",
      emailPlaceholder: "founder@company.sa",
      crLabel: "رقم السجل التجاري (اختياري)",
      crPlaceholder: "1010XXXXXX",
      submit: "طلب تفعيل الحساب",
      successTitle: "تم استلام طلبك بنجاح",
      successMessage:
        "سيتواصل معك فريق انضمام التجار في الرياض وإرسال بيانات بيئة التجربة قريباً.",
      close: "إغلاق",
    },
    login: {
      title: "تسجيل الدخول لبوابة التاجر",
      subtitle: "اطّلع على تسويات الريال السعودي وروابط الدفع ومفاتيح API.",
      emailLabel: "البريد الإلكتروني للتاجر",
      emailPlaceholder: "merchant@company.sa",
      passwordLabel: "كلمة المرور",
      submit: "دخول إلى لوحة التحكم",
      successMessage:
        "تم التحقق من الجلسة التجريبية. معاينة بوابة التاجر جاهزة.",
      close: "إغلاق",
    },
    docs: {
      title: "واجهات ريان باي البرمجية REST API",
      subtitle:
        "أنشئ عمليات دفع بالريال السعودي عبر مدى وApple Pay وفيزا وماستركارد من نقطة تكامل واحدة.",
      endpointLabel: "نقطة إنشاء عملية دفع",
      close: "إغلاق",
    },
  },
};
