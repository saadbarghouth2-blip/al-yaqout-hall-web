import React, { useState, useRef, useEffect } from "react";
import { ChatMessage } from "../types";
import { CONTACT_INFO } from "../data";
import { 
  Send, Bot, User, Loader2, Sparkles, Volume2, VolumeX, Mic, MicOff, Play, Pause, 
  RotateCcw, Phone, PhoneCall, PhoneOff, Radio, MessageSquare, Calendar, ShieldCheck, Crown, Zap, MapPin, 
  UtensilsCrossed, HelpCircle, ArrowRight, CheckCircle2, ChevronDown, Flame
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface AIPlannerProps {
  isArabic: boolean;
  onSelectOffer?: (id: number) => void;
}

// Custom Cartoon Mascot Illustration of Cheerful Elder Bearded Man ("عمو ياقوت - رجل كبير بدقن بيضحك")
function YaqoutSmilingElderMascotSvg({ className = "w-full h-full" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="skinGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f8d5b8" />
          <stop offset="100%" stopColor="#e5a775" />
        </linearGradient>
        <linearGradient id="ghutraGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#f1f5f9" />
        </linearGradient>
        <linearGradient id="beardGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="70%" stopColor="#f8fafc" />
          <stop offset="100%" stopColor="#cbd5e1" />
        </linearGradient>
        <linearGradient id="goldBisht" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fbbf24" />
          <stop offset="50%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#b45309" />
        </linearGradient>
      </defs>

      {/* Royal Navy Bisht Shoulders */}
      <path d="M12 88 C 15 68, 30 62, 50 62 C 70 62, 85 68, 88 88 L 88 100 L 12 100 Z" fill="#020617" />
      {/* Gold Embroidered Bisht Trim */}
      <path d="M32 63 L 50 82 L 68 63 L 60 63 L 50 74 L 40 63 Z" fill="url(#goldBisht)" />

      {/* Ears */}
      <circle cx="27" cy="42" r="5" fill="url(#skinGrad)" />
      <circle cx="73" cy="42" r="5" fill="url(#skinGrad)" />

      {/* Face Structure */}
      <path d="M 30 30 C 30 18, 70 18, 70 30 C 70 48, 62 58, 50 58 C 38 58, 30 48, 30 30 Z" fill="url(#skinGrad)" />

      {/* Traditional White Shemagh / Ghutra Headgear */}
      <path d="M 20 28 C 20 8, 35 3, 50 3 C 65 3, 80 8, 80 28 C 80 30, 74 16, 50 14 C 26 16, 20 30, 20 28 Z" fill="url(#ghutraGrad)" />
      {/* Black Agal with Gold Accents */}
      <ellipse cx="50" cy="16" rx="26" ry="5" fill="#0f172a" stroke="#f59e0b" strokeWidth="1.5" />

      {/* Wisdom Wrinkles on Forehead */}
      <path d="M 40 22 Q 50 20 60 22" stroke="#d97706" strokeWidth="1" strokeLinecap="round" opacity="0.5" />
      <path d="M 42 25 Q 50 23 58 25" stroke="#d97706" strokeWidth="1" strokeLinecap="round" opacity="0.4" />

      {/* Kind Cheerful Twinkling Eyes */}
      <ellipse cx="38" cy="35" rx="3.5" ry="4" fill="#0f172a" />
      <ellipse cx="62" cy="35" rx="3.5" ry="4" fill="#0f172a" />
      <circle cx="39.5" cy="33.5" r="1.2" fill="#ffffff" />
      <circle cx="63.5" cy="33.5" r="1.2" fill="#ffffff" />

      {/* White Bushy Eyebrows */}
      <path d="M 32 30 Q 38 25 44 28" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      <path d="M 56 28 Q 62 25 68 30" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" fill="none" />

      {/* Smiling Eyeline Crinkles */}
      <path d="M 30 35 Q 32 37 31 39" stroke="#b45309" strokeWidth="1" opacity="0.6" />
      <path d="M 70 35 Q 68 37 69 39" stroke="#b45309" strokeWidth="1" opacity="0.6" />

      {/* Rosy Cheeks */}
      <circle cx="33" cy="41" r="4.5" fill="#f43f5e" opacity="0.25" />
      <circle cx="67" cy="41" r="4.5" fill="#f43f5e" opacity="0.25" />

      {/* Friendly Nose */}
      <path d="M 50 34 C 48 40, 47 43, 50 44 C 53 43, 52 40, 50 34 Z" fill="#e5a775" />

      {/* BIG WARM CHEERFUL SMILE */}
      <path d="M 38 46 Q 50 58 62 46 Z" fill="#7f1d1d" />
      {/* Teeth Row */}
      <path d="M 40 46 Q 50 51 60 46 L 60 48 Q 50 53 40 48 Z" fill="#ffffff" />

      {/* Full Groomed White Beard & Mustache */}
      <path d="M 35 45 C 42 43, 48 48, 50 49 C 52 48, 58 43, 65 45 C 68 47, 60 52, 50 50 C 40 52, 32 47, 35 45 Z" fill="url(#beardGrad)" stroke="#e2e8f0" strokeWidth="0.5" />
      <path d="M 26 40 C 24 55, 30 72, 50 74 C 70 72, 76 55, 74 40 C 70 48, 64 54, 62 50 C 50 62, 50 62, 38 50 C 36 54, 30 48, 26 40 Z" fill="url(#beardGrad)" stroke="#cbd5e1" strokeWidth="1" />

      {/* Diamond Gem Emblem */}
      <path d="M 50 8 L 53 12 L 50 16 L 47 12 Z" fill="#38bdf8" stroke="#ffffff" strokeWidth="0.8" />
    </svg>
  );
}

export default function AIPlanner({ isArabic, onSelectOffer }: AIPlannerProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      content: isArabic
        ? "أهلاً وسهلاً بك في قاعة الياقوت الماسية! 💎\nأنا مرشدك الخبير \"العم ياقوت\". يسعدني إطلاعك على كافة التفاصيل: القاعة تتسع لـ 100 ضيف بالكامل، ونقدم 5 عروض بوفيه وضيافة فاخرة، مع خصم خاص 10% للحجز المبكر!\n\nكيف يمكنني مساعدتك والتخطيط لحفلتك اليوم؟"
        : "Welcome to Al-Yaqout Diamond Celebrations Hall! 💎\nI am 'Uncle Yaqout', your senior event planning host & concierge. I can guide you through our full 100-guest capacity, 5 luxury packages, Diamond Buffet menus, and exclusive 10% early booking discount!\n\nHow may I help you plan your event today?",
      timestamp: new Date()
    }
  ]);

  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Audio / Speech Synthesis States
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [currentSpeakingId, setCurrentSpeakingId] = useState<string | null>(null);
  const [autoSpeak, setAutoSpeak] = useState(false);

  // Voice Input (Speech Recognition) & Continuous Call States
  const [isListening, setIsListening] = useState(false);
  const [speechSupported, setSpeechSupported] = useState(false);
  const [isContinuousCall, setIsContinuousCall] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  // Sync refs for callback handlers
  const isContinuousCallRef = useRef(isContinuousCall);
  const isSpeakingRef = useRef(isSpeaking);
  const isLoadingRef = useRef(isLoading);
  const isMutedRef = useRef(isMuted);
  const transcriptRef = useRef("");

  useEffect(() => {
    isContinuousCallRef.current = isContinuousCall;
  }, [isContinuousCall]);

  useEffect(() => {
    isSpeakingRef.current = isSpeaking;
  }, [isSpeaking]);

  useEffect(() => {
    isLoadingRef.current = isLoading;
  }, [isLoading]);

  useEffect(() => {
    isMutedRef.current = isMuted;
  }, [isMuted]);

  // Category Tab state for suggested questions
  const [activeTab, setActiveTab] = useState<"capacity" | "pricing" | "buffet" | "location" | "fx">("pricing");

  const chatScrollContainerRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<any>(null);
  const currentAudioRef = useRef<HTMLAudioElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);

  // Safe restart helper for continuous hands-free voice call
  const safeRestartRecognition = () => {
    if (!isContinuousCallRef.current || isMutedRef.current || isSpeakingRef.current || isLoadingRef.current) return;
    if (!recognitionRef.current) return;

    try {
      recognitionRef.current.stop();
    } catch (e) {}

    setTimeout(() => {
      if (isContinuousCallRef.current && !isMutedRef.current && !isSpeakingRef.current && !isLoadingRef.current) {
        try {
          recognitionRef.current.start();
          setIsListening(true);
        } catch (e) {
          console.warn("Recognition restart error:", e);
        }
      }
    }, 200);
  };

  // Speech Recognition setup
  useEffect(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      setSpeechSupported(true);
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = true;
      recognition.lang = isArabic ? "ar-SA" : "en-US";

      recognition.onresult = (event: any) => {
        let transcript = "";
        for (let i = event.resultIndex; i < event.results.length; i++) {
          transcript += event.results[i][0].transcript;
        }
        setInput(transcript);
        transcriptRef.current = transcript;
      };

      recognition.onerror = (event: any) => {
        console.warn("Speech recognition error:", event.error);
        setIsListening(false);
        if (isContinuousCallRef.current && !isMutedRef.current && !isSpeakingRef.current && !isLoadingRef.current) {
          setTimeout(safeRestartRecognition, 500);
        }
      };

      recognition.onend = () => {
        setIsListening(false);
        const capturedText = transcriptRef.current.trim();
        if (capturedText && (isContinuousCallRef.current || isListening)) {
          transcriptRef.current = "";
          handleSendMessage(capturedText);
        } else if (isContinuousCallRef.current && !isMutedRef.current && !isSpeakingRef.current && !isLoadingRef.current) {
          setTimeout(safeRestartRecognition, 300);
        }
      };

      recognitionRef.current = recognition;
    }
  }, [isArabic]);

  // Scroll smoothly inside chat container ONLY (avoids jarring page jumps)
  useEffect(() => {
    if (chatScrollContainerRef.current) {
      chatScrollContainerRef.current.scrollTo({
        top: chatScrollContainerRef.current.scrollHeight,
        behavior: "smooth"
      });
    }
  }, [messages, isLoading]);

  // Clean up speech synthesis & preload voices
  useEffect(() => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.getVoices();
      const loadVoices = () => { window.speechSynthesis.getVoices(); };
      window.speechSynthesis.onvoiceschanged = loadVoices;

      return () => {
        window.speechSynthesis.cancel();
        if (window.speechSynthesis.onvoiceschanged === loadVoices) {
          window.speechSynthesis.onvoiceschanged = null;
        }
      };
    }
  }, []);

  // Mobile Audio Unlock Helper (iOS Safari / Android Chrome autoplay permission unlock)
  const unlockAudio = () => {
    if (typeof window === "undefined") return;

    if ("speechSynthesis" in window) {
      try {
        window.speechSynthesis.resume();
        const silentUtterance = new SpeechSynthesisUtterance(" ");
        silentUtterance.volume = 0.01;
        silentUtterance.rate = 10;
        window.speechSynthesis.speak(silentUtterance);
      } catch (e) {
        console.warn("SpeechSynthesis unlock warning:", e);
      }
    }

    if (audioCtxRef.current) {
      if (audioCtxRef.current.state === "suspended") {
        audioCtxRef.current.resume().catch(() => {});
      }
    } else {
      try {
        const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
        if (AudioContextClass) {
          const ctx = new AudioContextClass();
          audioCtxRef.current = ctx;
          if (ctx.state === "suspended") {
            ctx.resume().catch(() => {});
          }
        }
      } catch (e) {}
    }
  };

  // HTML5 Audio Fallback
  const playHtml5AudioFallback = (cleanText: string, msgId: string) => {
    try {
      const ttsUrl = `/api/tts?text=${encodeURIComponent(cleanText.substring(0, 250))}&lang=ar`;
      const audio = new Audio(ttsUrl);
      currentAudioRef.current = audio;

      audio.onplay = () => {
        setIsSpeaking(true);
        setCurrentSpeakingId(msgId);
        isSpeakingRef.current = true;
      };

      audio.onended = () => {
        setIsSpeaking(false);
        setCurrentSpeakingId(null);
        isSpeakingRef.current = false;
        currentAudioRef.current = null;
        if (isContinuousCallRef.current && !isMutedRef.current) {
          setTimeout(safeRestartRecognition, 300);
        }
      };

      audio.onerror = () => {
        setIsSpeaking(false);
        setCurrentSpeakingId(null);
        isSpeakingRef.current = false;
        currentAudioRef.current = null;
      };

      audio.play().catch((err) => {
        console.warn("HTML5 Audio playback blocked or failed:", err);
        setIsSpeaking(false);
        setCurrentSpeakingId(null);
        isSpeakingRef.current = false;
      });
    } catch (e) {
      console.error("HTML5 Audio error:", e);
    }
  };

  // Elder Male Arabic Voice Synthesis Helper (صوت العم ياقوت - رجل كبير بالسن وقور ومحترم)
  const speakMessage = (text: string, msgId: string) => {
    // Prime mobile audio engine
    unlockAudio();

    // 1. If currently speaking this message, toggle stop
    if (currentSpeakingId === msgId && isSpeaking) {
      if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
      if (currentAudioRef.current) {
        currentAudioRef.current.pause();
        currentAudioRef.current = null;
      }
      setIsSpeaking(false);
      setCurrentSpeakingId(null);
      isSpeakingRef.current = false;
      return;
    }

    // Stop active audio or speech
    if (currentAudioRef.current) {
      currentAudioRef.current.pause();
      currentAudioRef.current = null;
    }
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }

    // Clean markdown formatting before generating speech
    const cleanText = text
      .replace(/\*\*/g, "")
      .replace(/\*/g, "")
      .replace(/#/g, "")
      .replace(/💎/g, "")
      .replace(/1️⃣|2️⃣|3️⃣|4️⃣|5️⃣/g, "")
      .trim();

    if (!cleanText) return;

    if ("speechSynthesis" in window) {
      window.speechSynthesis.resume();
      const utterance = new SpeechSynthesisUtterance(cleanText);
      const voices = window.speechSynthesis.getVoices();

      if (isArabic) {
        utterance.lang = "ar-SA";
        const arabicVoices = voices.filter(v => v.lang.toLowerCase().includes("ar"));

        // Extended male voice name keywords across iOS, Android, Windows, macOS, Chrome
        const maleKeywords = [
          "maged", "majed", "tarik", "tareq", "tariq", "shakir", "shaker", "hamed", "haamed",
          "zayd", "zeid", "hassan", "hasan", "nizar", "male", "man", "hamad", "hammad",
          "saad", "omar", "ali", "youssef", "yousef", "ahmed", "ibrahim", "rashid",
          "x-iom", "x-m"
        ];

        // 1. Look for explicitly named male voice
        let selectedVoice = arabicVoices.find(v => 
          maleKeywords.some(k => v.name.toLowerCase().includes(k))
        );

        // 2. If no explicit male name found, filter out female names
        if (!selectedVoice && arabicVoices.length > 0) {
          const femaleKeywords = ["laila", "layla", "salma", "zeina", "zariyah", "female", "woman", "x-sfg"];
          selectedVoice = arabicVoices.find(v => 
            !femaleKeywords.some(k => v.name.toLowerCase().includes(k))
          );
        }

        // 3. Fallback to first available Arabic voice
        if (!selectedVoice && arabicVoices.length > 0) {
          selectedVoice = arabicVoices[0];
        }

        if (selectedVoice) {
          utterance.voice = selectedVoice;
        }

        // DIGNIFIED ELDER MALE VOICE SETTINGS:
        // Pitch: 0.75 gives a deeper, warm elder masculine tone (supported reliably across mobile iOS & Android)
        utterance.pitch = 0.75;
        utterance.rate = 0.88; // Calm, respectful elder speaking rate
      } else {
        utterance.lang = "en-US";
        const maleVoice = voices.find(v => 
          v.lang.toLowerCase().includes("en") && 
          (v.name.toLowerCase().includes("david") || v.name.toLowerCase().includes("male") || v.name.toLowerCase().includes("guy"))
        );
        if (maleVoice) utterance.voice = maleVoice;
        utterance.pitch = 0.70;
        utterance.rate = 0.88;
      }

      utterance.onstart = () => {
        setIsSpeaking(true);
        setCurrentSpeakingId(msgId);
        isSpeakingRef.current = true;
      };

      utterance.onend = () => {
        setIsSpeaking(false);
        setCurrentSpeakingId(null);
        isSpeakingRef.current = false;
        if (isContinuousCallRef.current && !isMutedRef.current) {
          setTimeout(safeRestartRecognition, 300);
        }
      };

      utterance.onerror = (err) => {
        console.warn("SpeechSynthesis error:", err);
        setIsSpeaking(false);
        setCurrentSpeakingId(null);
        isSpeakingRef.current = false;
        playHtml5AudioFallback(cleanText, msgId);
      };

      window.speechSynthesis.speak(utterance);
    } else {
      playHtml5AudioFallback(cleanText, msgId);
    }
  };

  const startContinuousCall = () => {
    setIsContinuousCall(true);
    isContinuousCallRef.current = true;
    setAutoSpeak(true);
    setIsMuted(false);
    isMutedRef.current = false;

    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      isSpeakingRef.current = false;
    }

    safeRestartRecognition();
  };

  const stopContinuousCall = () => {
    setIsContinuousCall(false);
    isContinuousCallRef.current = false;
    setIsListening(false);
    if (recognitionRef.current) {
      try { recognitionRef.current.stop(); } catch (e) {}
    }
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      setCurrentSpeakingId(null);
      isSpeakingRef.current = false;
    }
  };

  const toggleMuteCall = () => {
    const newMuted = !isMuted;
    setIsMuted(newMuted);
    isMutedRef.current = newMuted;
    if (newMuted) {
      if (recognitionRef.current) {
        try { recognitionRef.current.stop(); } catch (e) {}
      }
      setIsListening(false);
    } else if (isContinuousCallRef.current && !isSpeakingRef.current && !isLoadingRef.current) {
      if (recognitionRef.current) {
        try { recognitionRef.current.start(); setIsListening(true); } catch (e) {}
      }
    }
  };

  const toggleListening = () => {
    unlockAudio();
    if (!recognitionRef.current) return;
    if (isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
    } else {
      try {
        recognitionRef.current.start();
        setIsListening(true);
      } catch (err) {
        console.error("Speech recognition start failed:", err);
      }
    }
  };

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim()) return;
    unlockAudio();

    // Stop speaking current audio if any
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      setCurrentSpeakingId(null);
    }

    setError(null);
    const userMsg: ChatMessage = {
      id: Math.random().toString(),
      role: "user",
      content: textToSend,
      timestamp: new Date()
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsLoading(true);

    try {
      const conversationHistory = [...messages, userMsg].map((m) => ({
        role: m.role,
        content: m.content
      }));

      const res = await fetch("/api/gemini/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: conversationHistory })
      });

      if (!res.ok) {
        throw new Error("Failed to connect to Yaqout AI assistant.");
      }

      const data = await res.json();
      const replyContent = data.content || (isArabic ? "عذراً، لم أستطع الرد الآن. حاول مجدداً!" : "Sorry, I am unable to reply at the moment.");

      const assistantMsg: ChatMessage = {
        id: Math.random().toString(),
        role: "assistant",
        content: replyContent,
        timestamp: new Date()
      };

      setMessages((prev) => [...prev, assistantMsg]);

      // Auto read response if autoSpeak is enabled
      if (autoSpeak) {
        setTimeout(() => {
          speakMessage(replyContent, assistantMsg.id);
        }, 300);
      } else if (isContinuousCallRef.current) {
        setTimeout(safeRestartRecognition, 300);
      }
    } catch (err: any) {
      console.error("AI Planner chat error:", err);
      setError(
        isArabic
          ? "حدث خطأ أثناء التواصل مع ياقوت المساعد الذكي. يمكنك المحاولة مجدداً أو الاتصال بنا مباشرة."
          : "An error occurred with Yaqout AI assistant. Please try again or call us directly."
      );
      if (isContinuousCallRef.current) {
        setTimeout(safeRestartRecognition, 500);
      }
    } finally {
      setIsLoading(false);
      isLoadingRef.current = false;
    }
  };

  // Categorized Smart Suggested Questions
  const questionCategories = {
    pricing: {
      label: isArabic ? "💰 الباقات والأسعار" : "💰 Packages & Pricing",
      questions: [
        isArabic ? "ما هي أسعار باقات القاعة الـ 5 المتاحة؟" : "What are the 5 package prices?",
        isArabic ? "كيف أحصل على خصم الحجز المبكر 10%؟" : "How do I get the 10% early discount?",
        isArabic ? "كم تكلفة حفل لـ 100 شخص يوم الخميس؟" : "Cost for 100 guests on Thursday?",
        isArabic ? "ما الفرق بين الباقة الأساسية وباقة البوفيه؟" : "Basic package vs Buffet package?"
      ]
    },
    capacity: {
      label: isArabic ? "💎 سعة الـ 100 ضيف" : "💎 100 Guests Capacity",
      questions: [
        isArabic ? "كيف تتسع القاعة لـ 100 ضيف بالكامل؟" : "How does the hall fit 100 guests?",
        isArabic ? "كم عدد الطاولات والكراسي بالقاعة؟" : "How many tables and chairs exist?",
        isArabic ? "هل يوجد جناح VIP خاص بكبار الضيوف؟" : "Is there a private VIP suite?",
        isArabic ? "هل القاعة مناسبة لحفلات التخرج والملكة؟" : "Is it suitable for graduation & engagements?"
      ]
    },
    buffet: {
      label: isArabic ? "🍽️ البوفيه الماسي" : "🍽️ Diamond Buffet",
      questions: [
        isArabic ? "ما هي قائمة المشويات والأطباق بالبوفيه الماسي؟" : "What grill & dish choices exist?",
        isArabic ? "كم طول البوفيه المفتوح في العروض؟" : "How long is the open buffet setup?",
        isArabic ? "هل تشمل الباقة تورتة المناسبة والعصائر؟" : "Does it include cake & juices?",
        isArabic ? "ما هي الحلويات والمقبلات المشمولة؟" : "Which appetizers & sweets are included?"
      ]
    },
    location: {
      label: isArabic ? "📍 الموقع والحجز" : "📍 Location & Booking",
      questions: [
        isArabic ? "أين تقع قاعة الياقوت بجدة بالضبط؟" : "Where is Al-Yaqout located in Jeddah?",
        isArabic ? "كيف أتواصل مباشرة على الواتساب للحجز؟" : "How do I contact on WhatsApp?",
        isArabic ? "ما هي شروط وإجراءات حجز القاعة؟" : "What are the hall booking terms?",
        isArabic ? "هل يمكن تحديد موعد لمعاينة القاعة؟" : "Can I book a live hall visit?"
      ]
    },
    fx: {
      label: isArabic ? "🎆 التجهيزات والمؤثرات" : "🎆 Hall Equipment",
      questions: [
        isArabic ? "هل تشمل الباقة أجهزة الليزر والبخار والدي جي؟" : "Are DJ, lasers, and fog included?",
        isArabic ? "ما هي مواصفات الكوشة والممر المضيء؟" : "Tell me about the Kousha & Catwalk",
        isArabic ? "هل تتوفر عاملات عبايات ومشرّفة للحفلة؟" : "Are hall supervisors & staff included?",
        isArabic ? "ما هي مميزات جناح تصوير العروسين؟" : "What features does the photo suite have?"
      ]
    }
  };

  return (
    <div id="ai-planner-component" className="bg-slate-950 border border-amber-500/30 rounded-3xl overflow-hidden shadow-2xl flex flex-col h-full text-slate-100 font-sans relative">
      {/* Cartoon Mascot Top Header Banner */}
      <div className="bg-gradient-to-r from-slate-950 via-blue-950 to-slate-950 border-b border-amber-500/25 p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-4 relative overflow-hidden">
        {/* Subtle Background Glow */}
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-amber-500/10 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-blue-500/10 rounded-full blur-2xl pointer-events-none" />

        {/* Mascot Avatar & Title */}
        <div className="flex items-center gap-3.5 z-10 w-full sm:w-auto">
          {/* Yaqout Cartoon Mascot Animated Avatar */}
          <div className="relative shrink-0">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-br from-amber-400 via-amber-300 to-amber-500 p-0.5 shadow-lg shadow-amber-500/30 flex items-center justify-center relative group">
              <div className="w-full h-full bg-slate-900 rounded-[14px] flex items-center justify-center overflow-hidden relative">
                {/* Custom Vector Mascot Illustration of Cheerful Elder Gentleman with Beard & Smile */}
                <YaqoutSmilingElderMascotSvg className="w-13 h-13" />

                {/* Animated Speaking Equalizer Overlay when Yaqout is speaking */}
                {isSpeaking && (
                  <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center gap-1">
                    <span className="w-1 bg-amber-400 h-3 animate-bounce rounded-full" style={{ animationDelay: '0ms' }}></span>
                    <span className="w-1 bg-amber-300 h-5 animate-bounce rounded-full" style={{ animationDelay: '150ms' }}></span>
                    <span className="w-1 bg-amber-400 h-4 animate-bounce rounded-full" style={{ animationDelay: '300ms' }}></span>
                    <span className="w-1 bg-amber-200 h-6 animate-bounce rounded-full" style={{ animationDelay: '450ms' }}></span>
                  </div>
                )}
              </div>
            </div>

            {/* Live Online Badge */}
            <span className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-500 border-2 border-slate-950 rounded-full flex items-center justify-center shadow-xs">
              <span className="w-2 h-2 bg-white rounded-full animate-ping opacity-75"></span>
            </span>
          </div>

          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-extrabold text-base sm:text-lg text-white font-serif tracking-tight flex items-center gap-1.5">
                <span>{isArabic ? "المساعد الذكي (العم ياقوت)" : "Uncle Yaqout (Senior Host)"}</span>
                <span className="bg-amber-500/20 text-amber-300 border border-amber-500/40 text-[10px] px-2 py-0.5 rounded-full font-mono font-bold">
                  💎 VIP
                </span>
              </h3>
            </div>
            <p className="text-xs text-amber-200/80 font-sans mt-0.5 flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-amber-400" />
              <span>{isArabic ? "مرشدك الشخصي • متصل بالصوت الفوري" : "Interactive Male Voice Concierge"}</span>
            </p>
          </div>
        </div>

        {/* Audio Output Settings & Controls */}
        <div className="flex items-center gap-2 z-10 self-end sm:self-auto flex-wrap sm:flex-nowrap">
          {/* Voice Sample Preview Button */}
          <button
            type="button"
            onClick={() => {
              const sampleText = isArabic 
                ? "أهلاً بك! أنا العم ياقوت، مرشدك الخبير لقاعة الياقوت الماسية بأبحر الشمالية." 
                : "Hello! I am Uncle Yaqout, your senior expert host at Al-Yaqout Diamond Hall.";
              speakMessage(sampleText, "sample_preview");
            }}
            className="px-2.5 py-1.5 bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/40 text-amber-300 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer"
            title={isArabic ? "اختبر صوت العم ياقوت (صوت رجل عربي وقور)" : "Test Uncle Yaqout male voice"}
          >
            <Volume2 className="w-3.5 h-3.5 text-amber-400" />
            <span className="hidden md:inline">{isArabic ? "تجربة الصوت 🔊" : "Test Voice 🔊"}</span>
          </button>

          {/* Continuous Voice Call Toggle Button */}
          {speechSupported && (
            <button
              type="button"
              onClick={isContinuousCall ? stopContinuousCall : startContinuousCall}
              className={`px-3 py-1.5 rounded-xl text-xs font-extrabold transition flex items-center gap-1.5 border cursor-pointer ${
                isContinuousCall
                  ? "bg-red-600 border-red-400 text-white shadow-lg shadow-red-500/30 animate-pulse"
                  : "bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 border-emerald-400 shadow-md shadow-emerald-500/20"
              }`}
              title={isArabic ? "بدء محادثة صوتية مستمرة بدون انقطاع مع العم ياقوت" : "Start continuous hands-free voice conversation"}
            >
              {isContinuousCall ? <PhoneOff className="w-4 h-4" /> : <PhoneCall className="w-4 h-4" />}
              <span>
                {isContinuousCall 
                  ? (isArabic ? "إنهاء المكالمة" : "End Call") 
                  : (isArabic ? "مكالمة صوتية مباشرة 🎙️" : "Live Voice Call 🎙️")}
              </span>
            </button>
          )}

          {/* Auto Speak Toggle Button */}
          <button
            type="button"
            onClick={() => {
              setAutoSpeak(!autoSpeak);
              if (isSpeaking && "speechSynthesis" in window) {
                window.speechSynthesis.cancel();
                setIsSpeaking(false);
              }
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 border cursor-pointer ${
              autoSpeak
                ? "bg-amber-500/20 border-amber-400 text-amber-300 font-black shadow-sm"
                : "bg-slate-900 border-slate-800 text-slate-400 hover:text-white"
            }`}
            title={isArabic ? "قراءة إجابات ياقوت بصوت متواصل" : "Toggle automatic voice output"}
          >
            {autoSpeak ? <Volume2 className="w-4 h-4 text-amber-400 animate-pulse" /> : <VolumeX className="w-4 h-4 text-slate-400" />}
            <span className="hidden sm:inline">{autoSpeak ? (isArabic ? "الصوت مفعل" : "Voice On") : (isArabic ? "الصوت صامت" : "Voice Off")}</span>
          </button>

          {/* Quick Call Direct Hotline */}
          <a
            href={`tel:${CONTACT_INFO.phone}`}
            className="px-3 py-1.5 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-slate-950 font-black text-xs rounded-xl transition flex items-center gap-1 shadow-md shadow-emerald-500/20 cursor-pointer"
            title={isArabic ? "اتصال مباشر بإدارة القاعة" : "Call Hall Office"}
          >
            <Phone className="w-3.5 h-3.5 fill-current" />
            <span className="hidden sm:inline font-mono">{CONTACT_INFO.phoneFormatted}</span>
          </a>
        </div>
      </div>

      {/* Active Continuous Voice Call HUD Banner */}
      {isContinuousCall && (
        <div className="bg-gradient-to-r from-amber-950/90 via-slate-900 to-amber-950/90 border-b border-amber-500/40 p-3 sm:p-4 flex flex-col sm:flex-row items-center justify-between gap-3 shadow-xl relative z-20">
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <div className="relative shrink-0">
              <div className="w-11 h-11 rounded-2xl bg-amber-500/20 border-2 border-amber-400 p-0.5 flex items-center justify-center animate-pulse">
                <YaqoutSmilingElderMascotSvg className="w-9 h-9" />
              </div>
              <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-emerald-500 border-2 border-slate-950 rounded-full animate-ping" />
            </div>

            <div className="flex-1">
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-xs sm:text-sm text-white font-serif flex items-center gap-1.5">
                  <Radio className="w-4 h-4 text-emerald-400 animate-pulse" />
                  <span>{isArabic ? "مكالمة صوتية مباشرة بدون انقطاع مع العم ياقوت" : "Live Hands-Free Call with Uncle Yaqout"}</span>
                </span>
              </div>
              <p className="text-[11px] font-sans font-bold mt-0.5 flex items-center gap-1.5">
                {isSpeaking ? (
                  <span className="text-amber-300 flex items-center gap-1 font-bold animate-pulse">
                    <Volume2 className="w-3.5 h-3.5 text-amber-400" />
                    <span>{isArabic ? "العم ياقوت يتحدث معك الآن..." : "Uncle Yaqout is speaking..."}</span>
                  </span>
                ) : isLoading ? (
                  <span className="text-amber-200 flex items-center gap-1 font-bold">
                    <Loader2 className="w-3.5 h-3.5 animate-spin text-amber-400" />
                    <span>{isArabic ? "العم ياقوت يحلل سؤالك ويعد الرد..." : "Processing your voice query..."}</span>
                  </span>
                ) : isListening ? (
                  <span className="text-emerald-400 flex items-center gap-1 font-bold animate-pulse">
                    <Mic className="w-3.5 h-3.5 text-emerald-300" />
                    <span>{isArabic ? "العم ياقوت يستمع إليك... اتكلم الآن بدون انقطاع" : "Uncle Yaqout is listening... Speak now"}</span>
                  </span>
                ) : isMuted ? (
                  <span className="text-red-400 flex items-center gap-1 font-bold">
                    <MicOff className="w-3.5 h-3.5" />
                    <span>{isArabic ? "المايك المكتوم (اضغط إلغاء الكتم للتحدث)" : "Microphone muted"}</span>
                  </span>
                ) : (
                  <span className="text-slate-400 font-bold">
                    {isArabic ? "المكالمة جاهزة للتحدث..." : "Ready to speak..."}
                  </span>
                )}
              </p>
            </div>
          </div>

          {/* Call HUD Action Controls */}
          <div className="flex items-center gap-2 shrink-0 w-full sm:w-auto justify-end">
            <button
              type="button"
              onClick={toggleMuteCall}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer border ${
                isMuted
                  ? "bg-red-500/20 border-red-500 text-red-300"
                  : "bg-slate-800 border-slate-700 text-emerald-400 hover:text-emerald-300"
              }`}
            >
              {isMuted ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
              <span>{isMuted ? (isArabic ? "إلغاء الكتم" : "Unmute") : (isArabic ? "كتم المايك" : "Mute")}</span>
            </button>

            <button
              type="button"
              onClick={stopContinuousCall}
              className="px-3.5 py-1.5 bg-red-600 hover:bg-red-500 text-white font-extrabold text-xs rounded-xl transition flex items-center gap-1.5 shadow-md shadow-red-600/30 cursor-pointer"
            >
              <PhoneOff className="w-4 h-4" />
              <span>{isArabic ? "إنهاء المكالمة" : "End Call"}</span>
            </button>
          </div>
        </div>
      )}

      {/* Messages Scroll Area */}
      <div 
        ref={chatScrollContainerRef}
        className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4 bg-slate-950/80 scrollbar-thin scrollbar-thumb-amber-500/40 min-h-[360px] max-h-[500px]"
      >
        <AnimatePresence initial={false}>
          {messages.map((m) => {
            const isAssis = m.role === "assistant";
            const isThisSpeaking = currentSpeakingId === m.id && isSpeaking;

            return (
              <motion.div
                key={m.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
                className={`flex gap-3 max-w-[90%] sm:max-w-[82%] ${isAssis ? "mr-auto" : "ml-auto flex-row-reverse"}`}
              >
                {/* Avatar Icon */}
                <div className={`h-9 w-9 sm:h-10 sm:w-10 rounded-2xl flex items-center justify-center shrink-0 shadow-md overflow-hidden ${
                  isAssis
                    ? "bg-slate-900 border border-amber-500/50 p-0.5"
                    : "bg-blue-600 text-white border border-blue-400 p-2"
                }`}>
                  {isAssis ? (
                    <YaqoutSmilingElderMascotSvg className="w-full h-full" />
                  ) : (
                    <User className="w-5 h-5 text-white" />
                  )}
                </div>

                {/* Content Card */}
                <div className={`p-4 rounded-3xl shadow-xl space-y-2 text-sm leading-relaxed ${
                  isAssis
                    ? "bg-slate-900 border border-slate-800 text-slate-100 rounded-tl-none"
                    : "bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-tr-none font-medium"
                }`}>
                  {/* Assistant Name Label & Voice Button */}
                  {isAssis && (
                    <div className="flex items-center justify-between border-b border-slate-800/80 pb-2 mb-1 gap-2">
                      <span className="font-extrabold text-amber-400 text-xs flex items-center gap-1 font-serif">
                        <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                        <span>العم ياقوت (مرشدك الخبير)</span>
                      </span>

                      {/* Play Speech Utterance Button */}
                      <button
                        onClick={() => speakMessage(m.content, m.id)}
                        className={`px-2.5 py-1 rounded-full text-[11px] font-bold transition flex items-center gap-1 cursor-pointer border ${
                          isThisSpeaking
                            ? "bg-amber-400 text-slate-950 border-white shadow-md animate-pulse"
                            : "bg-slate-800 border-slate-700 text-slate-300 hover:text-amber-300 hover:border-amber-400/50"
                        }`}
                        title={isArabic ? "استمع إلى الإجابة بصوت ياقوت" : "Listen to Yaqout voice"}
                      >
                        {isThisSpeaking ? (
                          <>
                            <Pause className="w-3 h-3 fill-current" />
                            <span>{isArabic ? "إيقاف الصوت" : "Stop"}</span>
                          </>
                        ) : (
                          <>
                            <Play className="w-3 h-3 fill-current text-amber-400" />
                            <span>{isArabic ? "استمع للصوت" : "Listen"}</span>
                          </>
                        )}
                      </button>
                    </div>
                  )}

                  {/* Message Text Body */}
                  <div className="whitespace-pre-line text-xs sm:text-sm">
                    {m.content}
                  </div>

                  {/* Marketing CTA Links inside assistant responses */}
                  {isAssis && (m.content.includes("0546565410") || m.content.includes("باقة") || m.content.includes("حجز")) && (
                    <div className="pt-2 border-t border-slate-800/80 flex flex-wrap items-center gap-2 mt-2">
                      <a
                        href={CONTACT_INFO.whatsapp}
                        target="_blank"
                        rel="noreferrer"
                        className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-xl transition flex items-center gap-1.5 shadow-md cursor-pointer"
                      >
                        <MessageSquare className="w-3.5 h-3.5" />
                        <span>{isArabic ? "حجز عبر الواتساب" : "Book via WhatsApp"}</span>
                      </a>
                      <a
                        href={`tel:${CONTACT_INFO.phone}`}
                        className="px-3 py-1.5 bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-black rounded-xl transition flex items-center gap-1.5 shadow-md cursor-pointer"
                      >
                        <Phone className="w-3.5 h-3.5 fill-current" />
                        <span>{isArabic ? "اتصال مباشر" : "Call Directly"}</span>
                      </a>
                    </div>
                  )}

                  {/* Timestamp */}
                  <div className={`text-[10px] font-mono mt-1 ${isAssis ? "text-slate-500" : "text-blue-100/80"}`}>
                    {m.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>

        {/* Loading Thinking Indicator */}
        {isLoading && (
          <div className="flex gap-3 max-w-[80%] mr-auto">
            <div className="p-2 h-9 w-9 rounded-2xl bg-slate-900 border border-amber-500/40 text-amber-400 flex items-center justify-center shadow-md">
              <Loader2 className="w-4 h-4 animate-spin" />
            </div>
            <div className="bg-slate-900 text-slate-300 border border-slate-800 rounded-3xl rounded-tl-none p-4 flex items-center gap-2 shadow-xl">
              <Sparkles className="w-4 h-4 text-amber-400 animate-bounce" />
              <span className="text-xs font-mono animate-pulse font-bold text-amber-300">
                {isArabic ? "ياقوت يتفكير ويحضر لك الإجابة الدقيقة..." : "Yaqout is analyzing details & preparing response..."}
              </span>
            </div>
          </div>
        )}

        {/* Error Alert Box */}
        {error && (
          <div className="p-3 bg-red-950/80 border border-red-500/50 rounded-2xl text-red-200 text-xs flex items-center gap-2 max-w-md mx-auto shadow-lg">
            <ShieldCheck className="w-4 h-4 text-red-400 shrink-0" />
            <span>{error}</span>
          </div>
        )}
      </div>

      {/* Categorized Smart Suggested Questions Navigation */}
      <div className="bg-slate-900 border-t border-slate-800 p-3 space-y-2.5">
        {/* Category Tabs */}
        <div className="flex items-center gap-1.5 w-full min-w-0 overflow-x-auto no-scrollbar pb-1 scrollbar-none text-xs whitespace-nowrap touch-pan-x">
          {(Object.keys(questionCategories) as Array<keyof typeof questionCategories>).map((key) => {
            const cat = questionCategories[key];
            const isActive = activeTab === key;
            return (
              <button
                key={key}
                onClick={() => setActiveTab(key)}
                className={`px-3 py-1.5 rounded-xl text-[11px] font-bold transition-all whitespace-nowrap cursor-pointer border ${
                  isActive
                    ? "bg-amber-500 border-amber-400 text-slate-950 font-black shadow-md shadow-amber-500/20"
                    : "bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700"
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Question Chips list for active tab */}
        <div className="flex items-center gap-1.5 w-full min-w-0 overflow-x-auto no-scrollbar py-1.5 px-0.5 touch-pan-x whitespace-nowrap scroll-smooth">
          {questionCategories[activeTab].questions.map((q, idx) => (
            <button
              key={idx}
              id={`suggested-q-${activeTab}-${idx}`}
              onClick={() => handleSendMessage(q)}
              disabled={isLoading}
              className="text-xs px-3 py-1.5 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-800 hover:border-amber-500/50 text-slate-300 hover:text-amber-300 transition duration-150 disabled:opacity-50 text-right cursor-pointer shadow-sm font-medium flex items-center gap-1.5 shrink-0 whitespace-nowrap"
            >
              <Sparkles className="w-3 h-3 text-amber-400 shrink-0" />
              <span>{q}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Input Form with Microphone & Send Button */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSendMessage(input);
        }}
        className="p-3.5 bg-slate-950 border-t border-slate-800 flex items-center gap-2"
      >
        {/* Speech Recognition Button */}
        {speechSupported && (
          <button
            type="button"
            onClick={toggleListening}
            disabled={isLoading}
            className={`p-2.5 rounded-2xl border transition duration-150 shrink-0 cursor-pointer ${
              isListening
                ? "bg-red-600 text-white border-red-400 animate-pulse shadow-lg shadow-red-500/30"
                : "bg-slate-900 border-slate-800 text-amber-400 hover:bg-slate-800 hover:border-amber-500/50"
            }`}
            title={isListening ? (isArabic ? "جاري الاستماع..." : "Listening...") : (isArabic ? "تحدث بالمايكرفون ليـاقوت" : "Speak to Yaqout")}
          >
            {isListening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
          </button>
        )}

        {/* Text Input Field */}
        <input
          id="ai-planner-input"
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={
            isListening 
              ? (isArabic ? "جاري الاستماع لصوتك... اتكلم الآن" : "Listening to your voice...")
              : (isArabic ? "اسأل ياقوت عن الأسعار، عروض 100 ضيف، أو البوفيه..." : "Ask Yaqout about 100 guest packages or buffet...")
          }
          disabled={isLoading}
          className="flex-1 bg-slate-900 border border-slate-800 focus:border-amber-500/80 focus:ring-1 focus:ring-amber-500/80 text-white placeholder-slate-500 rounded-2xl px-4 py-2.5 text-xs sm:text-sm outline-none transition duration-150 font-sans"
        />

        {/* Send Button */}
        <button
          id="ai-planner-submit"
          type="submit"
          disabled={!input.trim() || isLoading}
          className="p-2.5 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 disabled:opacity-40 transition duration-150 shrink-0 cursor-pointer font-black shadow-md shadow-amber-500/20"
        >
          <Send className={`w-4 h-4 stroke-[2.5] ${isArabic ? "rotate-180" : ""}`} />
        </button>
      </form>
    </div>
  );
}
