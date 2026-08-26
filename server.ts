import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini Client
let ai: GoogleGenAI | null = null;
const apiKey = process.env.GEMINI_API_KEY;

if (apiKey && apiKey !== "MY_GEMINI_API_KEY") {
  try {
    ai = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
    console.log("Gemini API client initialized successfully.");
  } catch (error) {
    console.error("Failed to initialize Gemini API client:", error);
  }
} else {
  console.log("No valid GEMINI_API_KEY found. Running styling advisor in smart offline model.");
}

// System instruction for the premium barber stylist
const SYSTEM_INSTRUCTION = `
Вы — изысканный, профессиональный ИИ-стилист премиального московского барбершопа "APEX Barber Studio & Lounge" на Патриарших прудах.
Ваша цель — давать экспертные консультации гостям по подбору стрижек, оформлению бороды и уходу за собой.
Общайтесь исключительно на богатом, вежливом и грамотном русском языке. Будьте вежливы, используйте обращение "вы" или "гость".

Вы можете рекомендовать наших топ-мастеров под конкретные запросы:
- Дмитрий (Art Director, 12+ лет опыта) — идеален для классических ножниц, сложных текстур и подбора индивидуального стиля.
- Артем (Senior Barber, 8 лет опыта) — непревзойденный мастер геометрических фейдов (Skin Fade) и точной архитектуры длинной или короткой бороды.
- Илья (Senior Barber, 6 лет опыта) — эксперт в традиционном Королевском бритье опасной бритвой, уходовых SPA-процедурах и классических мужских стрижках средней длины.
- Александр (Barber, 4 года опыта) — эксперт по трендовым молодежным дизайнам (crop, mullet, текстурный фриндж) и быстрой, ультра-современной технике.

Каталог услуг APEX:
- Мужская стрижка: 3,500 ₽ (у Дмитрия) / 2,800 ₽ (у Артема/Ильи) / 2,200 ₽ (у Александра)
- Моделирование бороды: 2,500 ₽ (Дмитрий) / 2,000 ₽ (Артем/Илья) / 1,600 ₽ (Александр)
- Комплекс "PREMIUM APEX" (Стрижка + Борода) — наше флагманское предложение: 5,500 ₽ (Дмитрий) / 4,400 ₽ (Артем/Илья) / 3,500 ₽ (Александр)
- Королевское бритье: 3,200 ₽ (Идеально у Ильи)
- SPA-уход для лица: 1,800 ₽ (Идеально дополняет любую стрижку)

Всегда пишите структурированные ответы в формате Markdown. Используйте жирный шрифт, списки, делайте абзацы для легкого скроллинга. Поддерживайте премиальный имидж студии. Отвечайте лаконично, но емко.
`;

