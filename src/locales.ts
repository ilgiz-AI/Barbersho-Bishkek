export type Language = "ru" | "en" | "ky";

export interface TranslationDict {
  topAddress: string;
  topHours: string;
  topPhone: string;
  onlineBookingBtn: string;
  menuServices: string;
  menuMasters: string;
  menuAdvisor: string;
  heroSub: string;
  heroTitle1: string;
  heroTitle2: string;
  heroDesc: string;
  barFeature: string;
  spaFeature: string;
  aiFeature: string;
  interiorTitle: string;
  wizardTitle: string;
  wizardDesc: string;
  teamTitle: string;
  teamSub: string;
  aiAdvisorTitle: string;
  aiAdvisorDesc: string;
  visitsTitle: string;
  visitsDesc: string;
  footerAbout: string;
  footerRights: string;
  stepLabel: string;
  stepOf: string;
  sumLabel: string;
  categoryHair: string;
  categoryBeard: string;
  categoryComplex: string;
  categorySpa: string;
  minutes: string;
  selectDay: string;
  selectTime: string;
  visitDetails: string;
  serviceLabel: string;
  masterLabel: string;
  timeLabel: string;
  priceLabel: string;
  nameLabel: string;
  phoneLabel: string;
  notesLabel: string;
  notesPlaceholder: string;
  agreeLabel: string;
  btnPrev: string;
  btnNext: string;
  btnConfirm: string;
  noVisitsTitle: string;
  noVisitsDesc: string;
  confirmedLabel: string;
  cancelSuccess: string;
  visitBonus: string;
  bonusPoints: string;
  howToFind: string;
  locationPatriki: string;
  locationDetails: string;
  routeLabel: string;
  activeGoogleMap: string;
  advisorPlaceholder: string;
  advisorThinking: string;
  chatbotGreeting: string;
  chatbotUnread: string;
  errorContact: string;
  expYears: string;
  ratingStar: string;
  optionalLabel: string;
}

