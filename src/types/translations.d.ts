export interface LocalizedImage {
  src: string;
  alt: string;
}

export interface LocalizedImageWithDark extends LocalizedImage {
  darkSrc: string;
  darkAlt: string;
}

export interface BrandLogo {
  src: string;
  darkSrc: string;
  alt: string;
}

export interface TranslationRecord {
  [key: string]: any;
}

export interface TranslationMap {
  [locale: string]: TranslationRecord;
}

export interface HeroTranslation extends TranslationRecord {
  title: string;
  description: string;
  startFreeTrial: string;
  requestDemo: string;
  noCreditCardRequired: string;
  dashboardImage: LocalizedImage;
}

export interface TestimonialTranslation extends TranslationRecord {
  quote: string;
  name: string;
  position: string;
  brandImage: LocalizedImage;
  avatar: LocalizedImage;
}

export interface TryItTodayTranslation extends TranslationRecord {
  title: string;
  buttonText: string;
  trialInfo: string;
  chartImage: LocalizedImageWithDark;
}

export interface FooterCTATranslation extends TranslationRecord {
  title: string;
  description: string;
  emailPlaceholder: string;
  buttonText: string;
  privacyPolicy: string;
  emailError: string;
  talkingImage: LocalizedImageWithDark;
  chattingImage: LocalizedImageWithDark;
}

export interface BrandsTranslation extends TranslationRecord {
  title: string;
  subtitle: string;
  logos: BrandLogo[];
}

export interface HeroTranslationMap {
  [locale: string]: HeroTranslation;
}

export interface TestimonialTranslationMap {
  [locale: string]: TestimonialTranslation;
}

export interface TryItTodayTranslationMap {
  [locale: string]: TryItTodayTranslation;
}

export interface FooterCTATranslationMap {
  [locale: string]: FooterCTATranslation;
}

export interface BrandsTranslationMap {
  [locale: string]: BrandsTranslation;
}

export interface FeatureTranslation extends TranslationRecord {
  title: string;
  description: string;
  linkText: string;
  link: string;
  icon: string;
  imageSrc: string;
  imageAlt: string;
}

export interface ReviewHeroTranslation extends TranslationRecord {
  title: string;
  description: string;
  emailPlaceholder: string;
  buttonText: string;
  buttonTextMobile: string;
  privacyPolicy: string;
  emailError: string;
  heroImage: LocalizedImage;
}

export interface DraftingHeroTranslation extends TranslationRecord {
  title: string;
  description: string;
  emailPlaceholder: string;
  buttonText: string;
  buttonTextMobile: string;
  privacyPolicy: string;
  emailError: string;
  heroImage: LocalizedImage;
  heroImageRtl: LocalizedImage;
}

export interface AssistantHeroTranslation extends TranslationRecord {
  title: string;
  description: string;
  emailPlaceholder: string;
  buttonText: string;
  buttonTextMobile: string;
  privacyPolicy: string;
  emailError: string;
  heroImage: LocalizedImage;
  heroImageRtl: LocalizedImage;
}

export interface VaultHeroTranslation extends TranslationRecord {
  title: string;
  description: string;
  emailPlaceholder: string;
  buttonText: string;
  buttonTextMobile: string;
  privacyPolicy: string;
  emailError: string;
  heroImage: LocalizedImage;
  heroImageRtl: LocalizedImage;
}

export interface FeedbackTranslation extends TranslationRecord {
  testimonial: string;
  name: string;
  position: string;
  seeAllFeedbacks: string;
  brandImage: {
    src: string;
    darkSrc: string;
    alt: string;
  };
  featuredImage: LocalizedImage;
}

export interface PrivacyTranslation extends TranslationRecord {
  title: string;
  lastUpdated: string;
  introduction: string;
  informationWeCollect: {
    title: string;
    personalInfo: {
      title: string;
      content: string;
    };
    legalDocuments: {
      title: string;
      content: string;
    };
    usageData: {
      title: string;
      content: string;
    };
  };
  howWeUseInformation: {
    title: string;
    content: string;
  };
  informationSharing: {
    title: string;
    content: string;
  };
  dataSecurity: {
    title: string;
    content: string;
  };
  dataRetention: {
    title: string;
    content: string;
  };
  yourRights: {
    title: string;
    content: string;
  };
  contact: {
    title: string;
    content: string;
  };
}

export interface TermsTranslation extends TranslationRecord {
  title: string;
  lastUpdated: string;
  introduction: string;
  acceptance: {
    title: string;
    content: string;
  };
  serviceDescription: {
    title: string;
    content: string;
  };
  userAccounts: {
    title: string;
    content: string;
  };
  acceptableUse: {
    title: string;
    content: string;
  };
  intellectualProperty: {
    title: string;
    content: string;
  };
  dataAndPrivacy: {
    title: string;
    content: string;
  };
  paymentTerms: {
    title: string;
    content: string;
  };
  termination: {
    title: string;
    content: string;
  };
  disclaimers: {
    title: string;
    content: string;
  };
  limitationOfLiability: {
    title: string;
    content: string;
  };
  governingLaw: {
    title: string;
    content: string;
  };
  contact: {
    title: string;
    content: string;
  };
} 