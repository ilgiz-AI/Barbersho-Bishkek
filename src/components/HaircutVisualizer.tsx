import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Sparkles,
  Upload,
  Camera,
  RefreshCw,
  Sliders,
  ChevronRight,
  User,
  Scissors,
  Check,
  Activity,
  Bot,
  AlertCircle,
  Video,
  Play,
  Pause,
  Volume2,
  VolumeX
} from "lucide-react";
import ReactMarkdown from "react-markdown";
import { Language } from "../locales";

interface HaircutVisualizerProps {
  lang?: Language;
}

interface HairstyleOption {
  id: string;
  name: string;
  nameEn: string;
  nameKy: string;
  desc: string;
  descEn: string;
  descKy: string;
  image: string;
  video: string;
}

interface ModelOption {
  id: string;
  name: string;
  nameEn: string;
  nameKy: string;
  faceShape: string;
  faceShapeEn: string;
  faceShapeKy: string;
  image: string;
}

const HAIRSTYLES: HairstyleOption[] = [
  {
    id: "skin_fade",
    name: "Дымчатый Скин Фейд",
    nameEn: "Prism Smokey Skin Fade",
    nameKy: "Скин Фейд (Кыска капталдар)",
    desc: "Ультракороткие бока с плавным дымчатым переходом в текстурный верх.",
    descEn: "Ultra-short clean-shaved sides with seamless transitions to textured length.",
    descKy: "Майдаланган капталдар жана үстүндөгү заманбап текстуранын айкалышы.",
    image: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&q=80&w=500",
    video: "https://player.vimeo.com/external/435674703.sd.mp4?s=7f7db19163e77f0dd5f381014be0e65313495d48&profile_id=165&oauth2_token_id=57447761"
  },
  {
    id: "pompadour",
    name: "Императорский Помпадур",
    nameEn: "Royal High Pompadour",
    nameKy: "Падышалык Помпадур",
    desc: "Классический объемный зачес назад под укладочный бриолин.",
    descEn: "Classic high-volume sweepback sculpted with wax for a dignified look.",
    descKy: "Бийик, көлөмдүү жана артка карай кылдаттык менен жасалган классикалык стил.",
    image: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&q=80&w=500",
    video: "https://player.vimeo.com/external/403838401.sd.mp4?s=d0092f3cbfa5020dfc346ac7f1b7b75294cf025d&profile_id=165&oauth2_token_id=57447761"
  },
  {
    id: "side_part",
    name: "Аристократический Пробор",
    nameEn: "Executive Sleek Side Part",
    nameKy: "Классикалык Каптал Салуу",
    desc: "Британская классика с четким боковым разделением и глянцевым финишем.",
    descEn: "Timeless gentleman division with a razor-sharp part line and sleek shine.",
    descKy: "Англиялык аристократиялык классика, сырдуу каптал сызык жана жылтыроо.",
    image: "https://images.unsplash.com/photo-1605497746444-ac9dbd39d4bb?auto=format&fit=crop&q=80&w=500",
    video: "https://player.vimeo.com/external/481845170.sd.mp4?s=b6a836da16b47c645e3cbd4199eb6db195db5047&profile_id=165&oauth2_token_id=57447761"
  },
  {
    id: "buzz_cut",
    name: "Минималистичный Милитари",
    nameEn: "Athletic Minimal Buzz Cut",
    nameKy: "Минималисттик Милитари",
    desc: "Максимальная практичность, открывающая симметрию лица.",
    descEn: "Ultra-short uniform crop showcasing peak symmetry and masculine jawline.",
    descKy: "Максималдуу ыңгайлуулук жана бет түзүлүшүн ачып берүүчү кыска кыркуу.",
    image: "https://images.unsplash.com/photo-1517832606589-7a598b647192?auto=format&fit=crop&q=80&w=500",
    video: "https://player.vimeo.com/external/371433846.sd.mp4?s=236da2f3c02af273d19790202900b9c2d72c15d8&profile_id=165&oauth2_token_id=57447761"
  },
  {
    id: "french_crop",
    name: "Французский Текстурный Кроп",
    nameEn: "Modern French Textured Crop",
    nameKy: "Француз Текстуралык Кроп",
    desc: "Твит-челка и текстурный рваный верх — выбор мегаполисов.",
    descEn: "Short custom forward fringe with dense regional texture, modern urban vibe.",
    descKy: "Сыдырылган кыска чач жана заманбап шаардык стилдеги текстура.",
    image: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&q=80&w=500",
    video: "https://player.vimeo.com/external/435674681.sd.mp4?s=d12521db977fa98e826aa7eb5caeb57f59d4c794&profile_id=165&oauth2_token_id=57447761"
  }
];

const MODELS: ModelOption[] = [
  {
    id: "model_1",
    name: "Дмитрий (Овал)",
    nameEn: "Dmitry (Oval face)",
    nameKy: "Дмитрий (Овал бет)",
    faceShape: "Овальная",
    faceShapeEn: "Oval",
    faceShapeKy: "Сүйрү / Овал",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: "model_2",
    name: "Арслан (Квадрат)",
    nameEn: "Arslan (Square face)",
    nameKy: "Арслан (Чарчы бет)",
    faceShape: "Квадратная",
    faceShapeEn: "Square",
    faceShapeKy: "Чарчы / Квадрат",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: "model_3",
    name: "Тимур (Круг)",
    nameEn: "Timur (Round face)",
    nameKy: "Тимур (Төгөрөк бет)",
    faceShape: "Круглая",
    faceShapeEn: "Round",
    faceShapeKy: "Төгөрөк",
    image: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=400"
  }
];

const LANDMARKS_BY_MODEL = {
  model_1: [
    { x: 50, y: 15, label: "CRAN_TOP" },
    { x: 33, y: 19 }, { x: 67, y: 19 },
    { x: 26, y: 34 }, { x: 74, y: 34 },
    { x: 37, y: 47 }, { x: 63, y: 47 },
    { x: 50, y: 54 },
    { x: 36, y: 72 }, { x: 64, y: 72 },
    { x: 50, y: 88, label: "CHIN_FIT" }
  ],
  model_2: [
    { x: 50, y: 16, label: "CRAN_TOP" },
    { x: 31, y: 21 }, { x: 69, y: 21 },
    { x: 25, y: 34 }, { x: 75, y: 34 },
    { x: 35, y: 48 }, { x: 65, y: 48 },
    { x: 50, y: 55 },
    { x: 30, y: 76 }, { x: 70, y: 76 },
    { x: 50, y: 90, label: "CHIN_SQU" }
  ],
  model_3: [
    { x: 50, y: 17, label: "CRAN_TOP" },
    { x: 32, y: 23 }, { x: 68, y: 23 },
    { x: 27, y: 37 }, { x: 73, y: 37 },
    { x: 36, y: 50 }, { x: 64, y: 50 },
    { x: 50, y: 57 },
    { x: 33, y: 73 }, { x: 67, y: 73 },
    { x: 50, y: 87, label: "CHIN_RND" }
  ],
  generic: [
    { x: 50, y: 15, label: "CRAN_TOP" },
    { x: 32, y: 20 }, { x: 68, y: 20 },
    { x: 26, y: 34 }, { x: 74, y: 34 },
    { x: 36, y: 48 }, { x: 64, y: 48 },
    { x: 50, y: 55 },
    { x: 33, y: 73 }, { x: 67, y: 73 },
    { x: 50, y: 88, label: "CHIN_FIT" }
  ]
};