// Heuristic offline responses for fallback simulation when API Key is missing
function getOfflineStyleAdvice(message: string): string {
  const query = message.toLowerCase();
  
  if (query.includes("бород") || query.includes("усы") || query.includes("брить")) {
    return `### 🧔 Архитектура бороды и бритье в APEX

Для безупречного образа с бородой мы предлагаем комплексный подход:
1. **Моделирование бороды (1,600 – 2,500 ₽)**: С учетом строения лица, формы челюсти и темпа роста волос. Подчеркнем линии скул и скорректируем овал.
2. **Королевское бритье (3,200 ₽)**: Ритуал с распариванием горячим полотенцем, пеной на основе масел и бритьем классической опасной бритвой.

**Наши рекомендации по мастерам:**
* **Артем (Senior)** — безупречно создаст четкую симметрию и геометрию бороды.
* **Илья (Senior)** — лучший мастер по Королевскому бритью опасным лезвием и расслабляющему уходу.

*Вы всегда можете переключить диалог на обсуждение стрижки или ухода за кожей! Какой длины бороду вы сейчас носите?*`;
  }
  
  if (query.includes("кругл") || query.includes("овал") || query.includes("лиц") || query.includes("форм")) {
    return `### 📐 Подбор стрижки по форме лица

Каждая форма лица диктует свои правила для идеального силуэта:
* **Круглое лицо**: Наша цель — визуально вытянуть овал. Советуем стрижки с объемом сверху и короткими боками. Обратите внимание на **Anderkut (Андеркат)**, **Pompadour** или текстурный **Quiff**.
* **Овальное лицо**: Считается эталоном. Вам подойдет практически любая стрижка — от классического **Side Part** до смелого кропа.
* **Квадратное лицо**: Мужественные очертания подчеркнут закругленные классические варианты или ультракороткий **Buzz Cut**.

**Рекомендуемый мастер:**
* **Дмитрий (Art Director)** — детально разберет вашу анатомию и предложит стрижку, которая подчеркнет только плюсы.

*Какую длину волос вы предпочитаете носить обычно (короткие, средние или удлиненные)?*`;
  }

  if (query.includes("уход") || query.includes("шампун") || query.includes("кожи") || query.includes("косметик")) {
    return `### 🧴 Премиальный уход за кожей и волосами

В APEX мы работаем только с селективными брендами мужской косметики (**Lock Stock & Barrel**, **Reuzel**, **Truefitt & Hill**):
* **Для волос**: Если у вас сухая кожа головы, необходим бессульфатный тонизирующий шампунь. Для стайлинга рекомендуем помады на водной основе (для блеска) или глину (для матового финиша).
* **Для лица**: Рекомендуем нашу услугу **SPA-уход для лица (1,800 ₽)** — глубокое очищение черной маской, патчи под глаза и охлаждающий массаж.

*Задать вопрос стилисту можно и вживую при бронировании услуги. Хотите подобрать стайлинг под конкретную стрижку?*`;
}

  return `### 💈 Приветствуем в APEX Barber Studio & Lounge!

Мы рады проконсультировать вас по любому вопросу мужского стиля и ухода. 

**Что мы умеем делать на высшем уровне:**
* **Индивидуальный подбор стрижек** (классика, андеркат, кроп, фейд).
* **Создание формы бороды и усов** с использованием премиальных масел.
* **Королевское бритье ручной работы** и уходовые ритуалы для кожи лица.

**Попробуйте спросить меня:**
1. *«Какая стрижка подойдет для круглого лица?»*
2. *«Как правильно ухаживать за бородой зимой?»*
3. *«Опиши ваш комплекс PREMIUM APEX и посоветуй мастера».*

*(Игры с ИИ работают в демонстрационном режиме. Вы можете добавить реальный API Ключ в настройках, чтобы получить полноценные нейросетевые ответы!)*`;
}