export const LOCALES: Record<Language, TranslationDict> = {
  ru: {
    topAddress: "МОСКВА, ПАТРИАРШИЕ ПРУДЫ, М. БРОННАЯ 22",
    topHours: "ЕЖЕДНЕВНО С 10:00 ДО 22:00",
    topPhone: "+7 (495) 120-40-50",
    onlineBookingBtn: "БРОНЬ ОНЛАЙН",
    menuServices: "Меню Услуг",
    menuMasters: "Команда",
    menuAdvisor: "ИИ-Стилист",
    heroSub: "ТОП-1 БАРБЕРШОП НА ПАТРИАРШИХ ПО ВЕРСИИ GQ",
    heroTitle1: "Искусство мужского ",
    heroTitle2: "груминга в Москве",
    heroDesc: "APEX — это приватное пространство для мужчин на Патриарших прудах. Мы объединили авторские техники классических и современных стрижек, королевское бритье опасной бритвой и интеллектуальный ИИ-сервис подбора стиля для безупречного результата.",
    barFeature: "Bespoke Бар",
    spaFeature: "Уход SPA",
    aiFeature: "ИИ Стилист",
    interiorTitle: "Обитель Традиций и Роскоши",
    wizardTitle: "ОНЛАЙН-РЕГИСТРАЦИЯ",
    wizardDesc: "Сформируйте свой визит за пару кликов: выберите процедуру, мастера, дату и желаемое время. Мы мгновенно добавим вашу запись.",
    teamTitle: "Наши Топ-Барберы",
    teamSub: "Команда мастеров",
    aiAdvisorTitle: "ИИ КОНСУЛЬТАНТ",
    aiAdvisorDesc: "Спросите искусственный интеллект о тонкостях стиля. Он детально подскажет, какая стрижка идеальна под ваш тип волос и форму лица, и порекомендует лучшего барбера APEX.",
    visitsTitle: "Ваши Бропли-визиты",
    visitsDesc: "Записи сохраняются локально на этом устройстве для быстрого просмотра и отмены.",
    footerAbout: "Уютная лаунж-зона, селективный парфюм, уход премиум-класса и профессиональная команда топ-стилистов Москвы.",
    footerRights: "APEX LOUNGE CO. © 2026. ВСЕ ПРАВА ЗАЩИЩЕНЫ.",
    stepLabel: "Шаг",
    stepOf: "из",
    sumLabel: "Сумма:",
    categoryHair: "Стрижка волос",
    categoryBeard: "Борода и бритье",
    categoryComplex: "Комплексные сеты",
    categorySpa: "Косметический SPA уход",
    minutes: "мин",
    selectDay: "Выберите день визита:",
    selectTime: "Доступное время для бронирования:",
    visitDetails: "Детали записи:",
    serviceLabel: "Услуга:",
    masterLabel: "Мастер:",
    timeLabel: "Время визита:",
    priceLabel: "Стоимость услуги:",
    nameLabel: "Ваше Имя *",
    phoneLabel: "Телефон для связи *",
    notesLabel: "Пожелания или комментарий",
    notesPlaceholder: "Например: хочу сменить стиль или предпочитаю мягкий шампунь...",
    agreeLabel: "Соглашаюсь с обработкой данных и подтверждением визита по СМС",
    btnPrev: "Назад",
    btnNext: "Продолжить",
    btnConfirm: "Подтвердить запись",
    noVisitsTitle: "У вас нет активных записей",
    noVisitsDesc: "Выберите услугу сверху и забронируйте удобное время визита в APEX Barber Lounge.",
    confirmedLabel: "Подтверждено",
    cancelSuccess: "Вы действительно хотите отменить вашу запись в APEX?",
    visitBonus: "Шоколад и кофе включены в визит",
    bonusPoints: "+300 бонусов",
    howToFind: "Как нас найти",
    locationPatriki: "ЛОКАЦИЯ НА ПАТРИАРШИХ",
    locationDetails: "Мы расположены в самом сердце Москвы на Патриарших прудах. Атмосферное тихое место с удобной городской парковкой и изысканными ресторанами вокруг. Заезжайте пораньше, чтобы насладиться нашим фирменным single-malt виски или свежеобжаренным кофе в лаунж-зоне перед стрижкой.",
    routeLabel: "ПРОЛОЖИТЬ МАРШРУТ",
    activeGoogleMap: "Активная карта Google",
    advisorPlaceholder: "Спросите у стилиста (о стрижке, уходе, мастере)...",
    advisorThinking: "Стилист обдумывает ответ...",
    chatbotGreeting: "Приветствую вас на Патриарших! 💈\n\nЯ ваш личный консьерж-стилист APEX. Помогу выбрать лучшую стрижку, сориентирую по ценам, свободному времени мастеров или подготовлю индивидуальные советы по уходу за бородой и кожей. О чем вы хотели бы узнать?",
    chatbotUnread: "1/5",
    errorContact: "🚨 Не удалось связаться со стилистом. Пожалуйста, проверьте соединение.",
    expYears: "лет",
    ratingStar: "★",
    optionalLabel: "необязательно"
  },
  en: {
    topAddress: "MOSCOW, PATRIARCH PONDS, M. BRONNAYA 22",
    topHours: "DAILY FROM 10:00 AM TO 10:00 PM",
    topPhone: "+7 (495) 120-40-50",
    onlineBookingBtn: "BOOK ONLINE",
    menuServices: "Services Menu",
    menuMasters: "Our Team",
    menuAdvisor: "AI Stylist",
    heroSub: "TOP-1 BARBERSHOP IN PATRIARCHS BY GQ MAGAZINE",
    heroTitle1: "The Art of Men’s ",
    heroTitle2: "Grooming in Moscow",
    heroDesc: "APEX is a private space for men on Patriarch Ponds. We combined signature techniques of classic and modern haircuts, Royal wet shaving with regular blades, and intelligent AI styled style consulting for a flawless result.",
    barFeature: "Bespoke Bar",
    spaFeature: "SPA Care",
    aiFeature: "AI Stylist",
    interiorTitle: "Home of Traditions and Luxury",
    wizardTitle: "ONLINE BOOKING",
    wizardDesc: "Plan your visit in a couple of clicks: choose a procedure, master, date, and preferred time. We will immediately secure your slot.",
    teamTitle: "Our Top Barbers",
    teamSub: "Master Team",
    aiAdvisorTitle: "AI CONSULTANT",
    aiAdvisorDesc: "Ask our Artificial Intelligence about style nuances. It will advise which haircut fits your hair type and face shape, and recommend the best APEX specialist.",
    visitsTitle: "Your Appointments",
    visitsDesc: "Appointments are saved locally on this device for quick status review and cancellation.",
    footerAbout: "Cozy lounge zone, selective perfumes, premium skincare, and a team of top barbers in Moscow.",
    footerRights: "APEX LOUNGE CO. © 2026. ALL RIGHTS RESERVED.",
    stepLabel: "Step",
    stepOf: "of",
    sumLabel: "Total:",
    categoryHair: "Hair Cutting",
    categoryBeard: "Beard & Shaving",
    categoryComplex: "Complex Sets",
    categorySpa: "Cosmetic SPA services",
    minutes: "min",
    selectDay: "Choose day of visit:",
    selectTime: "Available time slots:",
    visitDetails: "Booking details:",
    serviceLabel: "Service:",
    masterLabel: "Master:",
    timeLabel: "Time of visit:",
    priceLabel: "Service cost:",
    nameLabel: "Your Name *",
    phoneLabel: "Phone Number *",
    notesLabel: "Special notes or request",
    notesPlaceholder: "E.g.: want to change style or prefer a mild shampoo...",
    agreeLabel: "I agree to data processing and SMS confirmation",
    btnPrev: "Back",
    btnNext: "Continue",
    btnConfirm: "Confirm Booking",
    noVisitsTitle: "You have no active appointments",
    noVisitsDesc: "Select a service above and book a convenient slot at APEX Barber Lounge.",
    confirmedLabel: "Confirmed",
    cancelSuccess: "Are you sure you want to cancel your appointment at APEX?",
    visitBonus: "Chocolate and hot coffee included in visit",
    bonusPoints: "+300 points",
    howToFind: "How to find us",
    locationPatriki: "LOCATION IN PATRIARCHS",
    locationDetails: "We are situated in the very heart of Moscow at Patriarch Ponds. Cosmic quiet place with comfortable municipal parking and superb luxury restaurants around. Arrive early to enjoy our single-malt whiskey or freshly brewed coffee in the lounge before your visit.",
    routeLabel: "GET DIRECTIONS",
    activeGoogleMap: "Active Google Map",
    advisorPlaceholder: "Ask our stylist (about style, haircut, master)...",
    advisorThinking: "Stylist is thinking...",
    chatbotGreeting: "Welcome to Patriarchs! 💈\n\nI am your private APEX assistant. I can help you select a perfect haircut, quote prices, check free slots, or provide individual tips for your beard. What would you like to discuss?",
    chatbotUnread: "1/5",
    errorContact: "🚨 Failed to reach stylist server. Please verify connections.",
    expYears: "years",
    ratingStar: "★",
    optionalLabel: "optional"
  },
  ky: {
    topAddress: "МОСКВА, ПАТРИАРХ КӨЛДӨРҮ, М. БРОННАЯ 22",
    topHours: "КҮНҮГӨ САТТАР 10:00ДӨН 22:00ГО ЧЕЙИН",
    topPhone: "+7 (495) 120-40-50",
    onlineBookingBtn: "ОНЛАЙН ЖАЗЫЛУУ",
    menuServices: "Кызматтар тизмеси",
    menuMasters: "Адистер",
    menuAdvisor: "Талдоочу Стилист",
    heroSub: "GQ ВЕРСИЯСЫ БОЮНЧА ПАТРИАРХДАГЫ ТОП №1 БАРБЕРШОП",
    heroTitle1: "Мырзалар стилинин ",
    heroTitle2: "жана чач жасалгасынын искусствосу",
    heroDesc: "APEX — Москвадагы Патриарх көлдөрүндөгү мырзалар үчүн купуя кооздук аянтчасы. Биз классикалык жана заманбап чач жасалга багыттарын, падышалык типтеги бритва менен кыруу жана ИИ (AI) стил кеңешчини мыкты деңгээлде бириктирдик.",
    barFeature: "Bespoke Бар",
    spaFeature: "SPA Кам көрүү",
    aiFeature: "ИИ Стилисти",
    interiorTitle: "Салттын жана Көрктүүлүктүн Мекени",
    wizardTitle: "ОНЛАЙН-ЖАЗЫЛУУ",
    wizardDesc: "Визитиңизди бир нече кадамда пландаштырыңыз: кызматты, мастерди, күндү жана ыңгайлуу убакытты тандаңыз. Сиздин орунуңуз дароо сакталат.",
    teamTitle: "Биздин Топ-Адистер",
    teamSub: "Жигиттердин командасы",
    aiAdvisorTitle: "ИИ КЕҢЕШЧИ",
    aiAdvisorDesc: "Жасалма интеллектен өзүңүзгө ылайыктуу стилдерди сураңыз. Чачыңыздын түрү жана бет формасына кайсы жасалга төп келерин айтып берет.",
    visitsTitle: "Сиздин жазылууларыңыз",
    visitsDesc: "Жазылуу маалыматтары тез көрүү жана жокко чыгаруу үчүн ушул аппаратта сакталат.",
    footerAbout: "Ыңгайлуу лаунж зонасы, селективдүү атыр жыттар, сырдуу кам көрүү жана Москванын мыкты стилисттер командасы.",
    footerRights: "APEX LOUNGE CO. © 2026. БАРДЫК УКУКТАР КОРГОЛГОН.",
    stepLabel: "Кадам",
    stepOf: "ичинен",
    sumLabel: "Жалпы баасы:",
    categoryHair: "Чач кыркуу",
    categoryBeard: "Сакал жана кыруу",
    categoryComplex: "Премиум топтомдор",
    categorySpa: "Косметикалык SPA",
    minutes: "мүн",
    selectDay: "Күндү тандаңыз:",
    selectTime: "Жазылуу үчүн жеткиликтүү убакыттар:",
    visitDetails: "Толук маалымат:",
    serviceLabel: "Кызмат:",
    masterLabel: "Адис (Мастер):",
    timeLabel: "Келүү убактысы:",
    priceLabel: "Кызмат баасы:",
    nameLabel: "Сиздин Атыңыз *",
    phoneLabel: "Телефонуңуз *",
    notesLabel: "Каалоо-тилектер же пикирлер",
    notesPlaceholder: "Мисалы: жаңы стилге өткүм келет же жумшак шампунь жагат...",
    agreeLabel: "Маалыматты иштетүүгө жана СМС тастыктоого макулмун",
    btnPrev: "Артка",
    btnNext: "Андан ары",
    btnConfirm: "Жазылууну ырастоо",
    noVisitsTitle: "Учурда активдүү жазылууларыңыз жок",
    noVisitsDesc: "Кызмат түрүн тандап, APEX Barber Lounge-га визитиңизди брондоңуз.",
    confirmedLabel: "Тастыкталды",
    cancelSuccess: "APEX-теги жазылууну жокко чыгарууну каалайсызбы?",
    visitBonus: "Шоколад жана ысык кофе камтылган",
    bonusPoints: "+300 упайлар",
    howToFind: "Бизди кантип табууга болот",
    locationPatriki: "ПАТРИАРХДАГЫ ИМАРАТ",
    locationDetails: "Биз Патриарх көлдөрүнүн эң кооз борборунда жайгашканбыз. Тынч жайлуу конуш, шаардык унаа токтотуучу жайлары жана мыкты люкс ресторандар курчап турат. Лаунждаsingle-malt виски же жаңы даярдалган кофеден даам татуу үчүн эртерээк келиңиз.",
    routeLabel: "МАРШРУТТУ КӨРСӨТҮҮ",
    activeGoogleMap: "Google Картасы",
    advisorPlaceholder: "Стилистке суроо бериңиз (чач жасалга, адис жөнүндө)...",
    advisorThinking: "Стилист ойлонуп жатат...",
    chatbotGreeting: "Патриарх көлдөрүнө кош келиңиз! 💈\n\nМен сиздин APEX кеңешчиңиз болом. Сизге эң ылайыктуу чач жасалганы тандоого, бааларды көрсөтүүгө жана сакалга туура кам көрүү боюнча кеңеш берүүгө даярмын. Эмнени талкуулагыңыз келет?",
    chatbotUnread: "1/5",
    errorContact: "🚨 Стилист сервери менен байланыш үзүлдү. Байланышты текшериңиз.",
    expYears: "жыл",
    ratingStar: "★",
    optionalLabel: "милдеттүү эмес"
  }
};
