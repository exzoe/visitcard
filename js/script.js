const TELEGRAM_USERNAME = "kaizerdev";

document.querySelectorAll(".tg-link").forEach((link) => {
  link.href = `https://t.me/${TELEGRAM_USERNAME}`;
});

// Display the current year in the footer.
document.getElementById("year").textContent = new Date().getFullYear();

// Change the header background after scrolling.
const header = document.querySelector(".header");

window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 20);
});

// Open and close the mobile menu.
const menuBtn = document.querySelector(".menu-btn");
const mobileMenu = document.querySelector(".mobile-menu");

menuBtn.addEventListener("click", () => {
  mobileMenu.classList.toggle("open");
});

mobileMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mobileMenu.classList.remove("open");
  });
});

// Reveal sections when they enter the viewport.
const revealItems = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("visible"));
}

// Bilingual interface -------------------------------------------------------
const SITE_TRANSLATIONS = {"ru":["KAIZERDEV","Услуги","Примеры","Цены","Процесс","Написать в Telegram","☰","Услуги","Примеры","Цены","Процесс","Написать в Telegram","Беру новые проекты","Telegram-боты и сайты,","которые решают задачи бизнеса","Разрабатываю Telegram-ботов для автоматизации и современные адаптивные сайты для услуг, бизнеса и личного портфолио. Помогаю пройти весь путь от идеи до запуска.","Обсудить проект →","Посмотреть примеры","2 направления","боты и сайты","Python + Web","подходящий стек под задачу","Под ключ","от идеи до запуска","kaizerdev.site","WEB DEVELOPMENT","Сайт для бизнеса","Адаптивная страница, которая понятно рассказывает об услугах и приводит клиентов к заявке.","Обсудить проект","Адаптив","Дизайн","Запуск","9:41","● ● ▰","Business Assistant","бот","Здравствуйте! Чем могу помочь?","09:41","📋 Оставить заявку","🗓 Записаться","💼 Услуги","☎️ Контакты","Новая заявка уже у владельца","09:42 ✓✓","▣","Сайт адаптивен","удобен на любом экране","✓","Бот онлайн","работает круглосуточно","Python","aiogram","HTML","CSS","JavaScript","SQLite","REST API","Git","Услуги","Два направления разработки","Telegram-боты берут на себя рутинные процессы, а сайты помогают представить услугу или проект и привести клиента к нужному действию.","Telegram-боты","📨","Заявки и запись","Пошаговые анкеты, выбор услуг и времени, сбор контактов и отправка готовой заявки владельцу.","Telegram-боты","⚙️","Автоматизация","Уведомления, фоновые задачи, работа с внешними API и сценарии под конкретный процесс.","Telegram-боты","🗄","Базы и управление","Хранение пользователей и заявок, административные функции, статистика и роли.","Сайты","▣","Лендинги и визитки","Понятная презентация услуги, специалиста или проекта с акцентом на заявку и связь.","Сайты","📱","Адаптивная вёрстка","Корректное отображение на телефонах, планшетах и компьютерах без потери удобства.","Сайты","🔌","Формы и интеграции","Кнопки связи, формы заявок, интерактивные элементы и подключение нужных сервисов.","Примеры","Работающие примеры","Кейсы разделены по направлениям, чтобы было проще оценить логику ботов и подачу сайтов.","Направление 01","Telegram-боты","Автоматизация, заявки и внешние сервисы","Мастерская часов","Что требуется?","⌚ Ремонт часов","🔋 Замена батарейки","🧼 Чистка","Заявки","Бот для мастерской часов","Выбор категории обращения, сбор имени, телефона и комментария. Заявка сразу приходит владельцу.","FSM-анкета","SQLite","Уведомления владельцу","Смотреть кейс ↗","Beauty Booking","Выберите услугу","💇 Стрижка","💅 Маникюр","🗓 Мои записи","Запись","Бот для записи клиентов","Услуги, анкета клиента, сохранение записей и простое администрирование заявок.","Пошаговая запись","База клиентов","Управление заявками","Смотреть кейс ↗","● STALEM ONLINE","Следующий выброс","3–4 часа","API • уведомления • статистика","API + 24/7","100+ игроков","STALEM — игровой сервис","Рабочий Telegram-бот с внешним API, прогнозами, уведомлениями, статистикой и круглосуточным запуском на VPS.","Официальный API","Фоновый мониторинг","Уже используют более 100 игроков","Смотреть кейс ↗","Направление 02","Сайты","Лендинги, интернет-магазины и сайты услуг","kaizerdev","K","Услуги","Примеры","Цены","РАЗРАБОТКА ПОД КЛЮЧ","Боты и сайты для бизнеса","Понятная подача услуг и реальные проекты.","Обсудить проект","K","Собственный проект","Этот сайт","Сайт-визитка разработчика","Адаптивный сайт с двумя направлениями услуг, портфолио, прайсом, этапами работы и быстрым переходом к связи в Telegram.","HTML, CSS и JavaScript","Адаптив под мобильные устройства","Интерактивные карточки и анимации","Структура под услуги и кейсы","Открыть канал-портфолио ↗","exzoe.github.io/belora-store","Демонстрационный проект","Live demo","BELORA — интернет-магазин одежды","Адаптивный магазин с каталогом, фильтрами, карточками товаров, рабочей корзиной и оформлением заказа через Telegram.","Каталог, поиск, фильтры и сортировка","Выбор размера и цвета товара","Корзина с сохранением в localStorage","Готовое сообщение заказа в Telegram","Открыть работающий сайт ↗","exzoe.github.io/novadent-clinic","NOVADENT","Услуги Врачи Запись","СОВРЕМЕННАЯ СТОМАТОЛОГИЯ","Спокойное лечение","Понятный план и удобная онлайн-запись.","Записаться","JavaScript project","Live demo","NOVADENT — сайт стоматологии","Многостраничный сайт клиники с каталогом услуг и врачей, калькулятором стоимости и пошаговой записью через Telegram.","Фильтрация услуг и специалистов","Динамические страницы из JS-данных","Калькулятор предварительной стоимости","Выбор врача, даты и времени записи","Открыть работающий сайт ↗","Больше примеров и обновлений","Скриншоты, демонстрации Telegram-ботов, сайты и новости разработки публикую в отдельном канале.","Канал-портфолио ↗","Стоимость","Понятные стартовые варианты","Точная цена зависит от сценария бота, количества страниц сайта, дизайна и интеграций. Финальная стоимость рассчитывается после обсуждения задачи.","Telegram-боты","Автоматизация и сервисы в Telegram","Средняя сложность","Старт","от 3 500 ₽","Для простого приёма заявок.","Меню с кнопками","Пошаговая анкета","Уведомление владельцу","Помощь с запуском","Обсудить","Оптимальный","Бизнес","от 6 000 ₽","Для полноценного рабочего процесса.","База данных","Админ-функции","Фотографии и файлы","Размещение на VPS","Обсудить","Индивидуальный","После обсуждения","Для нестандартной логики и интеграций.","Внешние API","Сложные сценарии","Фоновые задачи","Поддержка и развитие","Рассчитать","Сайты","Сайты под задачи бизнеса и портфолио","Средняя сложность","Лендинг","от 5 000 ₽","Одностраничный сайт для услуги, товара или личного портфолио.","Адаптивная вёрстка","До 5–7 смысловых блоков","Кнопки и формы связи","Помощь с публикацией","Обсудить","Оптимальный","Сайт для бизнеса","от 8 000 ₽","Несколько страниц, расширенная структура и интерактивные элементы.","Многостраничная структура","Адаптив под телефоны","Формы и базовая логика","Размещение на хостинге","Обсудить","Индивидуальный","После обсуждения","Для нестандартного дизайна, каталогов и дополнительной функциональности.","Уникальная структура","Каталоги и фильтры","Интеграции с сервисами","Поддержка и развитие","Рассчитать","Процесс","Как проходит работа","Одинаково прозрачно для бота и сайта: сначала задача и структура, затем разработка, проверка и запуск.","01","Обсуждение","Разбираемся, что должен решать проект, кто им будет пользоваться и какой результат нужен.","02","Структура","Согласовываем сценарии бота или блоки и страницы сайта до начала основной разработки.","03","Разработка","Собираю рабочую версию, подключаю нужную логику, адаптив, базу данных и интеграции.","04","Запуск","Проверяем проект и размещаем его на VPS или хостинге, чтобы им можно было пользоваться.","Вопросы","Перед началом работы","Коротко о том, что обычно интересует заказчиков сайтов и Telegram-ботов.","Нужна ли полная предоплата?","Нет. Для небольших проектов возможна поэтапная оплата. Сначала согласовываем структуру, объём работы и стоимость.","Что нужно предоставить для начала?","Достаточно описать задачу своими словами. Для сайта пригодятся тексты, фотографии и примеры, которые нравятся, а для бота — желаемый сценарий работы.","Проект будет работать без моего компьютера?","Да. Telegram-бот размещается на VPS, а сайт — на хостинге. Оба проекта работают независимо от домашнего компьютера.","Можно ли потом расширить проект?","Да. В бот можно добавить новые сценарии и интеграции, а на сайт — страницы, блоки, формы и дополнительную функциональность.","Кому принадлежит готовый проект?","После завершения и оплаты готовый сайт или бот передаётся заказчику вместе с файлами и инструкцией по использованию.","Есть идея?","Обсудим задачу без сложных технических терминов","Напишите, чем занимаетесь и что хотите получить: Telegram-бота, сайт или связку из двух решений. Предложу понятную структуру и оценю стоимость.","Написать в Telegram →","KAIZERDEV","Разработка Telegram-ботов и адаптивных сайтов.","Примеры","Цены","Портфолио","Telegram","©"],"en":["KAIZERDEV","Services","Examples","Pricing","Process","Message me on Telegram","☰","Services","Examples","Pricing","Process","Message me on Telegram","Available for new projects","Telegram bots and websites","that solve business problems","I build Telegram bots for automation and modern responsive websites for services, businesses, and personal portfolios. I handle the entire process from idea to launch.","Discuss your project →","View examples","2 specialties","bots and websites","Python + Web","the right stack for the job","End-to-end","from idea to launch","kaizerdev.site","WEB DEVELOPMENT","Business website","A responsive page that clearly presents your services and guides visitors toward an enquiry.","Discuss project","Responsive","Design","Launch","9:41","● ● ▰","Business Assistant","bot","Hello! How can I help?","09:41","📋 Submit a request","🗓 Book an appointment","💼 Services","☎️ Contacts","The owner has received the request","09:42 ✓✓","▣","Responsive website","works on every screen","✓","Bot is online","available 24/7","Python","aiogram","HTML","CSS","JavaScript","SQLite","REST API","Git","Services","Two development specialties","Telegram bots handle routine workflows, while websites present your service or product and guide customers toward the right action.","Telegram bots","📨","Lead capture & booking","Step-by-step forms, service and time selection, contact collection, and instant delivery of completed enquiries to the owner.","Telegram bots","⚙️","Automation","Notifications, background tasks, external APIs, and workflows tailored to a specific business process.","Telegram bots","🗄","Data & administration","Store users and enquiries, add admin tools, analytics, and roles.","Websites","▣","Landing pages & portfolio sites","Clear presentation of a service, specialist, or product with a focus on enquiries and contact.","Websites","📱","Responsive development","A seamless experience across phones, tablets, and desktop screens.","Websites","🔌","Forms & integrations","Contact buttons, enquiry forms, interactive elements, and integrations with the services you need.","Examples","Selected work examples","Examples are grouped by specialty so you can quickly assess bot workflows and website presentation.","Specialty 01","Telegram bots","Automation, lead capture, and external services","Watch Workshop","What do you need?","⌚ Watch repair","🔋 Battery replacement","🧼 Cleaning","Lead capture","Watch repair workshop bot","Users choose a request category, then provide their name, phone number, and details. The owner receives the enquiry instantly.","FSM form","SQLite","Owner notifications","View case study ↗","Beauty Booking","Choose a service","💇 Haircut","💅 Manicure","🗓 My bookings","Booking","Client booking bot","Services, client questionnaire, saved bookings, and simple enquiry management.","Step-by-step booking","Client database","Booking management","View case study ↗","● STALEM ONLINE","Next emission","3–4 hours","API • notifications • analytics","API + 24/7","100+ players","STALEM — gaming service","Production Telegram bot with an external API, forecasts, notifications, analytics, and 24/7 deployment on a VPS.","Official API","Background monitoring","Already used by 100+ players","View case study ↗","Specialty 02","Websites","Landing pages, online stores, and service websites","kaizerdev","K","Services","Examples","Pricing","END-TO-END DEVELOPMENT","Bots and websites for business","Clear service presentation and real-world examples.","Discuss project","K","Own project","This website","Developer portfolio website","Responsive site presenting two service areas, examples, pricing, workflow, and direct Telegram contact.","HTML, CSS, and JavaScript","Mobile responsive","Interactive cards and animations","Built around services and examples","Open portfolio channel ↗","exzoe.github.io/belora-store","Demo project","Live demo","BELORA — fashion e-commerce website","Responsive store with a product catalog, filters, product pages, a working cart, and Telegram checkout.","Catalog, search, filters, and sorting","Size and color selection","Cart persisted in localStorage","Pre-filled order message in Telegram","Open live website ↗","exzoe.github.io/novadent-clinic","NOVADENT","Services Doctors Booking","MODERN DENTISTRY","Stress-free dental care","A clear treatment plan and convenient online booking.","Book now","JavaScript project","Live demo","NOVADENT — dental clinic website","Multi-page clinic website with service and doctor catalogs, a cost calculator, and step-by-step booking through Telegram.","Service and specialist filters","Dynamic pages powered by JS data","Preliminary cost calculator","Doctor, date, and time selection","Open live website ↗","More examples and updates","I publish screenshots, Telegram bot demos, websites, and development updates in a dedicated channel.","Portfolio channel ↗","Pricing","Clear starting packages","Final pricing depends on bot workflows, page count, design, and integrations. I provide an exact quote after discussing the project.","Telegram bots","Automation and services in Telegram","Medium complexity","Starter","From 3,500 RUB","For simple lead collection.","Button menu","Step-by-step form","Owner notifications","Launch assistance","Discuss","Best value","Business","From 6,000 RUB","For a complete business workflow.","Database","Admin tools","Images and files","VPS deployment","Discuss","Custom","Quoted individually","For custom logic and integrations.","External APIs","Advanced workflows","Background tasks","Ongoing support","Get a quote","Websites","Websites for business and portfolio needs","Medium complexity","Landing page","From 5,000 RUB","A one-page website for a service, product, or personal portfolio.","Responsive development","Up to 5–7 content sections","Contact buttons and forms","Publishing assistance","Discuss","Best value","Business website","From 8,000 RUB","Multiple pages, an extended structure, and interactive elements.","Multi-page structure","Mobile responsive","Forms and basic logic","Hosting deployment","Discuss","Custom","Quoted individually","For custom design, catalogs, and additional functionality.","Custom structure","Catalogs and filters","Service integrations","Ongoing support","Get a quote","Process","How the work is done","Transparent for both bots and websites: define the goal and structure, then develop, test, and launch.","01","Discovery","We define what the product should solve, who will use it, and what outcome matters.","02","Structure","We agree on bot workflows or website pages and sections before development begins.","03","Development","I build the working version and add the required logic, responsive layout, database, and integrations.","04","Launch","We test the project and deploy it to a VPS or hosting platform so it is ready to use.","Questions","Before we start","Common questions from website and Telegram bot clients.","Is full upfront payment required?","No. Small projects can be paid in stages. We first agree on the structure, scope, and price.","What do I need to provide?","A plain-language description is enough to begin. For a website, texts, photos, and references you like are helpful; for a bot, describe the desired workflow.","Will the project work without my computer?","Yes. Telegram bots run on a VPS, and websites run on hosting. Both work independently of your home computer.","Can the project be expanded later?","Yes. New workflows and integrations can be added to a bot, while a website can gain pages, sections, forms, and additional features.","Who owns the finished project?","After completion and payment, the website or bot is transferred to the client along with the files and usage instructions.","Have an idea?","Let's discuss it without complicated technical jargon","Tell me what your business does and whether you need a Telegram bot, a website, or both. I will suggest a clear structure and estimate the cost.","Message me on Telegram →","KAIZERDEV","Telegram bot and responsive website development.","Examples","Pricing","Portfolio","Telegram","©"]};
const ATTRIBUTE_TRANSLATIONS = [{"aria-label":{"ru":"Открыть меню","en":"Open menu"}},{"aria-label":{"ru":"Смотреть кейс бота для мастерской часов","en":"View the watch repair workshop bot case study"}},{"aria-label":{"ru":"Смотреть кейс бота для записи клиентов","en":"View the client booking bot case study"}},{"aria-label":{"ru":"Смотреть кейс игрового сервиса STALEM","en":"View the STALEM gaming service case study"}},{"aria-label":{"ru":"Открыть Telegram-канал с проектом сайта-визитки","en":"Open the Telegram channel with the portfolio website example"}},{"aria-label":{"ru":"Открыть интернет-магазин одежды BELORA","en":"Open the BELORA fashion e-commerce website"}},{"alt":{"ru":"Главная страница интернет-магазина BELORA","en":"BELORA online store homepage"}},{"aria-label":{"ru":"Открыть сайт стоматологической клиники NOVADENT","en":"Open the NOVADENT dental clinic website"}},{"alt":{"ru":"Иллюстрация сайта NOVADENT","en":"NOVADENT website illustration"}}];
const META_TRANSLATIONS = {"ru":{"title":"kaizerdev — Telegram-боты и сайты","description":"Разработка Telegram-ботов и адаптивных сайтов для бизнеса: заявки, автоматизация, лендинги, сайты-визитки, базы данных и API."},"en":{"title":"kaizerdev — Telegram Bots & Websites","description":"Telegram bot and responsive website development for businesses: lead capture, automation, landing pages, portfolio sites, databases, and API integrations."}};
const LANGUAGE_STORAGE_KEY = "kaizerdev-language";

