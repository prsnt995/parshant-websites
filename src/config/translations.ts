export type LanguageCode = "en" | "ko" | "hi" | "zh";

export interface LanguageOption {
  code: LanguageCode;
  label: string;
  nativeLabel: string;
}

export const LANGUAGES: LanguageOption[] = [
  { code: "en", label: "English", nativeLabel: "English" },
  { code: "ko", label: "Korean", nativeLabel: "한국어" },
  { code: "hi", label: "Hindi", nativeLabel: "हिन्दी" },
  { code: "zh", label: "Chinese", nativeLabel: "中文" },
];

export const translations = {
  en: {
    nav: {
      home: "Home",
      about: "About Us",
      business: "Our Business",
      importExport: "Import & Export",
      technology: "Technology",
      brands: "Our Brands",
      globalNetwork: "Global Network",
      contact: "Contact",
      becomePartner: "Become a Partner",
    },
    hero: {
      eyebrow: "GLOBAL TRADE & TECHNOLOGY",
      headlineLine1: "Connecting the World.",
      headlineLine2: "Creating Opportunities.",
      description:
        "NOEUL Enterprises connects international markets through clothing import and export, global sourcing, fashion, advanced technology, and innovative business solutions.",
      primaryCta: "Explore Our Business",
      secondaryCta: "Contact Us",
      corridorLabel: "International Trade Corridor",
      countries: [
        { flag: "🇮🇳", name: "India", role: "Garment & Textile Sourcing" },
        { flag: "🇨🇳", name: "China", role: "Apparel & Manufacturing" },
        { flag: "🇰🇷", name: "South Korea", role: "Fashion & Business Hub" },
      ],
    },
    divisions: {
      eyebrow: "Our Business Divisions",
      title: "Four Pillars of Global Enterprise",
      subtitle:
        "Integrated capabilities across international apparel trade, digital engineering, modern retail, and cross-border sourcing.",
      learnMore: "Explore Division",
      cards: [
        {
          id: "import-export",
          title: "Import & Export",
          description:
            "International clothing, garments, textiles, and fashion product trade, with sourcing from India and China.",
          href: "/#import-export",
        },
        {
          id: "technology-ai",
          title: "Technology & AI",
          description:
            "Artificial intelligence, software development, web development, Android and iOS applications, and digital business solutions.",
          href: "/#technology",
        },
        {
          id: "fashion-retail",
          title: "Fashion & Retail",
          description:
            "Modern clothing, fashion brands, lifestyle products, and e-commerce.",
          href: "/#our-brands",
        },
        {
          id: "global-sourcing",
          title: "Global Sourcing",
          description:
            "International garment sourcing, supplier partnerships, wholesale opportunities, and business-to-business trade.",
          href: "/#global-network",
        },
      ],
    },
    importExport: {
      eyebrow: "Clothing Import & Export",
      title: "Connecting Global Fashion Markets",
      description:
        "We connect garment manufacturers, suppliers, retailers, and business partners across India, China, and South Korea to create international fashion trade opportunities.",
      categoriesHeading: "Core Apparel & Textile Categories",
      cta: "Request a Business Quote",
      categories: [
        "T-shirts",
        "Shirts",
        "Hoodies and sweatshirts",
        "Jackets",
        "Jeans and trousers",
        "Socks",
        "Textiles and fabrics",
        "Fashion accessories",
      ],
      galleryCaptions: [
        "Garment Factories",
        "Clothing Warehouses",
        "Textile Manufacturing",
        "International Shipping",
      ],
    },
    globalNetwork: {
      eyebrow: "Global Network",
      title: "Business Beyond Borders.",
      subtitle:
        "Coordinated cross-border trade routes linking sourcing hubs in India and China with fashion market development in South Korea.",
      countries: [
        {
          id: "india",
          flag: "🇮🇳",
          name: "India",
          focus: "Garment and textile sourcing",
          detail:
            "Direct access to cotton textiles, knitted apparel, woven garments, and export-ready production partners.",
        },
        {
          id: "china",
          flag: "🇨🇳",
          name: "China",
          focus: "Apparel sourcing and manufacturing partnerships",
          detail:
            "Scalable apparel manufacturing, technical outerwear, trims, and wholesale supplier collaboration.",
        },
        {
          id: "korea",
          flag: "🇰🇷",
          name: "South Korea",
          focus: "Fashion market and business development",
          detail:
            "Brand direction, contemporary Korean fashion curation, digital commerce, and international B2B coordination.",
        },
      ],
    },
    brands: {
      eyebrow: "Our Brands & Ventures",
      title: "Brands Operating Under NOEUL Enterprises",
      subtitle:
        "Independent consumer platforms and multi-venture initiatives uniting commerce, apparel, and digital engineering.",
      visitWebsite: "Visit Website",
    },
    technology: {
      eyebrow: "Technology & Engineering",
      title: "Digital Solutions & Software Innovation",
      subtitle:
        "Complementing our global trade operations with custom AI models, modern web platforms, and native mobile applications.",
    },
    about: {
      eyebrow: "About NOEUL Enterprises",
      title: "One Vision. Global Opportunities.",
      description:
        "NOEUL Enterprises is a forward-thinking business focused on international trade, fashion, technology, and digital innovation. Our vision is to connect businesses across borders, create meaningful partnerships, and build sustainable opportunities in global markets.",
      cta: "Partner With Us",
    },
    contact: {
      eyebrow: "Business Partnership",
      title: "Start a Global Partnership",
      subtitle:
        "Connect with NOEUL Enterprises for clothing import and export, garment sourcing, wholesale trade, or technology solutions.",
      submitButton: "Submit Business Inquiry",
      submitting: "Submitting Inquiry...",
      fields: {
        fullName: "Full name",
        companyName: "Company name",
        email: "Business email",
        phone: "Phone number",
        country: "Country",
        businessCategory: "Business category",
        productRequirements: "Product requirements",
        estimatedQuantity: "Estimated order quantity",
        message: "Message",
      },
    },
    footer: {
      description:
        "International corporate enterprise uniting clothing import and export, global sourcing, fashion retail, and advanced technology solutions across India, China, and South Korea.",
      quickLinksTitle: "Quick Links",
      divisionsTitle: "Business Divisions",
      contactTitle: "Contact & Connect",
      tagline: "Beyond Borders. Beyond Business.",
      copyright: "© 2026 NOEUL Enterprises. All rights reserved.",
      privacy: "Privacy Policy",
      terms: "Terms & Conditions",
      cookies: "Cookie Policy",
      disclaimer: "Disclaimer",
    },
  },
  ko: {
    nav: {
      home: "홈",
      about: "회사 소개",
      business: "사업 영역",
      importExport: "수출입 무역",
      technology: "기술 솔루션",
      brands: "브랜드",
      globalNetwork: "글로벌 네트워크",
      contact: "문의하기",
      becomePartner: "파트너십 문의",
    },
    hero: {
      eyebrow: "글로벌 무역 & 테크놀로지",
      headlineLine1: "세계를 연결하고,",
      headlineLine2: "새로운 기회를 만듭니다.",
      description:
        "NOEUL Enterprises는 의류 수출입, 글로벌 소싱, 패션, 첨단 기술 및 혁신적인 비즈니스 솔루션을 통해 국제 시장을 연결합니다.",
      primaryCta: "사업 영역 보기",
      secondaryCta: "문의하기",
      corridorLabel: "국제 무역 네트워크",
      countries: [
        { flag: "🇮🇳", name: "인도", role: "의류 및 섬유 소싱" },
        { flag: "🇨🇳", name: "중국", role: "어패럴 및 제조 파트너십" },
        { flag: "🇰🇷", name: "대한민국", role: "패션 시장 및 사업 개발" },
      ],
    },
    divisions: {
      eyebrow: "사업 부문",
      title: "글로벌 비즈니스의 4대 핵심 축",
      subtitle:
        "국제 의류 무역, 디지털 엔지니어링, 현대적 패션 리테일, 국경 간 소싱을 아우르는 통합 역량을 제공합니다.",
      learnMore: "자세히 보기",
      cards: [
        {
          id: "import-export",
          title: "수출입 무역 (Import & Export)",
          description:
            "인도와 중국 소싱을 기반으로 한 국제 의류, 원단, 섬유 및 패션 제품 무역.",
          href: "/#import-export",
        },
        {
          id: "technology-ai",
          title: "기술 & AI (Technology & AI)",
          description:
            "인공지능, 소프트웨어 개발, 웹 개발, Android 및 iOS 애플리케이션, 디지털 비즈니스 솔루션.",
          href: "/#technology",
        },
        {
          id: "fashion-retail",
          title: "패션 & 리테일 (Fashion & Retail)",
          description:
            "현대적인 의류, 패션 브랜드, 라이프스타일 제품 및 이커머스 운영.",
          href: "/#our-brands",
        },
        {
          id: "global-sourcing",
          title: "글로벌 소싱 (Global Sourcing)",
          description:
            "국제 의류 소싱, 공급업체 파트너십, 도매 기회 및 B2B 무역 연결.",
          href: "/#global-network",
        },
      ],
    },
    importExport: {
      eyebrow: "의류 수출입",
      title: "글로벌 패션 시장을 연결합니다",
      description:
        "인도, 중국, 대한민국의 의류 제조업체, 공급업체, 리테일러 및 비즈니스 파트너를 연결하여 국제 패션 무역의 기회를 창출합니다.",
      categoriesHeading: "주요 의류 및 섬유 품목",
      cta: "비즈니스 견적 요청",
      categories: [
        "티셔츠",
        "셔츠",
        "후드 및 스웨트셔츠",
        "재킷",
        "청바지 및 팬츠",
        "양말",
        "원단 및 섬유",
        "패션 액세서리",
      ],
      galleryCaptions: [
        "의류 생산 공장",
        "의류 물류 창고",
        "섬유 및 원단 제조",
        "국제 해상·항공 운송",
      ],
    },
    globalNetwork: {
      eyebrow: "글로벌 네트워크",
      title: "국경을 넘는 비즈니스.",
      subtitle:
        "인도와 중국의 소싱 거점을 대한민국의 패션 시장 및 사업 개발 역량과 유기적으로 연결합니다.",
      countries: [
        {
          id: "india",
          flag: "🇮🇳",
          name: "인도 (India)",
          focus: "의류 및 섬유 소싱",
          detail: "면직물, 니트 어패럴, 우븐 의류 및 수출용 생산 파트너와의 직접 연계.",
        },
        {
          id: "china",
          flag: "🇨🇳",
          name: "중국 (China)",
          focus: "어패럴 소싱 및 제조 파트너십",
          detail: "대규모 의류 생산, 아우터웨어, 부자재 및 도매 공급망 협력.",
        },
        {
          id: "korea",
          flag: "🇰🇷",
          name: "대한민국 (South Korea)",
          focus: "패션 시장 및 사업 개발",
          detail: "브랜드 전략, 현대 한국 패션 큐레이션, 디지털 커머스 및 국제 B2B 총괄.",
        },
      ],
    },
    brands: {
      eyebrow: "브랜드 & 벤처",
      title: "NOEUL Enterprises 운영 브랜드",
      subtitle: "커머스, 패션 어패럴, 디지털 엔지니어링을 결합한 주요 브랜드와 플랫폼입니다.",
      visitWebsite: "웹사이트 방문",
    },
    technology: {
      eyebrow: "기술 & 엔지니어링",
      title: "디지털 솔루션 및 소프트웨어 혁신",
      subtitle:
        "맞춤형 AI 모델, 최신 웹 플랫폼, 네이티브 모바일 앱으로 글로벌 무역 비즈니스를 지원합니다.",
    },
    about: {
      eyebrow: "NOEUL Enterprises 소개",
      title: "하나의 비전. 글로벌 기회.",
      description:
        "NOEUL Enterprises는 국제 무역, 패션, 기술 및 디지털 혁신에 집중하는 미래지향적 기업입니다. 우리의 비전은 국경을 넘어 기업을 연결하고, 의미 있는 파트너십을 형성하며, 글로벌 시장에서 지속 가능한 기회를 구축하는 것입니다.",
      cta: "파트너십 시작하기",
    },
    contact: {
      eyebrow: "비즈니스 파트너십",
      title: "글로벌 파트너십 문의",
      subtitle:
        "의류 수출입, 의류 소싱, 도매 무역 또는 기술 솔루션에 대해 NOEUL Enterprises와 상담하세요.",
      submitButton: "비즈니스 문의 제출",
      submitting: "제출 중...",
      fields: {
        fullName: "성함",
        companyName: "회사명",
        email: "비즈니스 이메일",
        phone: "연락처",
        country: "국가",
        businessCategory: "사업 분야",
        productRequirements: "제품 요구사항",
        estimatedQuantity: "예상 주문 수량",
        message: "문의 내용",
      },
    },
    footer: {
      description:
        "인도, 중국, 대한민국을 잇는 의류 수출입, 글로벌 소싱, 패션 리테일 및 첨단 기술 솔루션을 통합 운영하는 글로벌 기업입니다.",
      quickLinksTitle: "바로가기",
      divisionsTitle: "사업 부문",
      contactTitle: "연락처 및 소셜",
      tagline: "Beyond Borders. Beyond Business.",
      copyright: "© 2026 NOEUL Enterprises. All rights reserved.",
      privacy: "개인정보처리방침",
      terms: "이용약관",
      cookies: "쿠키 정책",
      disclaimer: "면책 조항",
    },
  },
  hi: {
    nav: {
      home: "होम",
      about: "हमारे बारे में",
      business: "हमारा व्यवसाय",
      importExport: "आयात और निर्यात",
      technology: "टेक्नोलॉजी",
      brands: "हमारे ब्रांड",
      globalNetwork: "ग्लोबल नेटवर्क",
      contact: "संपर्क करें",
      becomePartner: "पार्टनर बनें",
    },
    hero: {
      eyebrow: "वैश्विक व्यापार और तकनीक",
      headlineLine1: "दुनिया को जोड़ना।",
      headlineLine2: "नए अवसर बनाना।",
      description:
        "NOEUL Enterprises कपड़ों के आयात-निर्यात, ग्लोबल सोर्सिंग, फैशन, उन्नत तकनीक और आधुनिक व्यावसायिक समाधानों के माध्यम से अंतरराष्ट्रीय बाजारों को जोड़ता है।",
      primaryCta: "हमारा व्यवसाय देखें",
      secondaryCta: "संपर्क करें",
      corridorLabel: "अंतर्राष्ट्रीय व्यापार कॉरिडोर",
      countries: [
        { flag: "🇮🇳", name: "भारत", role: "परिधान और टेक्सटाइल सोर्सिंग" },
        { flag: "🇨🇳", name: "चीन", role: "अपरैल सोर्सिंग और मैन्युफैक्चरिंग" },
        { flag: "🇰🇷", name: "दक्षिण कोरिया", role: "फैशन बाजार और व्यापार विकास" },
      ],
    },
    divisions: {
      eyebrow: "हमारे व्यावसायिक प्रभाग",
      title: "वैश्विक उद्यम के चार स्तंभ",
      subtitle:
        "अंतर्राष्ट्रीय परिधान व्यापार, डिजिटल इंजीनियरिंग, आधुनिक रिटेल और क्रॉस-बॉर्डर सोर्सिंग में एकीकृत क्षमताएं।",
      learnMore: "विवरण देखें",
      cards: [
        {
          id: "import-export",
          title: "आयात और निर्यात (Import & Export)",
          description:
            "भारत और चीन से सोर्सिंग के साथ अंतरराष्ट्रीय कपड़े, परिधान, टेक्सटाइल और फैशन उत्पादों का व्यापार।",
          href: "/#import-export",
        },
        {
          id: "technology-ai",
          title: "टेक्नोलॉजी और एआई (Technology & AI)",
          description:
            "आर्टिफिशियल इंटेलिजेंस, सॉफ्टवेयर डेवलपमेंट, वेब डेवलपमेंट, एंड्रॉइड और iOS एप्लिकेशन और डिजिटल समाधान।",
          href: "/#technology",
        },
        {
          id: "fashion-retail",
          title: "फैशन और रिटेल (Fashion & Retail)",
          description:
            "आधुनिक कपड़े, फैशन ब्रांड, लाइफस्टाइल उत्पाद और ई-कॉमर्स।",
          href: "/#our-brands",
        },
        {
          id: "global-sourcing",
          title: "ग्लोबल सोर्सिंग (Global Sourcing)",
          description:
            "अंतरराष्ट्रीय परिधान सोर्सिंग, आपूर्तिकर्ता साझेदारी, थोक अवसर और B2B व्यापार।",
          href: "/#global-network",
        },
      ],
    },
    importExport: {
      eyebrow: "कपड़ों का आयात और निर्यात",
      title: "वैश्विक फैशन बाजारों को जोड़ना",
      description:
        "हम अंतरराष्ट्रीय फैशन व्यापार के अवसर बनाने के लिए भारत, चीन और दक्षिण कोरिया में परिधान निर्माताओं, आपूर्तिकर्ताओं, खुदरा विक्रेताओं और व्यापार भागीदारों को जोड़ते हैं।",
      categoriesHeading: "प्रमुख परिधान और टेक्सटाइल श्रेणियाँ",
      cta: "बिज़नेस कोटेशन प्राप्त करें",
      categories: [
        "टी-शर्ट",
        "शर्ट",
        "हुडी और स्वेटशर्ट",
        "जैकेट",
        "जींस और ट्राउज़र",
        "मोज़े",
        "टेक्सटाइल और फैब्रिक",
        "फैशन एक्सेसरीज़",
      ],
      galleryCaptions: [
        "परिधान निर्माण कारखाने",
        "कपड़ा वेयरहाउस",
        "टेक्सटाइल विनिर्माण",
        "अंतर्राष्ट्रीय शिपिंग",
      ],
    },
    globalNetwork: {
      eyebrow: "ग्लोबल नेटवर्क",
      title: "सीमाओं से परे व्यापार।",
      subtitle:
        "भारत और चीन के सोर्सिंग केंद्रों को दक्षिण कोरिया में फैशन बाजार और व्यापार विकास से जोड़ने वाले समन्वित व्यापार मार्ग।",
      countries: [
        {
          id: "india",
          flag: "🇮🇳",
          name: "भारत (India)",
          focus: "परिधान और टेक्सटाइल सोर्सिंग",
          detail: "कॉटन टेक्सटाइल, निटेड अपरैल, वूवन गारमेंट्स और निर्यात-तैयार उत्पादकों तक सीधी पहुँच।",
        },
        {
          id: "china",
          flag: "🇨🇳",
          name: "चीन (China)",
          focus: "अपरैल सोर्सिंग और मैन्युफैक्चरिंग पार्टनरशिप",
          detail: "बड़े पैमाने पर परिधान निर्माण, आउटरवियर, ट्रिम्स और थोक आपूर्तिकर्ता सहयोग।",
        },
        {
          id: "korea",
          flag: "🇰🇷",
          name: "दक्षिण कोरिया (South Korea)",
          focus: "फैशन बाजार और व्यापार विकास",
          detail: "ब्रांड दिशा, आधुनिक कोरियाई फैशन क्यूरेशन, डिजिटल कॉमर्स और अंतरराष्ट्रीय B2B समन्वय।",
        },
      ],
    },
    brands: {
      eyebrow: "हमारे ब्रांड और उद्यम",
      title: "NOEUL Enterprises के प्रमुख ब्रांड",
      subtitle: "कॉमर्स, फैशन अपरैल और डिजिटल इंजीनियरिंग को जोड़ने वाले स्वतंत्र उपभोक्ता और व्यावसायिक प्लेटफ़ॉर्म।",
      visitWebsite: "वेबसाइट देखें",
    },
    technology: {
      eyebrow: "टेक्नोलॉजी और इंजीनियरिंग",
      title: "डिजिटल समाधान और सॉफ्टवेयर नवाचार",
      subtitle:
        "कस्टम AI मॉडल, आधुनिक वेब प्लेटफ़ॉर्म और नेटिव मोबाइल ऐप्स के साथ वैश्विक व्यापार का समर्थन।",
    },
    about: {
      eyebrow: "NOEUL Enterprises के बारे में",
      title: "एक दृष्टिकोण। वैश्विक अवसर।",
      description:
        "NOEUL Enterprises अंतरराष्ट्रीय व्यापार, फैशन, तकनीक और डिजिटल नवाचार पर केंद्रित एक दूरदर्शी व्यवसाय है। हमारा दृष्टिकोण सीमाओं के पार व्यवसायों को जोड़ना, सार्थक साझेदारी बनाना और वैश्विक बाजारों में स्थायी अवसर पैदा करना है।",
      cta: "हमारे साथ जुड़ें",
    },
    contact: {
      eyebrow: "व्यावसायिक साझेदारी",
      title: "वैश्विक साझेदारी शुरू करें",
      subtitle:
        "कपड़ों के आयात-निर्यात, गारमेंट सोर्सिंग, थोक व्यापार या टेक्नोलॉजी समाधानों के लिए NOEUL Enterprises से संपर्क करें।",
      submitButton: "बिज़नेस पूछताछ सबमिट करें",
      submitting: "सबमिट हो रहा है...",
      fields: {
        fullName: "पूरा नाम",
        companyName: "कंपनी का नाम",
        email: "बिज़नेस ईमेल",
        phone: "फ़ोन नंबर",
        country: "देश",
        businessCategory: "व्यापार श्रेणी",
        productRequirements: "उत्पाद आवश्यकताएँ",
        estimatedQuantity: "अनुमानित ऑर्डर मात्रा",
        message: "संदेश",
      },
    },
    footer: {
      description:
        "भारत, चीन और दक्षिण कोरिया में कपड़ों के आयात-निर्यात, ग्लोबल सोर्सिंग, फैशन रिटेल और उन्नत तकनीक समाधानों को जोड़ने वाला अंतरराष्ट्रीय उद्यम।",
      quickLinksTitle: "त्वरित लिंक",
      divisionsTitle: "व्यावसायिक प्रभाग",
      contactTitle: "संपर्क और सोशल मीडिया",
      tagline: "Beyond Borders. Beyond Business.",
      copyright: "© 2026 NOEUL Enterprises. All rights reserved.",
      privacy: "गोपनीयता नीति",
      terms: "नियम और शर्तें",
      cookies: "कुकी नीति",
      disclaimer: "अस्वीकरण",
    },
  },
  zh: {
    nav: {
      home: "首页",
      about: "关于我们",
      business: "核心业务",
      importExport: "进出口贸易",
      technology: "技术方案",
      brands: "旗下品牌",
      globalNetwork: "全球网络",
      contact: "联系我们",
      becomePartner: "成为合作伙伴",
    },
    hero: {
      eyebrow: "全球贸易与科技创新",
      headlineLine1: "连接世界。",
      headlineLine2: "创造无限机遇。",
      description:
        "NOEUL Enterprises 通过服装进出口、全球采购、时尚产业、前沿技术以及创新商业解决方案连接国际市场。",
      primaryCta: "探索我们的业务",
      secondaryCta: "联系我们",
      corridorLabel: "国际贸易走廊",
      countries: [
        { flag: "🇮🇳", name: "印度", role: "服装与纺织品采购" },
        { flag: "🇨🇳", name: "中国", role: "成衣采购与制造合作" },
        { flag: "🇰🇷", name: "韩国", role: "时尚市场与业务拓展" },
      ],
    },
    divisions: {
      eyebrow: "业务板块",
      title: "全球企业的四大核心支柱",
      subtitle:
        "整合国际服装贸易、数字工程、现代时尚零售与跨境采购能力，打造协同发展的商业生态。",
      learnMore: "探索板块",
      cards: [
        {
          id: "import-export",
          title: "进出口贸易 (Import & Export)",
          description:
            "专注于服装、成衣、纺织品及时尚产品的国际贸易，核心采购网络覆盖印度与中国。",
          href: "/#import-export",
        },
        {
          id: "technology-ai",
          title: "技术与人工智能 (Technology & AI)",
          description:
            "人工智能、软件开发、Web 开发、Android 与 iOS 移动应用及数字化商业解决方案。",
          href: "/#technology",
        },
        {
          id: "fashion-retail",
          title: "时尚与零售 (Fashion & Retail)",
          description:
            "现代服饰、时尚品牌矩阵、生活方式产品及全球电子商务平台。",
          href: "/#our-brands",
        },
        {
          id: "global-sourcing",
          title: "全球采购 (Global Sourcing)",
          description:
            "国际服装采购、优质供应商合作、批发业务机会及 B2B 跨境贸易。",
          href: "/#global-network",
        },
      ],
    },
    importExport: {
      eyebrow: "服装进出口",
      title: "连接全球时尚市场",
      description:
        "我们连接印度、中国和韩国的服装制造商、供应商、零售商及商业伙伴，共同开拓国际时尚贸易新机遇。",
      categoriesHeading: "核心服装与纺织品类目",
      cta: "申请商务报价",
      categories: [
        "T 恤",
        "衬衫",
        "连帽衫与卫衣",
        "夹克外套",
        "牛仔裤与长裤",
        "袜类",
        "纺织品与面料",
        "时尚配饰",
      ],
      galleryCaptions: [
        "现代服装工厂",
        "成衣仓储物流",
        "纺织面料制造",
        "国际海空联运",
      ],
    },
    globalNetwork: {
      eyebrow: "全球网络",
      title: "商业无界，跨越国境。",
      subtitle:
        "协调联动印度与中国的采购制造基地及韩国的时尚市场与业务开发中心。",
      countries: [
        {
          id: "india",
          flag: "🇮🇳",
          name: "印度 (India)",
          focus: "服装与纺织品采购",
          detail: "直连棉纺面料、针织成衣、梭织服装及出口级生产合作伙伴。",
        },
        {
          id: "china",
          flag: "🇨🇳",
          name: "中国 (China)",
          focus: "成衣采购与制造合作",
          detail: "规模化服装制造、功能性外套、辅料供应与批发贸易合作。",
        },
        {
          id: "korea",
          flag: "🇰🇷",
          name: "韩国 (South Korea)",
          focus: "时尚市场与业务开发",
          detail: "品牌策划、现代韩国时尚选品、数字商务运营及国际 B2B 统筹。",
        },
      ],
    },
    brands: {
      eyebrow: "品牌与事业部",
      title: "NOEUL Enterprises 旗下品牌",
      subtitle: "融合商业贸易、时尚服饰与数字技术的独立品牌及多元产业平台。",
      visitWebsite: "访问官网",
    },
    technology: {
      eyebrow: "技术与工程",
      title: "数字解决方案与软件创新",
      subtitle:
        "通过定制 AI 模型、现代 Web 平台及原生移动应用，为全球贸易与业务增长赋能。",
    },
    about: {
      eyebrow: "关于 NOEUL Enterprises",
      title: "同一愿景，全球机遇。",
      description:
        "NOEUL Enterprises 是一家专注于国际贸易、时尚、科技与数字创新的前瞻性企业。我们的愿景是连接跨境商业资源，建立富有意义的合作伙伴关系，并在全球市场创造可持续的发展机遇。",
      cta: "与我们合作",
    },
    contact: {
      eyebrow: "商务合作",
      title: "开启全球合作",
      subtitle:
        "欢迎就服装进出口、成衣采购、批发贸易或技术解决方案与 NOEUL Enterprises 联系。",
      submitButton: "提交商务合作咨询",
      submitting: "正在提交...",
      fields: {
        fullName: "姓名",
        companyName: "公司名称",
        email: "商务邮箱",
        phone: "联系电话",
        country: "国家/地区",
        businessCategory: "业务类别",
        productRequirements: "产品需求",
        estimatedQuantity: "预计订购数量",
        message: "留言内容",
      },
    },
    footer: {
      description:
        "一家连接印度、中国与韩国的国际化企业，业务涵盖服装进出口、全球采购、时尚零售与前沿技术解决方案。",
      quickLinksTitle: "快速链接",
      divisionsTitle: "业务板块",
      contactTitle: "联系方式与社交",
      tagline: "Beyond Borders. Beyond Business.",
      copyright: "© 2026 NOEUL Enterprises. All rights reserved.",
      privacy: "隐私政策",
      terms: "条款与条件",
      cookies: "Cookie 政策",
      disclaimer: "免责声明",
    },
  },
} as const;