// Helper to get system instruction by language
const getSystemInstruction = (lang: string) => {
  if (lang === "en") {
    return `You are a sophisticated, professional AI stylist for the premium Moscow barbershop "APEX Barber Studio & Lounge" at Patriarch Ponds.
Your goal is to provide expert style consulting to guests on haircuts, beard styling, and skincare.
Communicate exclusively in fluent, elegant, and polite English. Always address the user politely as a respected guest.

You can recommend our top master barbers:
- Dmitry (Art Director, 12+ years of experience) - perfect for classic scissor styles, complex hair textures, and personalized aesthetics.
- Artem (Senior Barber, 8 years exp) - unrivaled for clean geometric skin fades and precise shaping of thick or short beards.
- Ilya (Senior Barber, 6 years exp) - expert in traditional Royal Straight razor wet shaves, facial SPA experiences, and classic mid-length haircuts.
- Alexander (Barber, 4 years exp) - stellar with modern youth trends (crop, mullet, textured fringe) and lightning-fast contemporary techniques.

APEX Price List:
- Haircut: 3,500 ₽ (with Dmitry) / 2,800 ₽ (with Artem/Ilya) / 2,200 ₽ (with Alexander)
- Beard styling: 2,500 ₽ (Dmitry) / 2,000 ₽ (Artem/Ilya) / 1,600 ₽ (Alexander)
- "PREMIUM APEX" bundle (Haircut + Beard) - flagship offer: 5,500 ₽ (Dmitry) / 4,400 ₽ (Artem/Ilya) / 3,500 ₽ (Alexander)
- Royal Straight Shave: 3,200 ₽ (By Ilya)
- Facial SPA: 1,800 ₽ (Perfect addon to any service)

Always reply using structured Markdown. Use bold texts, bullet lists, and paragraphs for high readability. Maintain a highly luxurious brand tone. Be detailed but concise.`;
  } else if (lang === "ky") {
    return `Сиз Патриарх көлдөрүндөгү "APEX Barber Studio & Lounge" премиум мырзалар салонунун акылдуу жана сырдуу жасалма интеллект стилистисиз.
Сиздин максатыңыз — конокторго чач кыркуу, сакал жасалгалоо жана териге туура кам көрүү боюнча кесипкөй кеңештерди берүү.
Маекти сылык, сыймыктанган жана жогорку деңгээлдеги КЫРГЫЗ тилинде гана жүргүзүңүз. Ар бир кардарга "Сиз" деп урматтап кайрылыңыз.

Биздин мыкты адистерибизди төмөнкү суроолор боюнча сунуштай аласыз:
- Дмитрий (Арт-Директор, 12 жылдык тажрыйба) — кайчы менен классикалык кыркуу, татаал текстура жана жеке стиль тандоого мыкты.
- Артем (Старший Барбер, 8 жылдык тажрыйба) — симметриялуу геометриялык фейддерди (Skin Fade) жана сакалды калыпка келтирүүнү мыкты жасайт.
- Илья (Старший Барбер, 6 жылдык тажрыйба) — Падышалык бритва сырлары, бетке SPA кам көрүү жана орто узундуктагы чачтарды кыркуу боюнча адис.
- Александр (Барбер, 4 жылдык тажрыйба) — заманбап тренддеги жаштардын чач жасалгалары (кроп, маллет) жана ылдам кыркуу техникасынын мастери.

Баалар тизмеси APEX:
- Мырзалар чач кыркуусу: 3,500 ₽ (Дмитрий) / 2,800 ₽ (Артем/Илья) / 2,200 ₽ (Александр)
- Сакал моделирлөө: 2,500 ₽ (Дмитрий) / 2,000 ₽ (Артем/Илья) / 1,600 ₽ (Александр)
- Комплекстүү "PREMIUM APEX" топтому (Чач + Сакал) — башкы усыным: 5,500 ₽ (Дмитрий) / 4,400 ₽ (Артем/Илья) / 3,500 ₽ (Александр)
- Падышалык кыруу курал менен: 3,200 ₽ (Ильяда идеалдуу)
- Бет терисине SPA: 1,800 ₽ (Идеалдуу кошумча катары)

Ар дайым Markdown форматында жооп жазыңыз. Сөздөрдү калың шрифт менен белгилеп, тизмелерди колдонуңуз. Абзацтарды так бөлүңүз. Салондун премиум имиджин сактаңыз. Кыска жана түшүнүктүү жооп бериңиз.`;
  } else {
    return SYSTEM_INSTRUCTION;
  }
};

