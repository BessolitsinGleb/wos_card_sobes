document.addEventListener("DOMContentLoaded", function () {
  console.log("WOS site loaded");

  const translations = {
    ru: {
      "nav.about": "О нас",
      "nav.catalog": "Каталог",
      "nav.reviews": "Отзывы и портфолио",
      "about.title": "О нашей компании",
      "about.text":
        "WOS (Wave Of Saving) - компания, которая создает современные готовые сайты для клиентов.\n\nМы помогаем бизнесу, авторам и стартапам запускать красивые, быстрые и профессиональные сайты.\n\nНаша цель - помогать клиентам экономить время и деньги, получая качественные цифровые продукты.",
      "catalog.title": "Чем мы занимаемся",
      "catalog.item1": "Создаем современные готовые сайты",
      "catalog.item2": "Владельцы биржи WosFlow (скоро: наша биржа)",
      "catalog.item3":
        "Упрощаем жизнь людей в разных сферах через наши проекты",
      "form.title": "Оставить заявку",
      "form.subtitle": "Расскажите о проекте - мы скоро свяжемся с вами.",
      "reviews.title": "Отзывы и портфолио",
      "reviews.placeholder": "Скоро...",
      "contacts.title": "Контакты",
      "contacts.subtitle":
        "Обсудим сайт, запуск проекта или партнерство в удобном для вас формате.",
      "contacts.gleb": "Глеб",
      "contacts.marat": "Марат",
      "contacts.alex": "Алекс",
      "contacts.coceo": "Со-CEO",
      "contacts.phone": "Телефон",
      "contacts.developer": "Главный разработчик",
      "contacts.yandex": "Яндекс Мессенджер",
      "catalog.item4": "VoiceEmoji - анализатор эмоций по голосу",
      "catalog.item5": "Сайт-переходник на новостного telegram-бота",
      "catalog.item6":
        "Экосистема для контейнерного терминала(ЭДКТ) - демонстрационная версия",
      "catalog.item7": 'Сайт для ТЦ "Москва", г. Уссурийск',
    },
    en: {
      "nav.about": "About",
      "nav.catalog": "Catalog",
      "nav.reviews": "Reviews and Portfolio",
      "about.title": "About our company",
      "about.text":
        "WOS (Wave Of Saving) is a company that creates modern ready-made websites for clients.\n\nWe help businesses, creators and startups launch beautiful, fast and professional websites.\n\nOur goal is to help clients save time and money while getting high-quality digital products.",
      "catalog.title": "What we do",
      "catalog.item1": "Creating modern ready-made websites",
      "catalog.item2": "Owners of WosFlow exchange (soon: our exchange)",
      "catalog.item3":
        "Simplifying people's lives in various fields through our projects",
      "form.title": "Submit a request",
      "form.subtitle":
        "Tell us about your project - we will contact you shortly.",
      "reviews.title": "Reviews and Portfolio",
      "reviews.placeholder": "Coming soon...",
      "contacts.title": "Contacts",
      "contacts.subtitle":
        "Let's discuss a website, project launch or partnership in the format that works best for you.",
      "contacts.gleb": "Gleb",
      "contacts.marat": "Marat",
      "contacts.alex": "Alex",
      "contacts.coceo": "CO-CEO",
      "contacts.phone": "Phone",
      "contacts.developer": "Main developer",
      "contacts.yandex": "Yandex Messenger",
      "catalog.item4": "VoiceEmoji – a voice-based emotion analyzer",
      "catalog.item5": "Landing page for a news Telegram bot",
      "catalog.item6":
        "Ecosystem for a Container Terminal (EFCT) – Demo Version",
      "catalog.item7": 'Website for the "Moskva" Shopping Center, Ussuriysk',
    },
  };

  const navButtons = document.querySelectorAll(".nav-button");
  const contentSections = document.querySelectorAll(".content-section");
  const languageButtons = document.querySelectorAll(".language-button");
  const translatableElements = document.querySelectorAll("[data-i18n]");

  function setLanguage(language) {
    const selectedTranslations = translations[language] || translations.ru;

    document.documentElement.lang = language;

    translatableElements.forEach((element) => {
      const key = element.getAttribute("data-i18n");
      const value = selectedTranslations[key];

      if (value) {
        element.textContent = value;
      }
    });

    languageButtons.forEach((button) => {
      const isActive = button.getAttribute("data-language") === language;

      button.classList.toggle("active", isActive);
      button.setAttribute("aria-pressed", isActive.toString());
    });
  }

  navButtons.forEach((button) => {
    button.addEventListener("click", () => {
      navButtons.forEach((btn) => btn.classList.remove("active"));
      contentSections.forEach((section) => section.classList.remove("active"));

      button.classList.add("active");
      const sectionId = button.getAttribute("data-section");
      document.getElementById(sectionId).classList.add("active");
    });
  });

  languageButtons.forEach((button) => {
    button.addEventListener("click", () => {
      setLanguage(button.getAttribute("data-language"));
    });
  });

  setLanguage("ru");
});