const BEARDS = {
  ru: [
    { id: "clean", name: "Гладко выбрит" },
    { id: "stubble", name: "Легкая 3-дневная щетина" },
    { id: "full", name: "Густая оформленная борода" }
  ],
  en: [
    { id: "clean", name: "Clean Shaved" },
    { id: "stubble", name: "Light 3-day Stubble" },
    { id: "full", name: "Thick Tailored Beard" }
  ],
  ky: [
    { id: "clean", name: "Таза кырылган" },
    { id: "stubble", name: "Жеңил 3 күндүк сакал" },
    { id: "full", name: "Калың кооздолгон сакал" }
  ]
};

const VISUALS = {
  ru: {
    title: "ИИ ПРИМЕРКА И СИМУЛЯЦИЯ СТРИЖЕК",
    sub: "РЕВОЛЮЦИОННЫЙ СТИЛИСТ APEX",
    desc: "Загрузите свое селфи или воспользуйтесь картами моделей, выберите стрижку из нашего каталога и запустите интеллектуальную примерку стиля.",
    uploadTab: "Загрузить фото",
    cameraTab: "Сделать снимок",
    modelsTab: "Готовые модели",
    selectHaircut: "1. Выберите стрижку для примерки:",
    selectBeard: "2. Стиль оформления щетины/бороды:",
    visualizeBtn: "ЗАПУСТИТЬ ИИ ВИДЕО-ВИЗУАЛИЗАЦИЮ 🎬",
    visualizing: "КОМПЬЮТЕРНЫЙ АНАЛИЗ...",
    dropPrompt: "Перетащите ваше селфи сюда или кликните для выбора",
    supportFiles: "Поддерживаются форматы JPG, PNG. Рекомендуется анфас при хорошем освещении.",
    camError: "Доступ к камере заблокирован или не поддерживается на вашем устройстве.",
    scanLogs: [
      "Запуск ИИ-модуля разметки ключевых точек лица...",
      "Позиционирование формы черепа в глобальном пространстве...",
      "Обнаружение областей роста волос и плотности луковиц...",
      "Построение 3D-маски с интеграцией региональных углов кыркунья...",
      "Рекомбинация макета стрижки с текстурными тенями..."
    ],
    scanSuccess: "Визуализация успешно завершена!",
    reportTitle: "ИНДИВИДУАЛЬНЫЙ СТИЛИСТИЧЕСКИЙ ОТЧЕТ ИИ",
    reportEmpty: "Загрузите фото, выберите параметры стрижки сверху и нажмите кнопку примерки для построения ИИ отчета.",
    tryCameraBtn: "Запустить веб-камеру",
    takePhotoBtn: "Сделать стоп-кадр",
    cancelPhotoBtn: "Переснять",
    reVisualBtn: "Переформировать стиль",
    compatibilityLabel: "Совместимость с типом лица",
    beforeLabel: "ДО",
    afterLabel: "ПОСЛЕ",
    toggleMesh: "Биометрическая сетка",
    sliderTitle: "Слайдер сравнения",
    videoTab: "3D Видео-Визуализация",
    photoTab: "2D Слайдер ДО / ПОСЛЕ",
    videoTitle: "НЕЙРОСЕТЕВАЯ 3D СИМУЛЯЦИЯ СТРИЖКИ",
    playbackSpeed: "Скорость вращения",
    matchScore: "ИИ Совместимость",
    liveMetrics: "Биометрическая телеметрия",
    originalAvatar: "Ваше лицо (ДО)",
    dynamicOverlay: "Сетка напыления волос"
  },
  en: {
    title: "AI HAIRCUT VIRTUAL TRY-ON",
    sub: "REVOLUTIONARY APEX STYLIST",
    desc: "Upload your selfie or choose a face template, select any hairstyle from our bespoke catalog, and launch the real-time neural simulation.",
    uploadTab: "Upload photo",
    cameraTab: "Webcam snap",
    modelsTab: "Model templates",
    selectHaircut: "1. Select haircut to simulate:",
    selectBeard: "2. Select beard companion style:",
    visualizeBtn: "GENERATE AI VIDEO TRY-ON 🎬",
    visualizing: "NEURAL PROCESSING...",
    dropPrompt: "Drag & drop your selfie here or click to browse",
    supportFiles: "Supports JPG, PNG. Front-facing selfie with proper lighting is recommended.",
    camError: "Camera access was denied or is not supported by your browser environment.",
    scanLogs: [
      "Initializing volumetric face landmark positioning...",
      "Generating cranial rotation vectors and depth matrices...",
      "Analyzing hair density and scalp pigmentation bounds...",
      "Creating customized shading occlusions with specific crop meshes...",
      "Synthesizing high-fidelity hair elements with realistic depth..."
    ],
    scanSuccess: "Visual match compiled successfully!",
    reportTitle: "AI STYLIST INDIVIDUAL REPORT",
    reportEmpty: "Provide an image, select haircut choices above, and run the visualization to compile your custom AI stylization details.",
    tryCameraBtn: "Activate webcam",
    takePhotoBtn: "Capture Portrait",
    cancelPhotoBtn: "Retake picture",
    reVisualBtn: "Re-generate visualization",
    compatibilityLabel: "Facial Structure Match",
    beforeLabel: "BEFORE",
    afterLabel: "AFTER",
    toggleMesh: "Biometric Landmarks",
    sliderTitle: "Style Comparison Slider",
    videoTab: "3D Video Try-On",
    photoTab: "2D Slider BEFORE / AFTER",
    videoTitle: "NEURAL 3D HAIRCUT SIMULATION",
    playbackSpeed: "Rotation Speed",
    matchScore: "AI Compatibility Match",
    liveMetrics: "Biometric Telemetry",
    originalAvatar: "Your Profile (BEFORE)",
    dynamicOverlay: "Hair Sprayed Mesh"
  },
  ky: {
    title: "ЧАЧ КЫРКУУНУ ИИ ВИЗУАЛИЗАЦИЯЛОО",
    sub: "APEX РЕВОЛЮЦИЯЛЫК ИИ СТИЛИСТИ",
    desc: "Өзүңүздүн селфиңизди жүктөңүз же даяр моделди тандаңыз, каталогдон чач стилин көрсөтүңүз жана жасалма интеллект симуляциясын баштаңыз.",
    uploadTab: "Сүрөт жүктөө",
    cameraTab: "Камерадан тартуу",
    modelsTab: "Даяр моделдер",
    selectHaircut: "1. Кийип көрүү үчүн чач жасалгасын тандаңыз:",
    selectBeard: "2. Сакал/муруттун ылайыктуу стили:",
    visualizeBtn: "ИИ ВИДЕО-ВИЗУАЛИЗАЦИЯНЫ БАШТОО 🎬",
    visualizing: "ИНТЕЛЛЕКТУАЛДУУ ТАЛДОО...",
    dropPrompt: "Селфи сүрөтүңүздү бул жерге сүйрөңүз же тандаңыз",
    supportFiles: "JPG, PNG форматтары гана. Беттин түз каралган жана жарык сүрөтү сунушталат.",
    camError: "Камерага уруксат берилген жок же сиздин браузериңиз муну колдобойт.",
    scanLogs: [
      "Биометрикалык бет бет белгилерин талдоо башталды...",
      "Баш сөөктүн түзүлүшүн 3D мейкиндикте аныктоо...",
      "Чач тилкесинин тыгыздыгын жана өсүү багытын изилдөө...",
      "Тандалган кыркуу макетин бет геометриясы менен бириктирүү...",
      "Көлөкөлөрдү жана реалдуу чач жипчелерин синтездөө..."
    ],
    scanSuccess: "Визуалдык шайкештик ийгиликтүү түзүлдү!",
    reportTitle: "ЖЕКЕ ИИ СТИЛИСТ КЕҢЕШИ",
    reportEmpty: "Ыңгайлаштырылган ИИ анализин алуу үчүн сүрөт тандап, жогорудагы баскычты басыңыз.",
    tryCameraBtn: "Камераны иштетүү",
    takePhotoBtn: "Сүрөткө тартуу",
    cancelPhotoBtn: "Кайра тартуу",
    reVisualBtn: "Кайра талдоо",
    compatibilityLabel: "Бет формасына шайкештиги",
    beforeLabel: "АЛДЫН",
    afterLabel: "КИЙИН",
    toggleMesh: "Биометрикалык торчо",
    sliderTitle: "Салыштыруу тилкеси",
    videoTab: "3D Видео-Визуализация",
    photoTab: "2D салыштыруу тилкеси",
    videoTitle: "НЕЙРОТОРДУК 3D ЧАЧ СИМУЛЯЦИЯСЫ",
    playbackSpeed: "Айлануу ылдамдыгы",
    matchScore: "ИИ Шайкештиги",
    liveMetrics: "Биометрикалык телеметрия",
    originalAvatar: "Сиздин бет (АЛДЫН)",
    dynamicOverlay: "Торчо багыттагычтар"
  }
};