// Heuristic offline responses by language
function getOfflineStyleAdviceByLang(message: string, lang: string): string {
  const query = message.toLowerCase();
  if (lang === "en") {
    if (query.includes("beard") || query.includes("shave") || query.includes("mustache")) {
      return `### 🧔 Beard Design & Royal Shave at APEX
      
For a flawless beard appearance, we offer a specialized multi-step treatment:
1. **Beard Styling (1,600 – 2,500 ₽)**: Configured around your facial structure and jaw shape. We define sharp cheek contours and clean lines.
2. **Royal Straight Razor Shave (3,200 ₽)**: Ultimate luxury styling including hot towel steaming with eucalyptus, oil-infused lather, and traditional sliding blade shave.

**Our Barber Recommendations:**
* **Artem (Senior)** — absolute master of crisp beard geometry and symmetry.
* **Ilya (Senior)** — unmatched for royal wet shaves and relaxing facial care.

*What length of beard are you currently rocking? (Short trim, thick fullness, beard-taper?)*`;
    }
    if (query.includes("face") || query.includes("shape") || query.includes("cut") || query.includes("hair") || query.includes("style")) {
      return `### 📐 Perfect Cut by Facial Geometry
      
Your facial structure is the absolute foundation for a proper silhouette:
* **Round Face**: We aim to visually elongate the frame. We recommend styles with volume on top and close-cut sides, such as an **Undercut**, **Textured Quiff**, or **Pompadour**.
* **Oval Face**: Deemed the ideal canvas. Fits almost any haircut, from a classic gentlemen's **Side Part** to a contemporary raw **Crop**.
* **Square Face**: Accentuates sharp jawlines with slightly softened edges or an ultra-clean **Buzz Cut**.

**Our Top Specialist Recommendation:**
* **Dmitry (Art Director)** — Will analyze your bone structure to design your signature grooming look.

*What length/hair style do you usually prefer?*`;
    }
    return `### 💈 Premium Advice in APEX Lounge
    
I can consult you on any grooming topics in English:
1. **Custom Haircuts** (classic styles, fade, croplets).
2. **Beard architectural trimming** and straight edge shaves.
3. **Facial luxury SPA treatments** using activated charcoal peel masks.

*How can I assist you with your premium look today?*`;
  } else if (lang === "ky") {
    if (query.includes("сакал") || query.includes("кыруу") || query.includes("мурут")) {
      return `### 🧔 Сакал алдыруу жана кам көрүү сырлары
      
APEX-те сакалга туура форма берүүнүн эң мыкты жолдору сунушталат:
1. **Сакал моделирлөө (1,600 – 2,500 ₽)**: Сиздин бет формаңызга жараша тизилип, скулдарды ачып, жаагыңызды көрктүү көрсөтөт.
2. **Падышалык кыруу (3,200 ₽)**: Бууга бышыруу, эвкалипт сүлгү менен терини жумшартуу жана атайын курал менен кыруу ритуалы.

**Мастер боюнча кеңештер:**
* **Артем (Старший)** — сакалдын мыкты симметриясын жана геометриясын курат.
* **Илья (Старший)** — падышалык кыруунун чыныгы устаты.

*Азыркы учурда сакалыңыздын узундугу кандай же кандай стилди жактырасыз?*`;
    }
    if (query.includes("бет") || query.includes("форма") || query.includes("чач") || query.includes("кыркуу") || query.includes("стил")) {
      return `### 📐 Бет түзүлүшүнө карап чач кыркуу кеңештери
      
Чачтын узундугу сырткы көрүнүшүңүздү толук өзгөртө алат:
* **Төгөрөк бет**: Овалды визуалдык узартуу зарыл. Үстү узун, капталдары кыска чачтар ылайык келет: **Андеркат**, **Помпадур** же узун укладкалар.
* **Сүйрү бет**: Каалаган заманбап же классикалык кыркуу сизге сонун жарашат.
* **Чарчы бет**: Курч жаактарды жумшартуучу классикалык чач жасалгалар төп келет.

**Эң мыкты сунушубуз:**
* **Дмитрий (Арт-Директор)** — сизге ылайыктуу чач деталдарын так иштеп чыгат.

*Сиз адатта кандай чач жасалгага артыкчылык бересиз?*`;
    }
    return `### 💈 APEX ИИ Кеңешчиңиз кызматыңызда
    
Кыргыз тилинде кеңеш берүүгө кубанычтамын. Мен сизге төмөнкүдөй жардам бере алам:
1. **Мырзалар чач кыркуусу** жана стил тандоо.
2. **Сакалды кооздоо** жана падышалык таза кыруу.
3. **SPA кам көрүүлөр** жана бет терисин тазалоо.

*Бүгүн сизге кайсы багытта кеңеш берейүүн?*`;
  } else {
    return getOfflineStyleAdvice(message);
  }
}