function getTranslatableTextNodes() {
  const nodes = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      if (!node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
      const parent = node.parentElement;
      if (!parent) return NodeFilter.FILTER_REJECT;
      if (["SCRIPT", "STYLE", "NOSCRIPT"].includes(parent.tagName)) return NodeFilter.FILTER_REJECT;
      if (parent.closest("[data-i18n-ignore]")) return NodeFilter.FILTER_REJECT;
      return NodeFilter.FILTER_ACCEPT;
    }
  });

  while (walker.nextNode()) nodes.push(walker.currentNode);
  return nodes;
}

function setTextNodeValue(node, value) {
  const source = node.nodeValue;
  const leading = source.match(/^\s*/)?.[0] || "";
  const trailing = source.match(/\s*$/)?.[0] || "";
  node.nodeValue = `${leading}${value}${trailing}`;
}

function applyLanguage(language, persist = true, updateUrl = true) {
  const nextLanguage = language === "en" ? "en" : "ru";
  const textNodes = getTranslatableTextNodes();
  const translations = SITE_TRANSLATIONS[nextLanguage];

  if (textNodes.length !== translations.length) {
    console.warn(`Translation node mismatch: ${textNodes.length} DOM nodes, ${translations.length} translations.`);
  }

  textNodes.slice(0, translations.length).forEach((node, index) => {
    setTextNodeValue(node, translations[index]);
  });

  document.querySelectorAll("[data-i18n-attrs]").forEach((element) => {
    const entry = ATTRIBUTE_TRANSLATIONS[Number(element.dataset.i18nAttrs)];
    if (!entry) return;
    Object.entries(entry).forEach(([attribute, values]) => {
      element.setAttribute(attribute, values[nextLanguage]);
    });
  });

  // NOVADENT is currently available only in Russian, so its miniature
  // preview must always represent the real published version.
  document.querySelectorAll("[data-fixed-ru]").forEach((element) => {
    element.textContent = element.dataset.fixedRu;
  });

  const meta = META_TRANSLATIONS[nextLanguage];
  document.documentElement.lang = nextLanguage;
  document.title = meta.title;
  document.querySelector('meta[name="description"]')?.setAttribute("content", meta.description);
  document.querySelector('meta[property="og:title"]')?.setAttribute("content", meta.title);
  document.querySelector('meta[property="og:description"]')?.setAttribute("content", meta.description);

  document.querySelectorAll("[data-language]").forEach((button) => {
    const isActive = button.dataset.language === nextLanguage;
    button.classList.toggle("active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });

  if (persist) {
    try {
      localStorage.setItem(LANGUAGE_STORAGE_KEY, nextLanguage);
    } catch (error) {
      console.warn("Language preference could not be saved.", error);
    }
  }

  if (updateUrl) {
    const url = new URL(window.location.href);
    url.searchParams.set("lang", nextLanguage);
    window.history.replaceState({}, "", `${url.pathname}${url.search}${url.hash}`);
  }

  document.dispatchEvent(new CustomEvent("site-language-change", { detail: { language: nextLanguage } }));
}

function getSavedLanguage() {
  try {
    return localStorage.getItem(LANGUAGE_STORAGE_KEY);
  } catch (error) {
    return null;
  }
}

function getLanguageFromUrl() {
  const value = new URLSearchParams(window.location.search).get("lang");
  return value === "ru" || value === "en" ? value : null;
}

document.querySelectorAll("[data-language]").forEach((button) => {
  button.addEventListener("click", () => applyLanguage(button.dataset.language));
});

const initialLanguage = getLanguageFromUrl() || getSavedLanguage() || "ru";
applyLanguage(initialLanguage, false, false);