export function HaircutVisualizer({ lang = "ru" }: HaircutVisualizerProps) {
  const v = VISUALS[lang];
  const activeBeards = BEARDS[lang];

  // Active inputs
  const [activeTab, setActiveTab] = useState<"upload" | "camera" | "models">("models");
  const [selectedModel, setSelectedModel] = useState<ModelOption>(MODELS[0]);
  const [selectedHaircut, setSelectedHaircut] = useState<HairstyleOption>(HAIRSTYLES[0]);
  const [selectedBeard, setSelectedBeard] = useState<string>("stubble");

  // User uploaded image state
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);

  // Camera states
  const [cameraActive, setCameraActive] = useState<boolean>(false);
  const [camError, setCamError] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);

  // Visualization animation states
  const [isVisualizing, setIsVisualizing] = useState<boolean>(false);
  const [scanStep, setScanStep] = useState<number>(0);
  const [scanLogs, setScanLogs] = useState<string[]>([]);
  const [hasReport, setHasReport] = useState<boolean>(false);
  const [reportText, setReportText] = useState<string>("");

  // Interactive style comparison & biometric mesh states
  const [sliderPos, setSliderPos] = useState<number>(50);
  const [showMesh, setShowMesh] = useState<boolean>(true);

  // 3D Video Visualization states
  const [visualMode, setVisualMode] = useState<"photo" | "video">("video");
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1);
  const [videoPlaying, setVideoPlaying] = useState<boolean>(true);
  const [showVideoOverlay, setShowVideoOverlay] = useState<boolean>(true);
  const [ambientAudio, setAmbientAudio] = useState<boolean>(false);

  // Reference for simulated ambient styling sounds
  const audioContextRef = useRef<AudioContext | null>(null);
  const oscillatorRef = useRef<OscillatorNode | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);

  // Toggle dynamic audio synthesizer (humming neural scanner simulation / shaver sound)
  const toggleAmbientAudio = () => {
    if (!ambientAudio) {
      try {
        const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
        if (!AudioCtx) return;
        const ctx = new AudioCtx();
        audioContextRef.current = ctx;

        // Create low hum base oscillator
        const osc = ctx.createOscillator();
        osc.type = "sine";
        // smooth barber motor / high-tech hum
        osc.frequency.setValueAtTime(110, ctx.currentTime);

        const gainNode = ctx.createGain();
        gainNode.gain.setValueAtTime(0.04, ctx.currentTime);

        osc.connect(gainNode);
        gainNode.connect(ctx.destination);
        osc.start();

        oscillatorRef.current = osc;
        gainNodeRef.current = gainNode;
        setAmbientAudio(true);
      } catch (e) {
        console.warn("Audio Context init blocked or failed: ", e);
      }
    } else {
      stopAmbientAudio();
    }
  };

  const stopAmbientAudio = () => {
    if (oscillatorRef.current) {
      try {
        oscillatorRef.current.stop();
        oscillatorRef.current.disconnect();
      } catch (e) {}
      oscillatorRef.current = null;
    }
    if (audioContextRef.current) {
      try {
        audioContextRef.current.close();
      } catch (e) {}
      audioContextRef.current = null;
    }
    setAmbientAudio(false);
  };

  // Safe cleaner on unmount
  React.useEffect(() => {
    return () => {
      stopAmbientAudio();
    };
  }, []);

  const reportVideoRef = useRef<HTMLVideoElement | null>(null);
  const [hudMetrics, setHudMetrics] = useState({ yaw: 0, pitch: 0, depth: 92 });

  React.useEffect(() => {
    if (!hasReport || visualMode !== "video") return;
    const t = setInterval(() => {
      setHudMetrics({
        yaw: Math.floor(Math.sin(Date.now() / 1500) * 45),
        pitch: Math.floor(Math.cos(Date.now() / 2000) * 15),
        depth: Math.floor(92 + Math.random() * 6)
      });
    }, 150);
    return () => clearInterval(t);
  }, [hasReport, visualMode]);

  React.useEffect(() => {
    if (reportVideoRef.current) {
      if (videoPlaying) {
        reportVideoRef.current.play().catch(() => {});
      } else {
        reportVideoRef.current.pause();
      }
    }
  }, [videoPlaying, visualMode, hasReport]);

  React.useEffect(() => {
    if (reportVideoRef.current) {
      reportVideoRef.current.playbackRate = playbackSpeed;
    }
  }, [playbackSpeed, visualMode, hasReport]);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Handle image upload input
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === "string") {
          setUploadedImage(reader.result);
          setHasReport(false);
          setReportText("");
        }
      };
      reader.readAsDataURL(file);
    }
  };

  // Drag and Drop
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === "string") {
          setUploadedImage(reader.result);
          setHasReport(false);
          setReportText("");
        }
      };
      reader.readAsDataURL(file);
    }
  };

  // Web camera controls
  const startCamera = async () => {
    setCamError(null);
    setCameraActive(true);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { width: 400, height: 400, facingMode: "user" }
      });
      mediaStreamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play();
      }
    } catch (err) {
      console.error("Camera permissions failed:", err);
      setCamError(v.camError);
      setCameraActive(false);
    }
  };

  const stopCamera = () => {
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach((track) => track.stop());
      mediaStreamRef.current = null;
    }
    setCameraActive(false);
  };

  const capturePhoto = () => {
    if (videoRef.current) {
      const video = videoRef.current;
      const canvas = document.createElement("canvas");
      canvas.width = video.videoWidth || 400;
      canvas.height = video.videoHeight || 400;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.scale(-1, 1); // mirror-effect matching look
        ctx.drawImage(video, -canvas.width, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL("image/png");
        setUploadedImage(dataUrl);
        stopCamera();
        setHasReport(false);
        setReportText("");
      }
    }
  };

  // Run AI styling algorithm
  const handleTriggerVisualization = async () => {
    setIsVisualizing(true);
    setHasReport(false);
    setScanStep(0);
    setScanLogs([]);

    // Stagger simulation logs for outstanding high-fidelity feel
    const stepInterval = setInterval(() => {
      setScanStep((prev) => {
        const next = prev + 1;
        if (next <= v.scanLogs.length) {
          setScanLogs((logs) => [...logs, v.scanLogs[next - 1]]);
        }
        return next;
      });
    }, 550);

    // Call server Gemini analysis route
    try {
      const response = await fetch("/api/gemini/visualize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          haircutId: selectedHaircut.id,
          haircutName: lang === "en" ? selectedHaircut.nameEn : lang === "ky" ? selectedHaircut.nameKy : selectedHaircut.name,
          faceShape: activeTab === "models"
            ? (lang === "en" ? selectedModel.faceShapeEn : lang === "ky" ? selectedModel.faceShapeKy : selectedModel.faceShape)
            : (lang === "en" ? "Oval/Mixed Structure" : lang === "ky" ? "Сүйрү (селфи)" : "Универсальная овальная"),
          beardStyle: activeBeards.find((b) => b.id === selectedBeard)?.name || "Clean",
          lang: lang
        })
      });

      const data = await response.json();
      clearInterval(stepInterval);

      // Finish logs and reveal report
      setTimeout(() => {
        setScanLogs((logs) => [...logs, v.scanSuccess]);
        setReportText(data.report);
        setIsVisualizing(false);
        setHasReport(true);
      }, 1000);

    } catch (error) {
      console.error("AI Visualization compile failed:", error);
      clearInterval(stepInterval);
      setIsVisualizing(false);
    }
  };

  // Get current active base photo face representation
  const getActiveBaseImage = () => {
    if (activeTab === "models") {
      return selectedModel.image;
    }
    return uploadedImage || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400";
  };

  const currentHaircutName = lang === "en" ? selectedHaircut.nameEn : lang === "ky" ? selectedHaircut.nameKy : selectedHaircut.name;

  return (
    <div id="haircut-visualizer" className="bg-charcoal-900 border border-charcoal-800 rounded-3xl overflow-hidden shadow-2xl p-6 md:p-8 space-y-8 scroll-mt-24">
      
      {/* Visualizer header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-charcoal-800 pb-5 gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 bg-gold-950/40 border border-gold-800/30 text-gold-400 text-[10px] md:text-xs px-3 py-1 rounded-full font-mono font-semibold tracking-wider">
            <Bot className="w-3.5 h-3.5 text-gold-500 animate-pulse" />
            {v.sub}
          </div>
          <h2 className="font-display font-medium text-xl md:text-2xl tracking-wider text-white uppercase flex items-center gap-2">
            {v.title}
            <Sparkles className="w-5 h-5 text-gold-400 animate-pulse" />
          </h2>
          <p className="text-xs text-charcoal-400 max-w-xl leading-relaxed">
            {v.desc}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Side: Photo Source Selection & Workspace */}
        <div className="lg:col-span-5 space-y-4">
          
          <div className="flex items-center justify-between bg-charcoal-950/80 p-1 border border-charcoal-800 rounded-xl">
            <button
              onClick={() => {
                setActiveTab("models");
                stopCamera();
              }}
              className={`flex-1 text-center py-2 text-[11px] font-mono font-bold tracking-wider rounded-lg transition-all cursor-pointer ${
                activeTab === "models" ? "bg-gold-500 text-charcoal-950 shadow" : "text-charcoal-400 hover:text-white"
              }`}
            >
              {v.modelsTab}
            </button>
            <button
              onClick={() => {
                setActiveTab("upload");
                stopCamera();
              }}
              className={`flex-1 text-center py-2 text-[11px] font-mono font-bold tracking-wider rounded-lg transition-all cursor-pointer ${
                activeTab === "upload" ? "bg-gold-500 text-charcoal-950 shadow" : "text-charcoal-400 hover:text-white"
              }`}
            >
              {v.uploadTab}
            </button>
            <button
              onClick={() => {
                setActiveTab("camera");
                setUploadedImage(null);
                startCamera();
              }}
              className={`flex-1 text-center py-2 text-[11px] font-mono font-bold tracking-wider rounded-lg transition-all cursor-pointer ${
                activeTab === "camera" ? "bg-gold-500 text-charcoal-950 shadow" : "text-charcoal-400 hover:text-white"
              }`}
            >
              {v.cameraTab}
            </button>
          </div>

          {/* Photo Canvas Container */}
          <div
            onDragOver={handleDragOver}
            onDrop={handleDrop}
            className="relative border border-charcoal-800 aspect-square rounded-2xl overflow-hidden bg-charcoal-950 flex flex-col items-center justify-center group"
          >
            {/* 0. IF REPORT IS ACTIVE - Show Comparative Slider/Video Screen */}
            {hasReport ? (
              <div className="relative w-full h-full flex flex-col justify-between">
                
                {/* Mode Switch Tabs inside canvas */}
                <div className="absolute top-2.5 left-1/2 -translate-x-1/2 bg-charcoal-950/90 backdrop-blur-md border border-charcoal-800 p-1 rounded-xl flex gap-1 z-30 shadow-2xl">
                  <button
                    onClick={() => setVisualMode("video")}
                    className={`px-3 py-1.5 text-[10px] font-mono tracking-wider font-bold rounded-lg transition-all cursor-pointer flex items-center gap-1.5 ${
                      visualMode === "video"
                        ? "bg-gold-500 text-charcoal-950 font-extrabold"
                        : "text-charcoal-400 hover:text-white"
                    }`}
                  >
                    <Video className="w-3.5 h-3.5" />
                    {v.videoTab}
                  </button>
                  <button
                    onClick={() => setVisualMode("photo")}
                    className={`px-3 py-1.5 text-[10px] font-mono tracking-wider font-bold rounded-lg transition-all cursor-pointer flex items-center gap-1.5 ${
                      visualMode === "photo"
                        ? "bg-gold-500 text-charcoal-950 font-extrabold"
                        : "text-charcoal-400 hover:text-white"
                    }`}
                  >
                    <Camera className="w-3.5 h-3.5" />
                    {v.photoTab}
                  </button>
                </div>

                {visualMode === "video" ? (
                  /* Video Visualization Mode */
                  <div className="relative flex-1 w-full bg-black overflow-hidden select-none">
                    <video
                      ref={reportVideoRef}
                      src={selectedHaircut.video}
                      loop
                      muted
                      playsInline
                      autoPlay
                      className="absolute inset-0 w-full h-full object-cover"
                    />

                    {/* Left corner status badge */}
                    <div className="absolute top-16 left-3 bg-charcoal-950/80 border border-charcoal-800 text-[9px] text-emerald-400 font-mono px-2 py-1 rounded tracking-widest font-bold flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping"></span>
                      SIMULATED CONFIDENCE: {hudMetrics.depth}%
                    </div>

                    {/* High-tech HUD Scanner Overlay */}
                    {showVideoOverlay && (
                      <div className="absolute inset-0 pointer-events-none z-10 flex flex-col justify-between p-4 bg-gradient-to-b from-charcoal-950/20 via-transparent to-charcoal-950/40">
                        {/* Technical corner lines */}
                        <div className="absolute top-12 left-2 w-4 h-4 border-t border-l border-gold-400/50" />
                        <div className="absolute top-12 right-2 w-4 h-4 border-t border-r border-gold-400/50" />
                        <div className="absolute bottom-12 left-2 w-4 h-4 border-b border-l border-gold-400/50" />
                        <div className="absolute bottom-12 right-2 w-4 h-4 border-b border-r border-gold-400/50" />

                        {/* Centered Reticle/Scope */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 border border-dashed border-gold-500/20 rounded-full flex items-center justify-center animate-[spin_40s_linear_infinite]">
                          <div className="w-40 h-40 border border-double border-gold-500/10 rounded-full flex items-center justify-center">
                            <div className="w-2 h-2 bg-rose-500 rounded-full animate-ping" />
                          </div>
                        </div>

                        {/* Top corner scanning variables */}
                        <div className="self-end mt-12 text-right">
                          <p className="text-[8px] text-charcoal-400 font-mono font-medium tracking-normal">FACIAL CENTER POSITIONING</p>
                          <p className="text-[10px] text-gold-400 font-mono font-bold">X-ROT: {hudMetrics.yaw}°</p>
                          <p className="text-[10px] text-gold-400 font-mono font-bold">Y-ROT: {hudMetrics.pitch}°</p>
                        </div>

                        {/* Horizontal scan lazer line across viewport */}
                        <div className="absolute left-0 right-0 h-0.5 bg-sky-500/30 shadow-[0_0_8px_#38bdf8] top-1/3 animate-[bounce_8s_infinite_ease-in-out]" />

                        {/* Bottom corner AI logs */}
                        <div className="mt-auto self-start bg-charcoal-950/70 border border-charcoal-800/60 p-1.5 rounded text-[8px] text-sky-400 font-mono uppercase tracking-wide">
                          MODEL: 3D_{selectedHaircut.id.toUpperCase()}_REV2
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  /* Photo Split Slider Mode */
                  <div className="relative flex-1 w-full bg-charcoal-950 overflow-hidden select-none">
                    
                    {/* Left Layer: Under Image (Original template/upload/camera pic) */}
                    <img
                      src={getActiveBaseImage()}
                      alt="Original Base"
                      referrerPolicy="no-referrer"
                      className="absolute inset-0 w-full h-full object-cover grayscale brightness-90"
                    />
                    
                    {/* Right Layer: Top Image (Target Hairstyle) clipped to slider position */}
                    <img
                      src={selectedHaircut.image}
                      alt="Styled Hairstyle Outcome"
                      referrerPolicy="no-referrer"
                      className="absolute inset-0 w-full h-full object-cover"
                      style={{
                        clipPath: `polygon(${sliderPos}% 0, 100% 0, 100% 100%, ${sliderPos}% 100%)`
                      }}
                    />

                    {/* Division line */}
                    <div
                      className="absolute top-0 bottom-0 w-0.5 bg-gold-500 z-10 pointer-events-none shadow-[0_0_10px_rgba(234,179,8,0.7)]"
                      style={{ left: `${sliderPos}%` }}
                    >
                      {/* Circle handle */}
                      <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-gold-400 border-2 border-charcoal-950 flex items-center justify-center text-charcoal-950 shadow-lg text-xs font-bold font-mono">
                        ↔
                      </div>
                    </div>

                    {/* Left badge "ДО / BEFORE" */}
                    <div className="absolute top-16 left-3 bg-charcoal-950/80 border border-charcoal-800 text-[10px] text-charcoal-300 font-mono px-2.5 py-1 rounded-md tracking-wider font-bold">
                      {v.beforeLabel}
                    </div>

                    {/* Right badge "ПОСЛЕ / AFTER" */}
                    <div className="absolute top-16 right-3 bg-gold-500 text-charcoal-950 text-[10px] font-mono px-2.5 py-1 rounded-md tracking-wider font-bold shadow-md shadow-gold-500/10">
                      {v.afterLabel}
                    </div>

                    {/* Landmark points overlay (if toggled) */}
                    {showMesh && (
                      <div className="absolute inset-0 w-full h-full pointer-events-none">
                        {(() => {
                          const modelId = activeTab === "models" ? selectedModel.id : "generic";
                          const points = LANDMARKS_BY_MODEL[modelId as keyof typeof LANDMARKS_BY_MODEL] || LANDMARKS_BY_MODEL.generic;
                          return (
                            <svg className="absolute inset-0 w-full h-full pointer-events-none z-10" viewBox="0 0 100 100" preserveAspectRatio="none">
                              {/* Face structure linking paths */}
                              <path
                                d={`M ${points[1].x} ${points[1].y} Q ${points[0].x} ${points[0].y} ${points[2].x} ${points[2].y}`}
                                fill="none"
                                stroke="#eab308"
                                strokeWidth="0.4"
                                strokeDasharray="1,1"
                                className="opacity-70"
                              />
                              <path
                                d={`M ${points[3].x} ${points[3].y} C ${points[8].x} ${points[8].y}, ${points[9].x} ${points[9].y}, ${points[10].x} ${points[10].y}`}
                                fill="none"
                                stroke="#eab308"
                                strokeWidth="0.5"
                                className="opacity-60"
                              />
                              <line x1={points[5].x} y1={points[5].y} x2={points[6].x} y2={points[6].y} stroke="#38bdf8" strokeWidth="0.3" strokeDasharray="2,2" className="opacity-80" />
                              
                              {/* Connect dots in gold & cyan */}
                              {points.map((p, index) => (
                                <g key={index}>
                                  <circle cx={p.x} cy={p.y} r="0.8" fill="#eab308" className="animate-ping opacity-35" />
                                  <circle cx={p.x} cy={p.y} r="0.6" fill={p.label ? "#38bdf8" : "#eab308"} />
                                </g>
                              ))}
                            </svg>
                          );
                        })()}
                      </div>
                    )}

                    {/* Hidden range input covering container allowing seamless drag-control on slider pos */}
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={sliderPos}
                      onChange={(e) => setSliderPos(Number(e.target.value))}
                      className="absolute inset-0 opacity-0 cursor-ew-resize w-full h-full z-20"
                      style={{ WebkitAppearance: 'none' }}
                    />

                  </div>
                )}

                {/* Video controls or Landmark controls footer depending on mode */}
                {visualMode === "video" ? (
                  /* Video Control HUD Strip */
                  <div className="bg-charcoal-900 border-t border-charcoal-800 p-2.5 flex flex-wrap justify-between items-center gap-2 select-none">
                    
                    {/* Play Rate button selection */}
                    <div className="flex items-center gap-1">
                      <span className="text-[9px] text-charcoal-500 font-mono tracking-wide uppercase mr-1">{v.playbackSpeed}:</span>
                      {[0.5, 1.0, 1.5, 2.0].map((rate) => (
                        <button
                          key={rate}
                          onClick={() => setPlaybackSpeed(rate)}
                          className={`px-1.5 py-0.5 rounded text-[9px] font-mono tracking-wider transition-all cursor-pointer font-bold ${
                            playbackSpeed === rate
                              ? "bg-gold-500 text-charcoal-950"
                              : "bg-charcoal-950 border border-charcoal-800 text-charcoal-400 hover:text-white"
                          }`}
                        >
                          {rate}x
                        </button>
                      ))}
                    </div>

                    <div className="flex items-center gap-1.5 font-mono">
                      {/* Play/Pause Button */}
                      <button
                        onClick={() => setVideoPlaying((p) => !p)}
                        className={`p-1.5 rounded-lg border transition-all cursor-pointer text-charcoal-300 hover:text-white ${
                          videoPlaying ? "bg-charcoal-950 border-charcoal-800" : "bg-gold-500 text-charcoal-950 border-gold-400"
                        }`}
                        title={videoPlaying ? "Pause 360 Rotation" : "Play 360 Rotation"}
                      >
                        {videoPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                      </button>

                      {/* Biometric Landmarking Mesh Switcher */}
                      <button
                        onClick={() => setShowVideoOverlay((prev) => !prev)}
                        className={`p-1.5 rounded-lg border transition-all cursor-pointer ${
                          showVideoOverlay
                            ? "bg-gold-500/10 text-gold-400 border-gold-500/40"
                            : "bg-charcoal-950 border-charcoal-800 text-charcoal-400 hover:text-white"
                        }`}
                        title={v.liveMetrics}
                      >
                        <Sliders className="w-3.5 h-3.5" />
                      </button>

                      {/* Louder / Shaver Sound Hum switch */}
                      <button
                        onClick={toggleAmbientAudio}
                        className={`p-1.5 rounded-lg border transition-all cursor-pointer flex items-center gap-1 ${
                          ambientAudio
                            ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/40"
                            : "bg-charcoal-950 border-charcoal-800 text-charcoal-400 hover:text-white"
                        }`}
                        title="AI Ambient Hum / Звук ИИ"
                      >
                        {ambientAudio ? <Volume2 className="w-3.5 h-3.5 animate-pulse" /> : <VolumeX className="w-3.5 h-3.5" />}
                        {ambientAudio && (
                          <span className="flex gap-0.5 items-end h-2">
                            <span className="w-0.5 bg-emerald-400 animate-[bounce_0.6s_infinite] h-2"></span>
                            <span className="w-0.5 bg-emerald-400 animate-[bounce_0.4s_infinite] h-1"></span>
                            <span className="w-0.5 bg-emerald-400 animate-[bounce_0.5s_infinite] h-1.5"></span>
                          </span>
                        )}
                      </button>
                    </div>

                  </div>
                ) : (
                  /* Slider controls footer */
                  <div className="bg-charcoal-900 border-t border-charcoal-800 p-2 flex justify-between items-center gap-2 select-none">
                    <span className="text-[10px] text-charcoal-400 font-mono flex items-center gap-1.5 pl-1.5 uppercase tracking-wide">
                      <Activity className="w-3.5 h-3.5 text-gold-500 animate-pulse" />
                      {v.sliderTitle}
                    </span>
                    
                    <button
                      onClick={() => setShowMesh((prev) => !prev)}
                      className={`flex items-center gap-1.5 px-3 py-1.5 text-[10px] font-mono tracking-wider font-bold rounded-lg transition-all border cursor-pointer ${
                        showMesh
                          ? "bg-gold-500/10 hover:bg-gold-500/20 text-gold-400 border-gold-500/40"
                          : "bg-charcoal-950 border-charcoal-800 text-charcoal-400 hover:text-white"
                      }`}
                    >
                      <Sliders className="w-3.5 h-3.5" />
                      {v.toggleMesh}
                    </button>
                  </div>
                )}

              </div>
            ) : (
              <>
                {/* 1. Models selection list inside canvas (if models active) */}
                {activeTab === "models" && (
                  <>
                    <img
                      src={selectedModel.image}
                      alt={selectedModel.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover grayscale brightness-90 group-hover:scale-102 transition-transform duration-700"
                    />
                    <div className="absolute top-3 left-3 bg-charcoal-950/85 border border-charcoal-80a text-[10px] text-gold-400 font-mono px-3 py-1 rounded-full uppercase">
                      {lang === "en" ? "Selected Face Template" : "Выбранный силуэт"}
                    </div>
                    <div className="absolute bottom-3 left-3 right-3 bg-charcoal-950/85 border border-charcoal-800 p-2 rounded-xl flex gap-1 justify-between items-center">
                      <div className="text-[11px] font-mono">
                        <span className="text-white block font-medium leading-none mb-0.5">{lang === "en" ? selectedModel.nameEn : lang === "ky" ? selectedModel.nameKy : selectedModel.name}</span>
                        <span className="text-charcoal-400 text-[9px] block uppercase">{lang === "en" ? `${selectedModel.faceShapeEn} Face` : lang === "ky" ? `${selectedModel.faceShapeKy} форма` : `${selectedModel.faceShape} форма лица`}</span>
                      </div>
                      <div className="flex gap-1.5">
                        {MODELS.map((m) => (
                          <button
                            key={m.id}
                            onClick={() => {
                              setSelectedModel(m);
                              setHasReport(false);
                              setReportText("");
                            }}
                            className={`w-6 h-6 rounded-full overflow-hidden border transition-all cursor-pointer ${
                              selectedModel.id === m.id ? "border-gold-400 scale-105" : "border-charcoal-700 hover:border-charcoal-500"
                            }`}
                          >
                            <img src={m.image} alt={m.name} referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                          </button>
                        ))}
                      </div>
                    </div>
                  </>
                )}

                {/* 2. Upload file section */}
                {activeTab === "upload" && (
                  <>
                    {uploadedImage ? (
                      <div className="relative w-full h-full">
                        <img
                          src={uploadedImage}
                          alt="Selfie"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                        <button
                          onClick={() => {
                            setUploadedImage(null);
                            setHasReport(false);
                            setReportText("");
                          }}
                          className="absolute bottom-3 right-3 bg-charcoal-950/90 border border-charcoal-800 hover:text-rose-400 text-charcoal-300 text-[10px] font-mono font-bold px-3 py-1.5 rounded-lg flex items-center gap-1 cursor-pointer"
                        >
                          <RefreshCw className="w-3.5 h-3.5" />
                          {lang === "en" ? "CHOOSE ANOTHER" : "СМЕНИТЬ ФОТО"}
                        </button>
                      </div>
                    ) : (
                      <div
                        onClick={() => fileInputRef.current?.click()}
                        className="flex flex-col items-center justify-center p-6 text-center space-y-3 cursor-pointer hover:bg-charcoal-900/60 w-full h-full transition-all"
                      >
                        <div className="w-12 h-12 rounded-full bg-charcoal-900 border border-charcoal-800 flex items-center justify-center text-charcoal-400 group-hover:text-gold-400 group-hover:scale-105 transition-all">
                          <Upload className="w-6 h-6" />
                        </div>
                        <div className="space-y-1">
                          <p className="text-xs font-mono font-semibold tracking-wider text-charcoal-200 uppercase">{v.dropPrompt}</p>
                          <p className="text-[10px] text-charcoal-500 max-w-xs leading-normal">{v.supportFiles}</p>
                        </div>
                        <input
                          type="file"
                          ref={fileInputRef}
                          onChange={handleFileChange}
                          accept="image/*"
                          className="hidden"
                        />
                      </div>
                    )}
                  </>
                )}

                {/* 3. Real-time web camera section */}
                {activeTab === "camera" && (
                  <div className="relative w-full h-full flex flex-col items-center justify-center bg-black">
                    {uploadedImage ? (
                      <div className="relative w-full h-full">
                        <img src={uploadedImage} alt="Snapshot" referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                        <button
                          onClick={() => {
                            setUploadedImage(null);
                            setHasReport(false);
                            setReportText("");
                            startCamera();
                          }}
                          className="absolute bottom-3 right-3 bg-charcoal-950/90 border border-charcoal-800 hover:text-gold-400 text-charcoal-300 text-[10px] font-mono font-bold px-3 py-1.5 rounded-lg flex items-center gap-1 cursor-pointer"
                        >
                          <RefreshCw className="w-3.5 h-3.5" />
                          {v.cancelPhotoBtn}
                        </button>
                      </div>
                    ) : cameraActive ? (
                      <div className="relative w-full h-full">
                        <video
                          ref={videoRef}
                          className="w-full h-full object-cover transform -scale-x-100"
                          playsInline
                          muted
                        />
                        <div className="absolute bottom-4 left-0 right-0 flex justify-center">
                          <button
                            onClick={capturePhoto}
                            className="bg-gold-500 hover:bg-gold-400 text-charcoal-950 text-xs font-bold px-4 py-2.5 rounded-2xl flex items-center gap-1.5 shadow-lg shadow-gold-500/20 cursor-pointer"
                          >
                            <Camera className="w-4 h-4" />
                            {v.takePhotoBtn}
                          </button>
                        </div>
                      </div>
                    ) : camError ? (
                      <div className="p-6 text-center space-y-3">
                        <AlertCircle className="w-10 h-10 text-rose-500 mx-auto" />
                        <p className="text-xs text-charcoal-400 max-w-xs">{camError}</p>
                        <button
                          onClick={startCamera}
                          className="bg-charcoal-800 border border-charcoal-700 text-charcoal-200 text-xs px-4 py-2 rounded-xl transition-all cursor-pointer"
                        >
                          {v.tryCameraBtn}
                        </button>
                      </div>
                    ) : (
                      <div className="flex flex-col items-center gap-3">
                        <Bot className="w-10 h-10 text-gold-500 animate-pulse" />
                        <span className="text-xs text-charcoal-400 font-mono">{lang === "en" ? "Activating camera stream..." : "Активация видеопотока..."}</span>
                      </div>
                    )}
                  </div>
                )}

                {/* AI Scanning Active Laser Overlay */}
                {isVisualizing && (
                  <div className="absolute inset-0 bg-charcoal-950/40 backdrop-blur-[2px] flex flex-col justify-end p-6">
                    
                    {/* Horizontal scanner bar */}
                    <motion.div
                      initial={{ top: "0%" }}
                      animate={{ top: "100%" }}
                      transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                      className="absolute left-0 right-0 h-1 bg-gradient-to-r from-transparent via-gold-500 to-transparent shadow-[0_0_15px_rgba(234,179,8,0.7)] z-10"
                    />

                    <div className="bg-charcoal-950/90 border border-charcoal-800/80 rounded-xl p-4 space-y-2 relative z-20 shadow-2xl font-mono">
                      <div className="flex items-center gap-2 border-b border-charcoal-900 pb-1.5">
                        <Activity className="w-4 h-4 text-gold-400 animate-pulse" />
                        <span className="text-[10px] uppercase font-bold text-gold-400 tracking-wider font-mono">{v.visualizing}</span>
                      </div>
                      <div className="space-y-1.5 max-h-[140px] overflow-y-auto pt-1">
                        {scanLogs.map((log, i) => (
                          <motion.div
                            key={i}
                            initial={{ opacity: 0, x: -5 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="text-[9px] text-charcoal-300 leading-tight flex items-start gap-1"
                          >
                            <span className="text-gold-500 font-bold">&gt;</span>
                            <span>{log}</span>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </>
            )}
          </div>

          {/* Trigger button */}
          <button
            onClick={handleTriggerVisualization}
            disabled={isVisualizing || (activeTab === "upload" && !uploadedImage) || (activeTab === "camera" && !uploadedImage)}
            className="w-full bg-gold-500 hover:bg-gold-400 active:bg-gold-600 disabled:opacity-40 disabled:cursor-not-allowed hover:scale-[1.01] active:scale-[0.99] text-charcoal-950 font-bold py-3.5 px-4 rounded-xl text-xs tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-gold-500/5 mt-4"
          >
            <Sparkles className="w-4.5 h-4.5" />
            {isVisualizing ? v.visualizing : hasReport ? v.reVisualBtn : v.visualizeBtn}
          </button>
        </div>

        {/* Right Side: Configuration & AI Report Output */}
        <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
          
          {/* Top Options config (Only shown if NOT currently generating) */}
          <div className="space-y-4">
            
            {/* Haircuts selector */}
            <div className="space-y-2.5">
              <label className="text-xs uppercase tracking-widest text-gold-400 font-mono font-bold flex items-center gap-1.5">
                <Scissors className="w-3.5 h-3.5 text-gold-500" />
                {v.selectHaircut}
              </label>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-[190px] overflow-y-auto pr-1">
                {HAIRSTYLES.map((style) => {
                  const sName = lang === "en" ? style.nameEn : lang === "ky" ? style.nameKy : style.name;
                  const sDesc = lang === "en" ? style.descEn : lang === "ky" ? style.descKy : style.desc;
                  return (
                    <div
                      key={style.id}
                      onClick={() => {
                        setSelectedHaircut(style);
                        setHasReport(false);
                        setReportText("");
                      }}
                      className={`p-2.5 rounded-xl border transition-all cursor-pointer flex gap-3 items-center ${
                        selectedHaircut.id === style.id
                          ? "bg-charcoal-950 border-gold-500 shadow-md shadow-gold-500/5"
                          : "bg-charcoal-900/60 border-charcoal-800 hover:border-charcoal-700 hover:bg-charcoal-900"
                      }`}
                    >
                      <div className="w-10 h-10 rounded-lg overflow-hidden flex-shrink-0 bg-charcoal-950">
                        <img src={style.image} alt={sName} referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <span className="text-[11px] font-bold text-white block truncate leading-tight uppercase tracking-wider">{sName}</span>
                        <div className="flex items-center gap-1.5 mt-0.5">
                          <span className="text-[9px] text-charcoal-400 block truncate font-light flex-1">{sDesc}</span>
                          <span className="flex-shrink-0 flex items-center gap-0.5 text-[8px] font-mono text-emerald-400 font-bold bg-emerald-950/20 px-1 py-0.2 rounded border border-emerald-900/30">
                            <Video className="w-2.5 h-2.5" />
                            3D ИИ
                          </span>
                        </div>
                      </div>
                      {selectedHaircut.id === style.id && (
                        <div className="w-4 h-4 bg-gold-500 rounded-full flex items-center justify-center text-charcoal-950 flex-shrink-0">
                          <Check className="w-2.5 h-2.5 font-bold" />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Beards options selector */}
            <div className="space-y-2.5 pt-1">
              <label className="text-xs uppercase tracking-widest text-gold-400 font-mono font-bold flex items-center gap-1.5">
                <Sliders className="w-3.5 h-3.5 text-gold-500" />
                {v.selectBeard}
              </label>
              
              <div className="grid grid-cols-3 gap-2">
                {activeBeards.map((beard) => (
                  <button
                    key={beard.id}
                    onClick={() => {
                      setSelectedBeard(beard.id);
                      setHasReport(false);
                      setReportText("");
                    }}
                    className={`py-2 px-3 text-[10px] font-mono tracking-wide rounded-xl border transition-all cursor-pointer truncate ${
                      selectedBeard === beard.id
                        ? "bg-charcoal-950 border-gold-500 text-gold-300 font-bold"
                        : "bg-charcoal-900/60 border-charcoal-800 text-charcoal-400 hover:text-white"
                    }`}
                  >
                    {beard.name}
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* Bottom output: AI Stylist Report */}
          <div className="bg-charcoal-950/80 border border-charcoal-800/80 rounded-2xl p-5 min-h-[220px] max-h-[300px] overflow-y-auto flex flex-col relative flex-1">
            
            <div className="flex items-center justify-between border-b border-charcoal-900 pb-2.5 mb-3.5">
              <h4 className="font-display text-xs tracking-widest text-gold-400 uppercase flex items-center gap-1.5">
                <Bot className="w-4 h-4 text-gold-500 animate-pulse" />
                {v.reportTitle}
              </h4>
              
              {hasReport && (
                <span className="text-[9px] bg-emerald-950 border border-emerald-800 text-emerald-400 font-mono px-2 py-0.5 rounded-full uppercase">
                  ACTIVE SYMMETRY Match 96%
                </span>
              )}
            </div>

            {hasReport ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="markdown-body prose prose-invert max-w-none text-charcoal-200 text-xs md:text-[13px] leading-relaxed space-y-2"
              >
                <ReactMarkdown>{reportText}</ReactMarkdown>
              </motion.div>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center text-center p-4 space-y-2 text-charcoal-400">
                <Sliders className="w-8 h-8 text-charcoal-600 animate-pulse" />
                <p className="text-[11px] font-mono text-charcoal-500 max-w-xs">{v.reportEmpty}</p>
              </div>
            )}

          </div>

        </div>

      </div>

    </div>
  );
}