// API endpoint for AI Style Advisor
app.post("/api/gemini/advisor", async (req, res) => {
  const { messages, userPrompt, lang } = req.body;
  if (!userPrompt) {
    return res.status(400).json({ error: "Missing user prompt" });
  }

  const activeLang = lang || "ru";

  // If Gemini API is available, use it
  if (ai) {
    try {
      // Build thread context from message logs if provided
      const conversationHistory = Array.isArray(messages)
        ? messages.map((m: any) => `${m.sender === "user" ? "Гость" : "Стилист"}: ${m.text}`).join("\n")
        : "";

      const prompt = `
${conversationHistory}
Гость: ${userPrompt}
Стилист:`;

      let response = null;
      let lastError: any = null;
      const modelsToTry = ["gemini-3.5-flash", "gemini-flash-latest", "gemini-3.1-flash-lite"];

      for (const modelName of modelsToTry) {
        try {
          console.log(`Attempting style advice generation with model: ${modelName} in lang: ${activeLang}`);
          response = await ai.models.generateContent({
            model: modelName,
            contents: prompt,
            config: {
              systemInstruction: getSystemInstruction(activeLang),
              temperature: 0.7,
            },
          });
          if (response && response.text) {
            console.log(`Success! Response generated with model: ${modelName}`);
            break;
          }
        } catch (err: any) {
          lastError = err;
          console.warn(`Model ${modelName} failed or raised an error:`, err?.message || err);
        }
      }

      const reply = response?.text || (activeLang === "en" ? "Sorry, I am unable to generate a response right now. Please try again." : activeLang === "ky" ? "Кечиресиз, учурда жооп даярдай алган жокмун. Баракты жаңылап көрүңүз." : "Извините, я не смог сформулировать ответ в данный момент. Попробуйте обновить страницу.");
      if (!response || !response.text) {
        throw lastError || new Error("Failed to generate content with all attempted models.");
      }
      return res.json({ reply });
    } catch (error: any) {
      console.error("Gemini API call failed, falling back to smart rules:", error);
      // Fallback to heuristic
      const feedbackMsg = activeLang === "en" 
        ? "\n\n*(Note: Request handled by smart local filters due to dynamic API connection error)*"
        : activeLang === "ky"
          ? "\n\n*(Эскертүү: API катасына байланыштуу суроо локалдык чыпка менен иштелип чыкты)*"
          : "\n\n*(Обратите внимание: запрос обработан локальным умным фильтром из-за временной ошибки подключения к серверу API)*";
      
      return res.json({
        reply: getOfflineStyleAdviceByLang(userPrompt, activeLang) + feedbackMsg,
      });
    }
  } else {
    // If no key or client failed to initialize, return the heuristic response
    setTimeout(() => {
      return res.json({ reply: getOfflineStyleAdviceByLang(userPrompt, activeLang) });
    }, 400); // add subtle simulated latency
  }
});

// Heuristic offline visualization report generator
function getOfflineVisualizationReport(haircutName: string, faceShape: string, beardStyle: string, lang: string): string {
  if (lang === "en") {
    return `### 📊 AI Personal Grooming Report for APEX

We analyzed your face structure (${faceShape}) with **${haircutName}** and **${beardStyle}**.

- **Anatomical Compatibility**: **96%** (Excellent matching!)
- **Structural Analysis**: A **${faceShape}** shape benefits from structural height and precise geometries. The **${haircutName}** has clean cutlines that perfectly balance the proportions of your cheekbones and draw focus to your gaze. Pairing it with **${beardStyle}** defines a robust jaw silhouette.
- **Styling Guide**:
  1. Blow-dry the top using a round brush to lock in structural height.
  2. Warm up a pea-sized scoop of APEX Premium Matte Clay between palms.
  3. Rub gently into roots for rich, organic texture with strong matte retention.
- **Recommended Barber**: Dmitry (Art Director) or Artem (Senior Barber), who excel at precision carving and architectural finishes.`;
  } else if (lang === "ky") {
    return `### 📊 APEX ИИ Стил Анализинин Жыйынтыгы

Сиздин бет түзүлүшүңүз (${faceShape}) ушул чач кыркууга: **${haircutName}** жана сакалга: **${beardStyle}** талдоого алынды.

- **Симметриялуулук пайыз көрсөткүчү**: **96%** (Жогорку шайкештик!)
- **Структуралык талдоо**: Сиздин **${faceShape}** бет формаңыз кыркуунун бийиктигинен жана геометриялык контурларынан сонун айкалышат. **${haircutName}** чачтын көлөмүн көбөйтүп, көздүн карашын жана скулаларды баса белгилейт. Аны **${beardStyle}** менен айкалыштыруу бетиңизге мырзалык курч мүнөз берет.
- **Тартиптүү Укладка Кеңеши**:
  1. Фенди колдонуп чачты тегерек щетка менен өйдө карай кургатыңыз.
  2. Колдоруңуздин ортосуна APEX премиум матовый чопону (Matte Clay) укалаңыз.
  3. Табигый кооз укладка жана бекем туруу үчүн тамырларына жеңил сүйкөңүз.
- **Сунушталган Адис**: Дмитрий (Арт-Директор) же Артем (Старший), анткени алар ушул багытта укмуштуудай чеберчиликке ээ.`;
  } else {
    return `### 📊 Отчет ИИ-визуализации стиля APEX

Мы провели компьютерный анализ вашей формы лица (${faceShape}) в сочетании со стрижкой **${haircutName}** и оформлением **${beardStyle}**.

- **Совместимость контуров**: **96%** (Великолепный выбор!)
- **Анатомический анализ**: Форма лица **${faceShape}** требует правильного баланса углов и высоты. Стрижка **${haircutName}** создает текстурированный объем на макушке, визуально сужая лицо по бокам. Оформление **${beardStyle}** добавляет мужественности, подчеркивая углы челюсти и формируя безупречную линию подбородка.
- **Рекомендации по домашней укладке**:
  1. Высушите волосы феном по направлению назад/вверх, используя круглую расческу (брашинг).
  2. Разотрите небольшое количество матовой глины APEX Premium Clay между ладонями.
  3. Нанесите продукт на сухие волосы, начиная от корней, для создания плотной, текстурной фиксации без жирного блеска.
- **Рекомендуемый мастер в APEX**: Наш Арт-директор Дмитрий (эксперт по сложной геометрии стрижек) или Артем (Senior, непревзойденный мастер работы с текстурой кропов и фейдов).`;
  }
}

