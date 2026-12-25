import type { SupportedLocale } from './locales';

export interface AppDictionary {
  navigation: {
    home: string;
    news: string;
    explore: string;
    videos: string;
    profile: string;
  };
  common: {
    searchPlaceholder: string;
    signIn: string;
    createAccount: string;
    signOut: string;
    savedStories: string;
    comments: string;
    share: string;
    save: string;
    like: string;
    follow: string;
    following: string;
    more: string;
    less: string;
    back: string;
    submit: string;
    cancel: string;
  };
  auth: {
    emailPlaceholder: string;
    passwordPlaceholder: string;
    namePlaceholder: string;
    signingIn: string;
    creatingAccount: string;
  };
  home: {
    latestStories: string;
    trending: string;
    noStories: string;
  };
  news: {
    title: string;
    allRegions: string;
    noArticles: string;
  };
  saved: {
    emptyTitle: string;
    emptySubtitle: string;
    browseStories: string;
  };
  submitStory: {
    title: string;
    headlinePlaceholder: string;
    summaryPlaceholder: string;
    submitForReview: string;
  };
}

export const DICTIONARIES: Record<SupportedLocale, AppDictionary> = {
  'en-IN': {
    navigation: {
      home: 'Home',
      news: 'News',
      explore: 'Explore',
      videos: 'Videos',
      profile: 'Profile',
    },
    common: {
      searchPlaceholder: 'Search news, videos, creators...',
      signIn: 'Sign In',
      createAccount: 'Create Account',
      signOut: 'Sign Out',
      savedStories: 'Saved Stories',
      comments: 'Comments',
      share: 'Share',
      save: 'Save',
      like: 'Like',
      follow: 'Follow',
      following: 'Following',
      more: 'more',
      less: 'less',
      back: 'Back',
      submit: 'Submit',
      cancel: 'Cancel',
    },
    auth: {
      emailPlaceholder: 'Email address',
      passwordPlaceholder: 'Password',
      namePlaceholder: 'Full name',
      signingIn: 'Signing in...',
      creatingAccount: 'Creating account...',
    },
    home: {
      latestStories: 'Latest Stories',
      trending: 'Trending',
      noStories: 'No stories available.',
    },
    news: {
      title: 'Regional News',
      allRegions: 'All Regions',
      noArticles: 'No articles found.',
    },
    saved: {
      emptyTitle: 'No saved stories yet',
      emptySubtitle: 'Bookmark articles and videos to read or watch later.',
      browseStories: 'Browse Stories',
    },
    submitStory: {
      title: 'Submit Your Story',
      headlinePlaceholder: 'Story headline',
      summaryPlaceholder: 'Brief summary',
      submitForReview: 'Submit for Review',
    },
  },
  'hi-IN': {
    navigation: {
      home: 'होम',
      news: 'समाचार',
      explore: 'खोजें',
      videos: 'वीडियो',
      profile: 'प्रोफ़ाइल',
    },
    common: {
      searchPlaceholder: 'समाचार, वीडियो, क्रिएटर खोजें...',
      signIn: 'साइन इन करें',
      createAccount: 'खाता बनाएं',
      signOut: 'साइन आउट',
      savedStories: 'सहेजी गई कहानियाँ',
      comments: 'टिप्पणियाँ',
      share: 'शेयर करें',
      save: 'सहेजें',
      like: 'पसंद',
      follow: 'फ़ॉलो करें',
      following: 'फ़ॉलो कर रहे हैं',
      more: 'और देखें',
      less: 'कम',
      back: 'वापस',
      submit: 'सबमिट करें',
      cancel: 'रद्द करें',
    },
    auth: {
      emailPlaceholder: 'ईमेल पता',
      passwordPlaceholder: 'पासवर्ड',
      namePlaceholder: 'पूरा नाम',
      signingIn: 'साइन इन हो रहा है...',
      creatingAccount: 'खाता बन रहा है...',
    },
    home: {
      latestStories: 'ताज़ा खबरें',
      trending: 'ट्रेंडिंग',
      noStories: 'कोई कहानी उपलब्ध नहीं है।',
    },
    news: {
      title: 'क्षेत्रीय समाचार',
      allRegions: 'सभी क्षेत्र',
      noArticles: 'कोई लेख नहीं मिला।',
    },
    saved: {
      emptyTitle: 'अभी कोई सहेजी गई कहानी नहीं है',
      emptySubtitle: 'बाद में पढ़ने या देखने के लिए लेख और वीडियो बुकमार्क करें।',
      browseStories: 'कहानियाँ देखें',
    },
    submitStory: {
      title: 'अपनी कहानी सबमिट करें',
      headlinePlaceholder: 'कहानी का शीर्षक',
      summaryPlaceholder: 'संक्षिप्त विवरण',
      submitForReview: 'समीक्षा के लिए भेजें',
    },
  },
  'te-IN': {
    navigation: {
      home: 'హోమ్',
      news: 'వార్తలు',
      explore: 'అన్వేషణ',
      videos: 'వీడియోలు',
      profile: 'ప్రొఫైల్',
    },
    common: {
      searchPlaceholder: 'వార్తలు, వీడియోలు, క్రియేటర్లను వెతకండి...',
      signIn: 'సైన్ ఇన్',
      createAccount: 'ఖాతా సృష్టించండి',
      signOut: 'సైన్ అవుట్',
      savedStories: 'సేవ్ చేసిన కథనాలు',
      comments: 'వ్యాఖ్యలు',
      share: 'షేర్',
      save: 'సేవ్',
      like: 'లైక్',
      follow: 'ఫాలో',
      following: 'ఫాలోయింగ్',
      more: 'మరిన్ని',
      less: 'తక్కువ',
      back: 'వెనుకకు',
      submit: 'సమర్పించండి',
      cancel: 'రద్దు చేయండి',
    },
    auth: {
      emailPlaceholder: 'ఇమెయిల్ చిరునామా',
      passwordPlaceholder: 'పాస్‌వర్డ్',
      namePlaceholder: 'పూర్తి పేరు',
      signingIn: 'సైన్ ఇన్ అవుతోంది...',
      creatingAccount: 'ఖాతా సృష్టించబడుతోంది...',
    },
    home: {
      latestStories: 'తాజా కథనాలు',
      trending: 'ట్రెండింగ్',
      noStories: 'కథనాలు అందుబాటులో లేవు.',
    },
    news: {
      title: 'ప్రాంతీయ వార్తలు',
      allRegions: 'అన్ని ప్రాంతాలు',
      noArticles: 'కథనాలు కనుగొనబడలేదు.',
    },
    saved: {
      emptyTitle: 'ఇంకా సేవ్ చేసిన కథనాలు లేవు',
      emptySubtitle: 'తర్వాత చదవడానికి లేదా చూడటానికి కథనాలు మరియు వీడియోలను బుక్‌మార్క్ చేయండి.',
      browseStories: 'కథనాలను చూడండి',
    },
    submitStory: {
      title: 'మీ కథనాన్ని పంపండి',
      headlinePlaceholder: 'కథనం శీర్షిక',
      summaryPlaceholder: 'సంక్షిప్త వివరణ',
      submitForReview: 'సమీక్ష కోసం పంపండి',
    },
  },
  ar: {
    navigation: {
      home: 'الرئيسية',
      news: 'الأخبار',
      explore: 'استكشاف',
      videos: 'فيديو',
      profile: 'الملف الشخصي',
    },
    common: {
      searchPlaceholder: 'ابحث عن الأخبار والفيديوهات...',
      signIn: 'تسجيل الدخول',
      createAccount: 'إنشاء حساب',
      signOut: 'تسجيل الخروج',
      savedStories: 'القصص المحفوظة',
      comments: 'التعليقات',
      share: 'مشاركة',
      save: 'حفظ',
      like: 'إعجاب',
      follow: 'متابعة',
      following: 'متابَع',
      more: 'المزيد',
      less: 'أقل',
      back: 'رجوع',
      submit: 'إرسال',
      cancel: 'إلغاء',
    },
    auth: {
      emailPlaceholder: 'البريد الإلكتروني',
      passwordPlaceholder: 'كلمة المرور',
      namePlaceholder: 'الاسم الكامل',
      signingIn: 'جارٍ تسجيل الدخول...',
      creatingAccount: 'جارٍ إنشاء الحساب...',
    },
    home: {
      latestStories: 'أحدث القصص',
      trending: 'الرائج',
      noStories: 'لا توجد قصص متاحة.',
    },
    news: {
      title: 'الأخبار الإقليمية',
      allRegions: 'جميع المناطق',
      noArticles: 'لم يتم العثور على مقالات.',
    },
    saved: {
      emptyTitle: 'لا توجد قصص محفوظة بعد',
      emptySubtitle: 'احفظ المقالات والفيديوهات لقراءتها أو مشاهدتها لاحقاً.',
      browseStories: 'تصفح القصص',
    },
    submitStory: {
      title: 'أرسل قصتك',
      headlinePlaceholder: 'عنوان القصة',
      summaryPlaceholder: 'ملخص قصير',
      submitForReview: 'إرسال للمراجعة',
    },
  },
};

export function getDictionary(locale: SupportedLocale): AppDictionary {
  return DICTIONARIES[locale] ?? DICTIONARIES['en-IN'];
}
