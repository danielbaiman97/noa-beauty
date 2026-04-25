export const languages = {
  he: { label: "עברית", shortLabel: "HE", dir: "rtl" },
  en: { label: "English", shortLabel: "EN", dir: "ltr" },
  ru: { label: "Русский", shortLabel: "RU", dir: "ltr" },
  ar: { label: "العربية", shortLabel: "AR", dir: "rtl" },
} as const;

export type Language = keyof typeof languages;
export type Direction = (typeof languages)[Language]["dir"];

export const defaultLanguage: Language = "he";

export function isLanguage(value: string | null): value is Language {
  return Boolean(value && value in languages);
}

export const translations = {
  he: {
    nav: {
      home: "בית",
      services: "טיפולים",
      gallery: "גלריה",
      faq: "שאלות",
      contact: "צור קשר",
      booking: "קבעי תור אונליין",
      whatsapp: "יש לך שאלה? דברי איתנו בוואטסאפ",
      languageLabel: "בחירת שפה",
    },
    hero: {
      eyebrow: "קליניקת יופי פרטית באווירה רגועה ומדויקת",
      title: "יופי טבעי, טיפול מדויק",
      subtitle:
        "ב-Noa Beauty כל טיפול נבנה סביב העור שלך, הקצב שלך והמראה שאת רוצה לשמר: נקי, טבעי, מטופח ואלגנטי.",
      primaryCta: "קבעי תור אונליין",
      secondaryCta: "יש לך שאלה? דברי איתנו בוואטסאפ",
      imageAlt: "טיפול פנים מקצועי בקליניקת Noa Beauty",
      statNumber: "60",
      statText: "דקות של שקט, דיוק וטיפוח",
      trustPoints: [
        "אבחון עור לפני טיפול",
        "חומרים איכותיים",
        "תוצאה עדינה וטבעית",
      ],
    },
    why: {
      eyebrow: "למה Noa Beauty",
      title: "טיפול שמרגיש יוקרתי, אישי ונכון לעור שלך",
      description:
        "כל פרט בקליניקה נבחר כדי לחבר בין מקצועיות, ניקיון, רוגע ותוצאה שנראית טבעית גם ביום שאחרי.",
      benefits: [
        {
          title: "התאמה אישית לסוג העור",
          text: "לפני כל טיפול נבין את מצב העור, הרגישויות והמטרה, כדי לבחור טיפול מדויק ולא גנרי.",
        },
        {
          title: "יחס אישי ואווירה נעימה",
          text: "מרחב שקט ונקי שבו אפשר להירגע באמת, לקבל הסבר ברור ולהרגיש בידיים טובות.",
        },
        {
          title: "תוצאות טבעיות ומדויקות",
          text: "המטרה היא להדגיש את היופי הקיים: עור חיוני, גבות מסודרות ומראה מטופח בלי עומס.",
        },
      ],
    },
    services: {
      eyebrow: "הטיפולים",
      title: "בחרי את הטיפול שמתאים למה שהעור שלך מבקש עכשיו",
      description:
        "אפשר להגיע לטיפול ממוקד או להתחיל באבחון קצר ולבנות מסלול טיפוח אישי.",
      cta: "קבעי תור אונליין",
      startingFrom: "מחיר התחלתי",
      items: [
        {
          title: "טיפול פנים קלאסי",
          description:
            "טיפול פנים קלאסי לניקוי, הזנה והרגעה של העור, מתאים למראה רענן, מאוזן ומטופח.",
          duration: "60 דקות",
          price: "החל מ-250 ₪",
        },
        {
          title: "ניקוי פנים עמוק",
          description:
            "ניקוי פנים עמוק ויסודי לעור עם גודש, נקבוביות ומרקם לא אחיד, עם עבודה עדינה ומדויקת.",
          duration: "75 דקות",
          price: "החל מ-320 ₪",
        },
        {
          title: "טיפול זוהר לפני אירוע",
          description:
            "טיפול זוהר לפני אירוע שמעניק לעור מראה חיוני, חלק ומואר לקראת יום חשוב.",
          duration: "50 דקות",
          price: "החל מ-280 ₪",
        },
        {
          title: "טיפול אקנה",
          description:
            "טיפול אקנה מותאם אישית לעור עם פצעונים, אדמומיות או חוסר איזון, בגישה רגועה ומקצועית.",
          duration: "45 דקות",
          price: "החל מ-180 ₪",
        },
      ],
    },
    process: {
      eyebrow: "איך זה עובד",
      title: "תהליך קצר, ברור ומותאם אלייך",
      description:
        "מהרגע הראשון ועד סוף הטיפול, הכל נבנה כדי שתרגישי רגועה ותדעי בדיוק מה קורה.",
      steps: [
        {
          title: "אבחון קצר",
          text: "נבדוק את מצב העור, הרגישויות והמטרה שלך לפני שבוחרים טיפול.",
        },
        {
          title: "התאמת טיפול",
          text: "נבחר חומרים וקצב עבודה שמתאימים לעור שלך ולתוצאה הרצויה.",
        },
        {
          title: "טיפול רגוע ומדויק",
          text: "הטיפול מתבצע באווירה שקטה, עם הסבר ברור ותשומת לב לפרטים.",
        },
      ],
    },
    gallery: {
      eyebrow: "גלריה",
      title: "מקום שנראה נקי, רגוע ומזמין עוד לפני הטיפול",
      description:
        "הצצה לאווירה, לטיפולים ולרגעים הקטנים שהופכים את החוויה לאישית ונעימה.",
      items: [
        { alt: "חדר טיפולים רגוע ונקי בקליניקת Noa Beauty", label: "חדר הטיפולים" },
        { alt: "טיפול פנים מקצועי בקליניקת Noa Beauty", label: "טיפול פנים" },
        { alt: "מוצרי טיפוח מקצועיים לטיפולי פנים", label: "מוצרי טיפוח" },
        { alt: "אווירה רגועה ומקצועית בקליניקת יופי", label: "אווירה" },
        { alt: "תוצאה טבעית ומטופחת לאחר טיפול פנים", label: "לפני ואחרי" },
        { alt: "עור זוהר לאחר טיפול פנים לפני אירוע", label: "תוצאה זוהרת" },
      ],
    },
    testimonials: {
      eyebrow: "לקוחות מספרות",
      title: "חוויה שקטה, יחס אישי ותוצאה שרואים",
      items: [
        {
          name: "שירה ל.",
          treatment: "טיפול פנים קלאסי",
          text: "הגעתי עם עור עייף ויצאתי עם תחושה נקייה ורעננה שלא הייתה לי הרבה זמן. נועה הסבירה כל שלב והטיפול היה עדין ומדויק.",
        },
        {
          name: "מיכל א.",
          treatment: "טיפול זוהר לפני אירוע",
          text: "יום לפני אירוע חשוב רציתי מראה חיוני בלי אדמומיות. התוצאה הייתה טבעית, העור נראה מואר והאיפור ישב מושלם.",
        },
        {
          name: "דנה ר.",
          treatment: "עיצוב גבות והרמת ריסים",
          text: "סוף סוף מישהי שהבינה שאני רוצה גבות מסודרות אבל לא עשויות מדי. יצא נקי, מחמיא ועדין בדיוק כמו שביקשתי.",
        },
      ],
    },
    faq: {
      eyebrow: "שאלות נפוצות",
      title: "כל מה שכדאי לדעת לפני שקובעות",
      items: [
        {
          question: "איך אדע איזה טיפול מתאים לי?",
          answer:
            "אם את לא בטוחה, זה לגמרי טבעי. אפשר לכתוב לנו בוואטסאפ להתייעצות קצרה, או להשאיר פרטים ונחזור עם המלצה לפי מצב העור והמטרה שלך.",
        },
        {
          question: "האם הטיפול מתאים לעור רגיש?",
          answer:
            "כן, במקרים רבים אפשר להתאים טיפול גם לעור רגיש. לפני שמתחילים נבדוק רגישויות, שגרת טיפוח וטיפולים קודמים כדי לעבוד בעדינות ובבטחה.",
        },
        {
          question: "כמה זמן אורך טיפול?",
          answer:
            "רוב טיפולי הפנים נמשכים בין 45 ל-75 דקות, בהתאם לסוג הטיפול ולמצב העור. אם חשוב לך לתכנן זמן מדויק, אפשר לשאול אותנו בוואטסאפ לפני הקביעה.",
        },
        {
          question: "האם יש צורך בהכנה לפני טיפול?",
          answer:
            "מומלץ להגיע בלי איפור כבד ולהימנע מפילינגים פעילים באותו יום. אם יש רגישות, תרופות פעילות או טיפול קוסמטי אחרון, כדאי לעדכן אותנו מראש.",
        },
        {
          question: "מה קורה אם אני לא בטוחה מה לקבוע?",
          answer:
            "אין צורך לנחש לבד. אפשר לשלוח הודעה בוואטסאפ להתייעצות קצרה, ואפשר גם להשאיר פרטים ונחזור אלייך עם הכוונה לטיפול המתאים.",
        },
      ],
    },
    consultationCta: {
      title: "לא בטוחה איזה טיפול מתאים לך?",
      text: "אפשר לכתוב לנו בוואטסאפ להתייעצות קצרה, או להשאיר פרטים ונחזור אלייך עם המלצה לטיפול שמתאים לעור ולמטרה שלך.",
      primary: "קבעי תור אונליין",
      secondary: "התייעצות בוואטסאפ",
      details: "השאירי פרטים",
    },
    finalCta: {
      eyebrow: "מוכנה להתחיל?",
      title: "בואי נבנה טיפול שמכבד את העור שלך ומוציא ממנו את הכי יפה",
      description:
        "שלחי הודעה קצרה, ספרי מה חשוב לך, ונחזור אלייך עם המלצה ותיאום תור.",
      cta: "קבעי תור אונליין",
    },
    contact: {
      eyebrow: "השאירי פרטים",
      title: "נחזור אלייך להתאמת טיפול אישי",
      description:
        "כתבי איך אפשר ליצור איתך קשר ומה מעניין אותך, ונחזור עם מענה נעים וברור.",
      fullName: "שם מלא",
      phone: "טלפון",
      email: "אימייל",
      treatment: "טיפול שמעניין אותך",
      treatmentPlaceholder: "בחרי טיפול",
      message: "הודעה",
      submit: "שלחי פרטים",
      submitting: "שולחת פרטים...",
      success: "הפרטים נשלחו בהצלחה, נחזור אלייך בקרוב",
      error: "משהו השתבש בשליחה. נסי שוב או שלחי הודעה בוואטסאפ.",
      treatments: [
        "טיפול פנים קלאסי",
        "טיפול אקנה",
        "ניקוי פנים עמוק",
        "טיפול זוהר לפני אירוע",
      ],
    },
    footer: {
      tagline: "טיפולי יופי וטיפוח בהתאמה אישית",
      instagram: "Instagram",
      location: "מיקום: חולון",
      copyright: "© 2026 כל הזכויות שמורות",
    },
    mobileCta: "קבעי תור אונליין",
  },
  en: {
    nav: {
      home: "Home",
      services: "Treatments",
      gallery: "Gallery",
      faq: "FAQ",
      contact: "Contact",
      booking: "Book online",
      whatsapp: "Have a question? Talk to us on WhatsApp",
      languageLabel: "Choose language",
    },
    hero: {
      eyebrow: "A private beauty clinic with a calm, precise touch",
      title: "Natural beauty, precise care",
      subtitle:
        "At Noa Beauty, every treatment is built around your skin, your pace, and the polished natural look you want to keep.",
      primaryCta: "Book online",
      secondaryCta: "Have a question? Talk to us on WhatsApp",
      imageAlt: "Facial treatment at Noa Beauty clinic",
      statNumber: "60",
      statText: "Minutes of calm, precision, and care",
      trustPoints: [
        "Skin diagnosis before treatment",
        "High-quality professional products",
        "Soft and natural results",
      ],
    },
    why: {
      eyebrow: "Why Noa Beauty",
      title: "A premium treatment experience tailored to your skin",
      description:
        "Every detail in the clinic is chosen to combine professionalism, cleanliness, calm, and results that still look natural the next day.",
      benefits: [
        {
          title: "Personal match for your skin type",
          text: "Before each treatment, we understand your skin condition, sensitivities, and goals so the treatment is precise, not generic.",
        },
        {
          title: "Personal attention and a pleasant atmosphere",
          text: "A quiet, clean space where you can truly relax, understand every step, and feel in good hands.",
        },
        {
          title: "Natural, accurate results",
          text: "The goal is to enhance your existing beauty: vital skin, shaped brows, and a polished look without heaviness.",
        },
      ],
    },
    services: {
      eyebrow: "Treatments",
      title: "Choose the treatment your skin is asking for now",
      description:
        "Come for a focused treatment or start with a short diagnosis and build a personal care plan.",
      cta: "Book online",
      startingFrom: "Starting from",
      items: [
        {
          title: "Classic facial",
          description:
            "A classic facial for cleansing, nourishment, and calming care, designed for skin that wants to feel balanced, fresh, and polished.",
          duration: "60 minutes",
          price: "From ₪250",
        },
        {
          title: "Deep cleansing",
          description:
            "Deep facial cleansing for congestion, pores, and uneven texture, with gentle and precise work for a cleaner start.",
          duration: "75 minutes",
          price: "From ₪320",
        },
        {
          title: "Event glow treatment",
          description:
            "An event glow treatment for skin that needs a vital, smooth, luminous look before an important day.",
          duration: "50 minutes",
          price: "From ₪280",
        },
        {
          title: "Acne treatment",
          description:
            "A personalized acne treatment for blemish-prone, red, or unbalanced skin, with a calm and professional approach.",
          duration: "45 minutes",
          price: "From ₪180",
        },
      ],
    },
    process: {
      eyebrow: "How it works",
      title: "A clear, calm process tailored to you",
      description:
        "From the first moment to the end of treatment, every step is designed to feel relaxed, transparent, and precise.",
      steps: [
        {
          title: "Short diagnosis",
          text: "We check your skin condition, sensitivities, and goals before choosing the treatment.",
        },
        {
          title: "Treatment match",
          text: "Products and pace are selected according to your skin and the result you want.",
        },
        {
          title: "Calm, precise care",
          text: "The treatment is done quietly, with clear explanations and attention to detail.",
        },
      ],
    },
    gallery: {
      eyebrow: "Gallery",
      title: "A space that feels clean, calm, and inviting before the treatment even begins",
      description:
        "A glimpse into the atmosphere, treatments, and small moments that make the experience personal and pleasant.",
      items: [
        { alt: "Noa Beauty treatment room", label: "Treatment room" },
        { alt: "Facial treatment in the clinic", label: "Facial treatment" },
        { alt: "Professional skincare products", label: "Skincare products" },
        { alt: "Calm clinic atmosphere", label: "Atmosphere" },
        { alt: "Before and after result", label: "Before and after" },
        { alt: "Glowing result after treatment", label: "Glowing result" },
      ],
    },
    testimonials: {
      eyebrow: "Client stories",
      title: "A quiet experience, personal care, and visible results",
      items: [
        {
          name: "Shira L.",
          treatment: "Classic facial",
          text: "I arrived with tired skin and left feeling clean and refreshed in a way I had not felt for a long time. Noa explained every step and the treatment was gentle and precise.",
        },
        {
          name: "Michal A.",
          treatment: "Event glow treatment",
          text: "The day before an important event, I wanted a vital look without redness. The result was natural, my skin looked luminous, and the makeup sat perfectly.",
        },
        {
          name: "Dana R.",
          treatment: "Brow shaping and lash lift",
          text: "Finally someone understood that I wanted tidy brows without looking overdone. It came out clean, flattering, and exactly as soft as I asked.",
        },
      ],
    },
    faq: {
      eyebrow: "FAQ",
      title: "Everything worth knowing before booking",
      items: [
        {
          question: "How do I know which treatment is right for me?",
          answer:
            "If you are not sure, that is completely normal. You can message us on WhatsApp for a short consultation, or leave your details and we will recommend a treatment based on your skin and goal.",
        },
        {
          question: "Is the treatment suitable for sensitive skin?",
          answer:
            "In many cases, yes. Before we begin, we check sensitivities, skincare routine, and recent treatments so the session can stay gentle and safe.",
        },
        {
          question: "How long does a treatment take?",
          answer:
            "Most facial treatments take 45 to 75 minutes, depending on the treatment and skin condition. If you need exact timing, you can ask us on WhatsApp before booking.",
        },
        {
          question: "Do I need to prepare before treatment?",
          answer:
            "It is best to avoid heavy makeup and active exfoliants on the same day. If you have sensitivities, active medication, or a recent cosmetic treatment, please tell us in advance.",
        },
        {
          question: "What if I am not sure what to book?",
          answer:
            "You do not need to guess. Send us a WhatsApp message for a short consultation, or leave your details and we will guide you toward the right treatment.",
        },
      ],
    },
    consultationCta: {
      title: "Not sure which treatment is right for you?",
      text: "You can message us on WhatsApp for a short consultation, or leave your details and we will recommend a treatment that fits your skin and goal.",
      primary: "Book online",
      secondary: "WhatsApp consultation",
      details: "Leave details",
    },
    finalCta: {
      eyebrow: "Ready to begin?",
      title: "Let’s build a treatment that respects your skin and brings out its best",
      description:
        "Send a short message, tell us what matters to you, and we will reply with a recommendation and appointment options.",
      cta: "Book online",
    },
    contact: {
      eyebrow: "Leave your details",
      title: "We will get back to you with a personal treatment match",
      description:
        "Tell us how to reach you and what interests you, and we will respond clearly and warmly.",
      fullName: "Full name",
      phone: "Phone",
      email: "Email",
      treatment: "Treatment of interest",
      treatmentPlaceholder: "Choose a treatment",
      message: "Message",
      submit: "Send details",
      submitting: "Sending details...",
      success: "Your details were sent successfully. We will get back to you soon.",
      error: "Something went wrong. Please try again or send us a WhatsApp message.",
      treatments: [
        "Classic facial",
        "Acne treatment",
        "Deep facial cleansing",
        "Event glow treatment",
      ],
    },
    footer: {
      tagline: "Personalized beauty and skincare treatments",
      instagram: "Instagram",
      location: "Location: holon",
      copyright: "© 2026 All rights reserved",
    },
    mobileCta: "Book online",
  },
  ru: {
    nav: {
      home: "Главная",
      services: "Услуги",
      gallery: "Галерея",
      faq: "Вопросы",
      contact: "Контакты",
      booking: "Записаться онлайн",
      whatsapp: "Есть вопрос? Напишите нам в WhatsApp",
      languageLabel: "Выбор языка",
    },
    hero: {
      eyebrow: "Частная студия красоты со спокойным и точным подходом",
      title: "Естественная красота, точный уход",
      subtitle:
        "В Noa Beauty каждая процедура строится вокруг вашей кожи, вашего темпа и естественного ухоженного образа, который хочется сохранить.",
      primaryCta: "Записаться онлайн",
      secondaryCta: "Есть вопрос? Напишите нам в WhatsApp",
      imageAlt: "Процедура для лица в клинике Noa Beauty",
      statNumber: "60",
      statText: "Минут спокойствия, точности и заботы",
      trustPoints: [
        "Диагностика кожи перед процедурой",
        "Качественная профессиональная косметика",
        "Мягкий и естественный результат",
      ],
    },
    why: {
      eyebrow: "Почему Noa Beauty",
      title: "Премиальный уход, подобранный именно для вашей кожи",
      description:
        "Каждая деталь в студии выбрана так, чтобы объединить профессионализм, чистоту, спокойствие и результат, который выглядит естественно.",
      benefits: [
        {
          title: "Индивидуальный подбор по типу кожи",
          text: "Перед процедурой мы оцениваем состояние кожи, чувствительность и цель, чтобы уход был точным, а не шаблонным.",
        },
        {
          title: "Личное внимание и приятная атмосфера",
          text: "Тихое и чистое пространство, где можно расслабиться, понять каждый этап и чувствовать себя уверенно.",
        },
        {
          title: "Естественные и точные результаты",
          text: "Наша цель — подчеркнуть вашу красоту: свежая кожа, аккуратные брови и ухоженный образ без перегруза.",
        },
      ],
    },
    services: {
      eyebrow: "Услуги",
      title: "Выберите процедуру, которая сейчас нужна вашей коже",
      description:
        "Можно прийти на конкретный уход или начать с короткой диагностики и собрать личный план.",
      cta: "Записаться онлайн",
      startingFrom: "Стартовая цена",
      items: [
        {
          title: "Классический уход за лицом",
          description:
            "Классический уход за лицом для очищения, питания и успокоения кожи, которой нужны свежесть, баланс и ухоженный вид.",
          duration: "60 минут",
          price: "От 250 ₪",
        },
        {
          title: "Глубокое очищение",
          description:
            "Глубокое очищение лица для забитых пор, неровной текстуры и кожи, которой нужен чистый и мягкий старт.",
          duration: "75 минут",
          price: "От 320 ₪",
        },
        {
          title: "Сияние перед событием",
          description:
            "Процедура сияния перед событием для свежего, гладкого и более светлого вида кожи перед важным днем.",
          duration: "50 минут",
          price: "От 280 ₪",
        },
        {
          title: "Лечение акне",
          description:
            "Индивидуальный уход при акне для кожи с высыпаниями, покраснением или дисбалансом, в спокойном профессиональном подходе.",
          duration: "45 минут",
          price: "От 180 ₪",
        },
      ],
    },
    process: {
      eyebrow: "Как это работает",
      title: "Короткий, понятный и спокойный процесс",
      description:
        "От первой минуты до конца процедуры все построено так, чтобы вы чувствовали спокойствие и понимали каждый этап.",
      steps: [
        {
          title: "Короткая диагностика",
          text: "Мы оцениваем состояние кожи, чувствительность и вашу цель перед выбором ухода.",
        },
        {
          title: "Подбор процедуры",
          text: "Подбираем средства и темп работы под вашу кожу и желаемый результат.",
        },
        {
          title: "Спокойный и точный уход",
          text: "Процедура проходит в тихой атмосфере, с понятными объяснениями и вниманием к деталям.",
        },
      ],
    },
    gallery: {
      eyebrow: "Галерея",
      title: "Пространство, которое выглядит чистым, спокойным и гостеприимным",
      description:
        "Небольшой взгляд на атмосферу, процедуры и детали, которые делают визит личным и приятным.",
      items: [
        { alt: "Кабинет Noa Beauty", label: "Кабинет" },
        { alt: "Процедура для лица в студии", label: "Уход за лицом" },
        { alt: "Профессиональная косметика", label: "Косметика" },
        { alt: "Спокойная атмосфера студии", label: "Атмосфера" },
        { alt: "Результат до и после", label: "До и после" },
        { alt: "Сияющий результат после процедуры", label: "Сияющий результат" },
      ],
    },
    testimonials: {
      eyebrow: "Отзывы клиентов",
      title: "Спокойный опыт, личное внимание и заметный результат",
      items: [
        {
          name: "Шира Л.",
          treatment: "Классический уход за лицом",
          text: "Я пришла с уставшей кожей, а ушла с ощущением чистоты и свежести, которого давно не было. Ноа объясняла каждый этап, все было мягко и точно.",
        },
        {
          name: "Михаль А.",
          treatment: "Сияние перед событием",
          text: "За день до важного события хотелось свежего вида без покраснений. Результат получился естественным, кожа сияла, макияж лег идеально.",
        },
        {
          name: "Дана Р.",
          treatment: "Брови и лифтинг ресниц",
          text: "Наконец-то меня поняли: я хотела аккуратные брови, но без эффекта перегруза. Получилось чисто, нежно и очень красиво.",
        },
      ],
    },
    faq: {
      eyebrow: "Вопросы",
      title: "Что стоит знать перед записью",
      items: [
        {
          question: "Как понять, какая процедура мне подходит?",
          answer:
            "Если вы не уверены, это абсолютно нормально. Можно написать нам в WhatsApp для короткой консультации или оставить данные, и мы подскажем уход по состоянию кожи и вашей цели.",
        },
        {
          question: "Подходит ли процедура чувствительной коже?",
          answer:
            "Во многих случаях да. Перед процедурой мы уточняем чувствительность, домашний уход и недавние процедуры, чтобы работать мягко и безопасно.",
        },
        {
          question: "Сколько длится процедура?",
          answer:
            "Большинство процедур для лица занимает от 45 до 75 минут, в зависимости от ухода и состояния кожи. Если нужно точно рассчитать время, напишите нам в WhatsApp перед записью.",
        },
        {
          question: "Нужна ли подготовка перед процедурой?",
          answer:
            "Лучше избегать плотного макияжа и активных пилингов в день процедуры. Если есть чувствительность, активные препараты или недавняя косметическая процедура, сообщите нам заранее.",
        },
        {
          question: "Что если я не уверена, что записать?",
          answer:
            "Не нужно выбирать наугад. Напишите нам в WhatsApp для короткой консультации или оставьте данные, и мы поможем подобрать подходящий уход.",
        },
      ],
    },
    consultationCta: {
      title: "Не уверены, какая процедура вам подходит?",
      text: "Можно написать нам в WhatsApp для короткой консультации или оставить данные, и мы вернемся с рекомендацией ухода под вашу кожу и цель.",
      primary: "Записаться онлайн",
      secondary: "Консультация в WhatsApp",
      details: "Оставить данные",
    },
    finalCta: {
      eyebrow: "Готовы начать?",
      title: "Давайте подберем уход, который уважает вашу кожу и раскрывает ее красоту",
      description:
        "Напишите короткое сообщение, расскажите, что важно, и мы вернемся с рекомендацией и вариантами записи.",
      cta: "Записаться онлайн",
    },
    contact: {
      eyebrow: "Оставьте данные",
      title: "Мы вернемся с персональной рекомендацией",
      description:
        "Напишите, как с вами связаться и какая процедура интересует, и мы ответим тепло и понятно.",
      fullName: "Полное имя",
      phone: "Телефон",
      email: "Email",
      treatment: "Интересующая процедура",
      treatmentPlaceholder: "Выберите процедуру",
      message: "Сообщение",
      submit: "Отправить",
      submitting: "Отправляем данные...",
      success: "Данные успешно отправлены. Мы скоро свяжемся с вами.",
      error: "Что-то пошло не так. Попробуйте еще раз или напишите в WhatsApp.",
      treatments: [
        "Классический уход за лицом",
        "Лечение акне",
        "Глубокое очищение лица",
        "Сияние перед событием",
      ],
    },
    footer: {
      tagline: "Персональные процедуры красоты и ухода",
      instagram: "Instagram",
      location: "Локация: Холо́н",
      copyright: "© 2026 Все права защищены",
    },
    mobileCta: "Записаться онлайн",
  },
  ar: {
    nav: {
      home: "الرئيسية",
      services: "العلاجات",
      gallery: "المعرض",
      faq: "الأسئلة",
      contact: "تواصل",
      booking: "احجزي موعدًا أونلاين",
      whatsapp: "لديك سؤال؟ تحدثي معنا عبر واتساب",
      languageLabel: "اختيار اللغة",
    },
    hero: {
      eyebrow: "عيادة جمال خاصة بأجواء هادئة ولمسة دقيقة",
      title: "جمال طبيعي، عناية دقيقة",
      subtitle:
        "في Noa Beauty، كل علاج يُبنى حول بشرتك، إيقاعك، والمظهر الطبيعي الأنيق الذي ترغبين بالحفاظ عليه.",
      primaryCta: "احجزي موعدًا أونلاين",
      secondaryCta: "لديك سؤال؟ تحدثي معنا عبر واتساب",
      imageAlt: "علاج بشرة في عيادة Noa Beauty",
      statNumber: "60",
      statText: "دقيقة من الهدوء والدقة والعناية",
      trustPoints: [
        "تشخيص البشرة قبل العلاج",
        "مواد احترافية عالية الجودة",
        "نتيجة ناعمة وطبيعية",
      ],
    },
    why: {
      eyebrow: "لماذا Noa Beauty",
      title: "علاج فاخر وشخصي ومناسب لبشرتك",
      description:
        "كل تفصيل في العيادة اختير ليجمع بين المهنية، النظافة، الهدوء، ونتيجة تبدو طبيعية حتى في اليوم التالي.",
      benefits: [
        {
          title: "ملاءمة شخصية لنوع البشرة",
          text: "قبل كل علاج نفهم حالة البشرة والحساسيات والهدف، لنختار علاجًا دقيقًا وليس عامًا.",
        },
        {
          title: "اهتمام شخصي وأجواء مريحة",
          text: "مساحة هادئة ونظيفة يمكنك فيها الاسترخاء، فهم كل خطوة، والشعور بأنك بين أيدٍ أمينة.",
        },
        {
          title: "نتائج طبيعية ودقيقة",
          text: "الهدف هو إبراز جمالك الطبيعي: بشرة حيوية، حواجب مرتبة، ومظهر مصقول بلا مبالغة.",
        },
      ],
    },
    services: {
      eyebrow: "العلاجات",
      title: "اختاري العلاج الذي تحتاجه بشرتك الآن",
      description:
        "يمكنك الحضور لعلاج محدد أو البدء بتشخيص قصير وبناء خطة عناية شخصية.",
      cta: "احجزي موعدًا أونلاين",
      startingFrom: "السعر يبدأ من",
      items: [
        {
          title: "علاج وجه كلاسيكي",
          description:
            "علاج وجه كلاسيكي لتنظيف البشرة وتغذيتها وتهدئتها، مناسب لمظهر منتعش ومتوازن ومعتنى به.",
          duration: "60 دقيقة",
          price: "ابتداءً من 250 ₪",
        },
        {
          title: "تنظيف عميق",
          description:
            "تنظيف عميق للوجه للبشرة التي تعاني من احتقان أو مسام أو ملمس غير متوازن، بعمل لطيف ودقيق.",
          duration: "75 دقيقة",
          price: "ابتداءً من 320 ₪",
        },
        {
          title: "علاج إشراقة قبل مناسبة",
          description:
            "علاج زوهري قبل مناسبة يمنح البشرة مظهرًا حيويًا وناعمًا ومشرقًا قبل يوم مهم.",
          duration: "50 دقيقة",
          price: "ابتداءً من 280 ₪",
        },
        {
          title: "علاج حب الشباب",
          description:
            "علاج حب شباب مخصص للبشرة المعرضة للبثور أو الاحمرار أو عدم التوازن، بأسلوب هادئ ومهني.",
          duration: "45 دقيقة",
          price: "ابتداءً من 180 ₪",
        },
      ],
    },
    process: {
      eyebrow: "كيف يعمل الأمر",
      title: "خطوات قصيرة وواضحة ومناسبة لك",
      description:
        "من اللحظة الأولى وحتى نهاية العلاج، كل خطوة مصممة لتشعري بالراحة وتعرفي ما يحدث.",
      steps: [
        {
          title: "تشخيص قصير",
          text: "نفحص حالة البشرة والحساسيات والهدف قبل اختيار العلاج.",
        },
        {
          title: "ملاءمة العلاج",
          text: "نختار المواد ووتيرة العمل بما يناسب بشرتك والنتيجة المطلوبة.",
        },
        {
          title: "علاج هادئ ودقيق",
          text: "يتم العلاج بأجواء هادئة، مع شرح واضح واهتمام بالتفاصيل.",
        },
      ],
    },
    gallery: {
      eyebrow: "المعرض",
      title: "مكان يبدو نظيفًا وهادئًا ودافئًا قبل بدء العلاج",
      description:
        "لمحة عن الأجواء والعلاجات والتفاصيل الصغيرة التي تجعل التجربة شخصية ومريحة.",
      items: [
        { alt: "غرفة العلاج في Noa Beauty", label: "غرفة العلاج" },
        { alt: "علاج وجه في العيادة", label: "علاج وجه" },
        { alt: "منتجات عناية احترافية", label: "منتجات العناية" },
        { alt: "أجواء هادئة في العيادة", label: "الأجواء" },
        { alt: "نتيجة قبل وبعد", label: "قبل وبعد" },
        { alt: "نتيجة مشرقة بعد العلاج", label: "نتيجة مشرقة" },
      ],
    },
    testimonials: {
      eyebrow: "آراء العميلات",
      title: "تجربة هادئة، اهتمام شخصي، ونتيجة واضحة",
      items: [
        {
          name: "شيرا ل.",
          treatment: "علاج وجه كلاسيكي",
          text: "وصلت ببشرة متعبة وخرجت بإحساس نظيف ومنتعش لم أشعر به منذ فترة. نوا شرحت كل خطوة وكان العلاج لطيفًا ودقيقًا.",
        },
        {
          name: "ميخال أ.",
          treatment: "علاج إشراقة قبل مناسبة",
          text: "قبل مناسبة مهمة أردت مظهرًا حيويًا من دون احمرار. النتيجة كانت طبيعية، البشرة مشرقة، والمكياج بدا مثاليًا.",
        },
        {
          name: "دانا ر.",
          treatment: "ترتيب الحواجب ورفع الرموش",
          text: "أخيرًا وجدت من فهمت أنني أريد حواجب مرتبة لكن غير مبالغ فيها. النتيجة نظيفة وناعمة ومناسبة تمامًا لما طلبت.",
        },
      ],
    },
    faq: {
      eyebrow: "أسئلة شائعة",
      title: "كل ما يهمك معرفته قبل الحجز",
      items: [
        {
          question: "كيف أعرف أي علاج يناسبني؟",
          answer:
            "إذا لم تكوني متأكدة فهذا طبيعي تمامًا. يمكنك مراسلتنا عبر واتساب لاستشارة قصيرة، أو ترك التفاصيل وسنقترح علاجًا يناسب بشرتك وهدفك.",
        },
        {
          question: "هل العلاج مناسب للبشرة الحساسة؟",
          answer:
            "في كثير من الحالات نعم. قبل البدء نسأل عن الحساسية وروتين العناية والعلاجات الأخيرة حتى يكون العلاج لطيفًا وآمنًا.",
        },
        {
          question: "كم يستغرق العلاج؟",
          answer:
            "معظم علاجات الوجه تستغرق بين 45 و75 دقيقة، حسب نوع العلاج وحالة البشرة. إذا كان الوقت مهمًا، يمكنك سؤالنا عبر واتساب قبل الحجز.",
        },
        {
          question: "هل أحتاج إلى تحضير قبل العلاج؟",
          answer:
            "يفضل تجنب المكياج الثقيل والمقشرات النشطة في يوم العلاج. إذا كانت لديك حساسية أو أدوية فعالة أو علاج تجميلي حديث، أخبرينا مسبقًا.",
        },
        {
          question: "ماذا لو لم أكن متأكدة مما أحجز؟",
          answer:
            "لا تحتاجين إلى التخمين. أرسلي لنا رسالة واتساب لاستشارة قصيرة، أو اتركي التفاصيل وسنساعدك على اختيار العلاج المناسب.",
        },
      ],
    },
    consultationCta: {
      title: "لستِ متأكدة أي علاج يناسبك؟",
      text: "يمكنك مراسلتنا عبر واتساب لاستشارة قصيرة، أو ترك التفاصيل وسنعود إليك بتوصية لعلاج يناسب بشرتك وهدفك.",
      primary: "احجزي موعدًا أونلاين",
      secondary: "استشارة عبر واتساب",
      details: "اتركي التفاصيل",
    },
    finalCta: {
      eyebrow: "جاهزة للبدء؟",
      title: "دعينا نبني علاجًا يحترم بشرتك ويُظهر أجمل ما فيها",
      description:
        "أرسلي رسالة قصيرة، أخبرينا بما يهمك، وسنعود إليك بتوصية وخيارات للحجز.",
      cta: "احجزي موعدًا أونلاين",
    },
    contact: {
      eyebrow: "اتركي التفاصيل",
      title: "سنعود إليك بملاءمة علاج شخصية",
      description:
        "اكتبي كيف يمكننا التواصل معك وما العلاج الذي يهمك، وسنرد عليك بلطف ووضوح.",
      fullName: "الاسم الكامل",
      phone: "الهاتف",
      email: "البريد الإلكتروني",
      treatment: "العلاج الذي يهمك",
      treatmentPlaceholder: "اختاري علاجًا",
      message: "رسالة",
      submit: "إرسال التفاصيل",
      submitting: "جارٍ إرسال التفاصيل...",
      success: "تم إرسال التفاصيل بنجاح، سنعود إليك قريبًا.",
      error: "حدث خطأ أثناء الإرسال. حاولي مرة أخرى أو أرسلي رسالة واتساب.",
      treatments: [
        "علاج وجه كلاسيكي",
        "علاج حب الشباب",
        "تنظيف عميق للوجه",
        "علاج إشراقة قبل مناسبة",
      ],
    },
    footer: {
      tagline: "علاجات جمال وعناية مخصصة",
      instagram: "Instagram",
      location: "الموقع: هولون",
      copyright: "© 2026 جميع الحقوق محفوظة",
    },
    mobileCta: "احجزي موعدًا أونلاين",
  },
} as const;