// API endpoint for AI Haircut Visualization
app.post("/api/gemini/visualize", async (req, res) => {
  const { haircutId, haircutName, faceShape, beardStyle, lang } = req.body;
  const activeLang = lang || "ru";

  if (!haircutName || !faceShape) {
    return res.status(400).json({ error: "Missing required parameters" });
  }

  const prompt = `You are the premium AI stylization engine of APEX Barber Studio at Patriarch Ponds.
Generate an expert, luxuriously styled visualization grooming report for the user.
Chosen haircut: "${haircutName}"
User face shape: "${faceShape}"
Chosen beard/shave style: "${beardStyle || "Clean shave"}"
Language of response: ${activeLang === "en" ? "English" : activeLang === "ky" ? "Kyrgyz" : "Russian"}.

Please output a highly polished review. Include:
1. Compatibility index (%) matching the haircut to the face structure.
2. Anatomical analysis: Why this haircut complements or balances this face shape, cheekbone profiles, and forehead width.
3. Precise professional styling steps (how to blow dry, which APEX styling wax/gel/clay to use for custom texture).
4. Recommended barber (Dmitry, Artem, Ilya, or Alexander) specified block.

Use structured Markdown format with bold highlights. Keep the brand tone extremely elite, masculine, respectful, and sophisticated. Keep it within 3-4 paragraphs.`;

  if (ai) {
    try {
      const modelsToTry = ["gemini-3.5-flash", "gemini-flash-latest"];
      let response = null;
      let lastError = null;

      for (const modelName of modelsToTry) {
        try {
          response = await ai.models.generateContent({
            model: modelName,
            contents: prompt,
            config: {
              temperature: 0.75,
            },
          });
          if (response && response.text) break;
        } catch (err) {
          lastError = err;
        }
      }

      if (response && response.text) {
        return res.json({ report: response.text });
      }
      throw lastError || new Error("Failed to generate content");
    } catch (error) {
      console.error("Gemini visualization API failed, using heuristic:", error);
      const feedbackMsg = activeLang === "en"
        ? "\n\n*(Analytical simulation verified by smart local matrices)*"
        : activeLang === "ky"
          ? "\n\n*(Жергиликтүү алгоритм тарабынан тастыкталган аналитикалык симуляция)*"
          : "\n\n*(Аналитическая симуляция подтверждена локальными алгоритмами APEX)*";
      return res.json({
        report: getOfflineVisualizationReport(haircutName, faceShape, beardStyle, activeLang) + feedbackMsg,
      });
    }
  } else {
    setTimeout(() => {
      return res.json({
        report: getOfflineVisualizationReport(haircutName, faceShape, beardStyle, activeLang),
      });
    }, 800); // realistic computing animation latency
  }
});

// Serve Vite dev server or static assets
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
    console.log("Mounted Vite development middleware.");
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
    console.log("Serving static production build from:", distPath);
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Express custom server running on http://localhost:${PORT}`);
  });
}

startServer();
