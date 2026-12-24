/**
 * Словник перекладів для webpageliubhome (UA за замовчуванням + EN).
 * Вибір користувача зберігається у localStorage (ключ webpageliubhome_lang).
 */
window.SITE_TRANSLATIONS = {
  uk: {
    meta: {
      title: 'Лариса Любонько — webpageliubhome | Сайти-візитівки & Аналітика даних',
      description:
        'Персональне портфоліо Лариси Любонько: створення адаптивних сайтів-візитівок, лендингів та наочних дашбордів у Power BI та Excel.'
    },
    a11y: {
      skip: 'Перейти до основного вмісту'
    },
    nav: {
      about: 'Про мене',
      services: 'Послуги',
      portfolio: 'Портфоліо',
      contacts: 'Контакти'
    },
    hero: {
      badge: 'ПЕРСОНАЛЬНЕ ПОРТФОЛІО',
      firstName: 'ЛАРИСА',
      lastName: 'ЛЮБОНЬКО',
      subtitle: 'Створення сайтів-візитівок & Аналітика даних',
      description:
        'Допомагаю бізнесу та експертам отримати зрозумілу онлайн-присутність і навести лад у цифрах. Швидкі сайти, лендинги та наочні дашборди.',
      ctaPrimary: 'Обговорити проєкт',
      ctaSecondary: 'Мої роботи'
    },
    services: {
      kicker: 'ПОСЛУГИ',
      title: 'Чим я можу допомогти',
      web: {
        title: 'Сайти-візитівки & Лендинги',
        description:
          'Адаптивні, сучасні сторінки для вашого бізнесу чи особистого бренду. Швидко, без зайвого клопоту.',
        tag1: 'Адаптивний дизайн',
        tag2: 'HTML · CSS · React',
        tag3: 'Швидкий запуск'
      },
      data: {
        title: 'Аналітика & Дашборди',
        description:
          'Перетворюю заплутані таблиці на зрозумілі звіти у Power BI та Excel для впевнених рішень.',
        tag3: 'Очищення та структура'
      }
    },
    about: {
      kicker: 'ЗНАЙОМСТВО',
      title: 'Про мене',
      location: 'Вінниця, Україна',
      story:
        'Привіт! Я Лариса, живу у Вінниці. За освітою я інженер, понад 10 років працювала у харчовій промисловості (продажі та технології), потім перейшла у веб-розробку та верстку (HTML, CSS, React), а зараз активно розвиваюся в аналітиці даних. Я вірю, що технології мають спрощувати життя. Сьогодні я поєдную свій технічний досвід із сучасними AI-інструментами — це дозволяє створювати якісні сайти й аналітичні рішення значно швидше та доступніше.',
      pillar1: 'років у продажах і технологіях',
      pillar2: 'HTML, CSS, React',
      pillar3: 'Power BI, Excel та AI-підхід'
    },
    portfolio: {
      kicker: 'ВИБРАНІ ПРОЄКТИ',
      title: 'Портфоліо',
      viewGithub: 'Переглянути на GitHub',
      viewScreens: 'Переглянути 3 екрани',
      item1: {
        tag: 'Таймер',
        title: 'Додаток для дихальних практик',
        description: 'Веб-додаток на React/Vite для контролю фаз дихання та таймера.'
      },
      item2: {
        tag1: 'Очищення даних',
        tag2: 'Фільтри',
        title: 'Аналіз бестселерів (Power BI)',
        description: 'Візуалізація та очищення великого набору даних з інтерактивними фільтрами.',
        imageAlt: 'Скриншот дашборду Power BI — Аналіз бестселерів',
        openLabel: 'Відкрити галерею скриншотів дашборду бестселерів'
      },
      item3: {
        tag1: 'Візуалізація',
        tag2: 'Аналітика',
        title: 'Аналіз фільмів «Оскар» (Power BI)',
        description:
          'Інтерактивний дашборд із візуалізацією номінацій, переможців, жанрів і касових зборів кінопремії.',
        imageAlt: 'Скриншот інтерактивного дашборду Power BI — Аналіз фільмів «Оскар»',
        openLabel: 'Відкрити галерею скриншотів дашборду Оскар'
      },
      item4: {
        tag: 'Індивідуальний стиль',
        title: 'Цей сайт-візитівка (webpageliubhome)',
        description: 'Приклад теплого, індивідуального підходу до дизайну.'
      }
    },
    gallery: {
      close: 'Закрити галерею',
      prev: 'Попередній скриншот',
      next: 'Наступний скриншот',
      books: {
        tab1: 'Огляд продажів',
        tab2: 'Автори та роки',
        tab3: 'Українська спадщина',
        caption1: 'Загальні KPI, продажі та кількість книг за жанрами і перелік сучасних бестселерів.',
        caption2: 'Рейтинг найуспішніших авторів за продажами та динаміка продажів за роками публікації.',
        caption3: 'Розподіл авторів за жанрами та частка продажів за мовою оригіналу, включно з українською.'
      },
      oscar: {
        tab1: 'Номінації та перемоги',
        tab2: 'Жанри',
        tab3: 'Касові збори',
        caption1: 'Огляд номінацій, переможців, ключових KPI та рейтингу фільмів.',
        caption2: 'Порівняння бюджетів, прибутковості, динаміки номінацій та режисерів за жанрами.',
        caption3: 'Звʼязок бюджету й касових зборів та рейтинги студій і режисерів.'
      }
    },
    contacts: {
      kicker: "ЗВ'ЯЗОК",
      title: 'Є ідея або задача? Напишіть мені.',
      subtitle:
        'Обговоримо, чим я зможу допомогти — чи то нова сторінка для вашого проєкту, чи то звіт, який наведе лад у даних.'
    },
    footer: {
      owner: 'Лариса Любонько',
      note: 'Створено з теплом і увагою до деталей.'
    }
  },

  en: {
    meta: {
      title: 'Larysa Liubonko — webpageliubhome | Business Card Websites & Data Analytics',
      description:
        'Personal portfolio of Larysa Liubonko: business card websites, landing pages, and clear Power BI & Excel dashboards.'
    },
    a11y: {
      skip: 'Skip to main content'
    },
    nav: {
      about: 'About',
      services: 'Services',
      portfolio: 'Portfolio',
      contacts: 'Contact'
    },
    hero: {
      badge: 'PERSONAL PORTFOLIO',
      firstName: 'LARYSA',
      lastName: 'LIUBONKO',
      subtitle: 'Business Card Websites & Data Analytics',
      description:
        'I help small businesses and experts build a clear online presence and make sense of their numbers. Fast websites, landing pages, and visual dashboards.',
      ctaPrimary: "Let's talk",
      ctaSecondary: 'My work'
    },
    services: {
      kicker: 'WHAT I DO',
      title: 'How I can help',
      web: {
        title: 'Business Card Websites & Landings',
        description:
          'Responsive, modern pages for your business or personal brand. Fast, clean, and hassle-free.',
        tag1: 'Responsive design',
        tag2: 'HTML · CSS · React',
        tag3: 'Fast launch'
      },
      data: {
        title: 'Data Analytics & Dashboards',
        description:
          'Turning messy spreadsheets into clear Power BI and Excel reports for confident decisions.',
        tag3: 'Data cleaning & structure'
      }
    },
    about: {
      kicker: 'GET TO KNOW ME',
      title: 'About me',
      location: 'Vinnytsia, Ukraine',
      story:
        "Hi! I'm Larysa, based in Vinnytsia. I hold an engineering degree and spent over 10 years in the food industry (sales and technology), then transitioned into web development and markup (HTML, CSS, React), and now focus on data analytics. I believe technology should simplify life. Today, I combine my technical background with modern AI tools to deliver quality websites and analytical solutions faster and more affordably.",
      pillar1: 'years in sales & tech',
      pillar2: 'HTML, CSS, React',
      pillar3: 'Power BI, Excel & AI-powered'
    },
    portfolio: {
      kicker: 'SELECTED PROJECTS',
      title: 'Portfolio',
      viewGithub: 'View on GitHub',
      viewScreens: 'View 3 screens',
      item1: {
        tag: 'Timer',
        title: 'Breathing Practice App',
        description: 'A React/Vite web app for tracking breathing phases and timers.'
      },
      item2: {
        tag1: 'Data cleaning',
        tag2: 'Filters',
        title: 'Best-Selling Books Analysis',
        description: 'Cleaning and visualizing a large dataset in Power BI with interactive filters.',
        imageAlt: 'Power BI dashboard screenshot — Best-Selling Books Analysis',
        openLabel: 'Open Best-Selling Books dashboard screenshot gallery'
      },
      item3: {
        tag1: 'Visualization',
        tag2: 'Analytics',
        title: 'Oscar Films Analysis (Power BI)',
        description:
          'An interactive dashboard visualizing nominations, winners, genres, and box office trends of the Academy Awards.',
        imageAlt: 'Power BI interactive dashboard screenshot — Oscar Films Analysis',
        openLabel: 'Open Oscar dashboard screenshot gallery'
      },
      item4: {
        tag: 'Bespoke design',
        title: 'This Website (webpageliubhome)',
        description: 'An example of a warm, personalized approach to web design.'
      }
    },
    gallery: {
      close: 'Close gallery',
      prev: 'Previous screenshot',
      next: 'Next screenshot',
      books: {
        tab1: 'Sales Overview',
        tab2: 'Authors & Years',
        tab3: 'Ukrainian Heritage',
        caption1: 'Overall KPIs, genre sales & book counts, and top modern bestsellers.',
        caption2: 'Top-selling authors by original language and global sales trends by publication year.',
        caption3: 'Author distribution by genre and total sales share by original language, including Ukrainian.'
      },
      oscar: {
        tab1: 'Nominees & Wins',
        tab2: 'Genres',
        tab3: 'Box Office',
        caption1: 'Overview of nominations, winners, core KPIs, and top nominated films.',
        caption2: 'Budget vs. Oscars, genre profitability, nomination trends by year, and directors.',
        caption3: 'Budget-to-box-office correlation alongside top-grossing studios and directors.'
      }
    },
    contacts: {
      kicker: 'GET IN TOUCH',
      title: "Have an idea or a task? Let's talk.",
      subtitle:
        "Let's discuss how I can help — whether it's a new page for your project or a report that brings clarity to your data."
    },
    footer: {
      owner: 'Larysa Liubonko',
      note: 'Crafted with warmth and care for detail.'
    }
  }
};
