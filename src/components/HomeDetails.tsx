import React, { useState } from "react";
import { CONTACT_INFO } from "../data";
import { Star, ShieldCheck, Award, Clock, Play, Video, Sparkles, ExternalLink, Calendar, PhoneCall, Maximize2, X, Volume2, VolumeX, RotateCcw } from "lucide-react";
import SmartFAQ from "./SmartFAQ";
import TestimonialsSection from "./TestimonialsSection";
import Gallery from "./Gallery";

interface HomeDetailsProps {
 isArabic: boolean;
 onNavigate: (page: string) => void;
}

export default function HomeDetails({ isArabic, onNavigate }: HomeDetailsProps) {
 const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
 const [isMuted, setIsMuted] = useState(true);
 const [useDriveIframe, setUseDriveIframe] = useState(false);
  const [videoKey, setVideoKey] = useState(0);
  const videoRef = React.useRef<HTMLVideoElement>(null);

  // Automatic infinite replay loop fallback
  React.useEffect(() => {
    const timer = setInterval(() => {
      setVideoKey((prev) => prev + 1);
    }, 30000); // Auto refresh video frame every 30s to ensure non-stop continuous loop
    return () => clearInterval(timer);
  }, []);

 const videoDriveId = "1G2ldt-iJQDCBX4dIsyG86eh2FmIHzTqc";
 const videoStreamUrl = `https://drive.google.com/uc?export=download&id=${videoDriveId}`;
 const videoPreviewUrl = `https://drive.google.com/file/d/${videoDriveId}/preview?autoplay=1&rm=minimal`;
 const videoDirectLink = `https://drive.google.com/file/d/${videoDriveId}/view?usp=sharing`;

 return (
 <div className="space-y-16 py-4 animate-fadeIn" style={{ direction: isArabic ? "rtl" : "ltr" }}>
 
 {/* VIP FEATURED VIDEO SHOWCASE SECTION (Top Landing) */}
 <section className="relative rounded-2xl sm:rounded-3xl overflow-hidden bg-white border border-blue-100 text-slate-900 p-4 sm:p-6 md:p-10 shadow-xl shadow-blue-900/5">
 {/* Subtle Background Glows */}
 <div className="absolute -top-24 -right-24 w-96 h-96 bg-blue-50/80 rounded-full blur-3xl pointer-events-none"></div>
 <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-sky-50/80 rounded-full blur-3xl pointer-events-none"></div>

 <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center">
 
 {/* Left / Text Content & Quick CTAs */}
 <div className="lg:col-span-6 space-y-4 sm:space-y-6">
 <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-50 border border-blue-200 text-blue-700 rounded-full text-[11px] sm:text-xs font-mono font-bold tracking-wider shadow-2xs">
 <Sparkles className="w-3.5 h-3.5 text-blue-600 animate-pulse" />
 <span>{isArabic ? " جولة فيديو استعراضية حية HD" : " VIP LIVE HD VIDEO TOUR"}</span>
 </div>

 <div className="space-y-2 sm:space-y-3">
 <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-black font-serif leading-tight text-slate-900">
 {isArabic ? "استعرض الفخامة والتنسيقات بالصوت والصورة" : "Experience Elegance in Full HD Video"}
 </h2>
 <p className="text-slate-600 text-xs md:text-sm leading-relaxed">
 {isArabic 
 ? "جولة تصويرية حية داخل قاعة الياقوت بجدة. استمتع بمشاهدة الكوشة الفاخرة، الممر المضيء، والطاولات المنسقة عن قرب بدقة عالية."
 : "Enjoy a live video walkthrough inside Al-Yaqout Hall & Villa. Explore the luxury stage, lighting, aisle, and elegant setups up close."}
 </p>
 </div>

 {/* CTAs */}
 <div className="pt-1">
 <button
 onClick={() => onNavigate("booking")}
 className="w-full sm:w-auto py-2.5 px-5 bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs rounded-xl sm:rounded-2xl transition flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-blue-600/20 active:scale-95"
 >
 <Calendar className="w-4 h-4 text-white" />
 <span>{isArabic ? "حجز موعد زيارة ومعاينة القاعة" : "Book Live Visit"}</span>
 </button>
 </div>
 </div>

 {/* Right / Luxury Mobile / Reel Video Frame */}
 <div className="lg:col-span-6 flex flex-col items-center justify-center">
 
 {/* Status Header above video */}
 <div className="mb-2.5 flex items-center gap-2 px-3 py-1 bg-blue-50 border border-blue-200 rounded-full shadow-2xs">
 <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
 <span className="text-[10px] sm:text-[11px] font-mono font-bold text-blue-700">
 {isArabic ? "فيديو الياقوت HD - جولة مصورة حية" : "Al-Yaqout HD Video Tour"}
 </span>
 </div>

 {/* Smartphone / Vertical Frame Container */}
 <div className="relative w-full max-w-[270px] sm:max-w-[320px] aspect-[9/16] rounded-[2rem] sm:rounded-[2.5rem] p-2.5 sm:p-3 bg-gradient-to-b from-slate-800 via-slate-900 to-black border-4 border-slate-700/80 shadow-[0_0_40px_rgba(37,99,235,0.3)] ring-2 ring-blue-500/40 group overflow-hidden">
 
 {/* Phone Camera Notch Pill */}
 <div className="absolute top-4 left-1/2 -translate-x-1/2 w-28 h-4 bg-black rounded-full z-30 border border-slate-800 flex items-center justify-center">
 <div className="w-2.5 h-2.5 rounded-full bg-slate-900 border border-slate-700"></div>
 </div>

 {/* Video Player Frame */}
 <div className="w-full h-full rounded-[1.8rem] overflow-hidden bg-black relative border border-slate-800 flex items-center justify-center">
 <video
      src={`/api/video-stream/${videoDriveId}`}
      autoPlay
      loop
      muted
      playsInline
      controls
      onEnded={(e) => {
        e.currentTarget.currentTime = 0;
        e.currentTarget.play().catch(() => {});
      }}
      className="w-full h-full border-0 rounded-2xl object-cover"
    />
 </div>

 </div>

 <p className="text-[10px] text-slate-400 mt-3 text-center">
 {isArabic ? "تصفح فيديو الجولة الحية مباشرة عبر المشغل التفاعلي اعلاه." : "Watch the live video walkthrough directly in the interactive frame above."}
 </p>
 </div>

 </div>
 </section>

 {/* FULLSCREEN VIDEO MODAL */}
 {isVideoModalOpen && (
 <div className="fixed inset-0 bg-black/95 backdrop-blur-xl z-50 flex items-center justify-center p-2 sm:p-6">
 <div className="relative w-full max-w-4xl bg-slate-950 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl">
 <div className="p-4 bg-slate-900 border-b border-slate-800 flex items-center justify-between text-white">
 <div className="flex items-center gap-2">
 <Video className="w-5 h-5 text-blue-400" />
 <h4 className="font-bold text-sm">
 {isArabic ? "الجولة المصورة الفاخرة - قاعة الياقوت بجدة" : "Al-Yaqout Full HD Video Showcase"}
 </h4>
 </div>

 <button
 onClick={() => setIsVideoModalOpen(false)}
 className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-full transition cursor-pointer"
 >
 <X className="w-6 h-6" />
 </button>
 </div>

 <div className="p-4 bg-black flex justify-center items-center min-h-[480px] max-h-[80vh]">
 <div className="w-full max-w-[400px] aspect-[9/16] max-h-[72vh] rounded-2xl overflow-hidden border border-blue-500/30 shadow-2xl">
 <video
      src={`/api/video-stream/${videoDriveId}`}
      autoPlay
      loop
      muted
      playsInline
      controls
      onEnded={(e) => {
        e.currentTarget.currentTime = 0;
        e.currentTarget.play().catch(() => {});
      }}
      className="w-full h-full border-0 rounded-2xl object-cover"
    />
 </div>
 </div>

 <div className="p-4 bg-slate-900/90 flex flex-wrap justify-between items-center gap-3 text-xs text-slate-300">
 <span className="flex items-center gap-1.5">
 <Sparkles className="w-4 h-4 text-blue-400" />
 {isArabic ? "تتيح لك الشاشة الكاملة الاستمتاع بكافة التفاصيل ودقة التصوير العالية." : "Fullscreen mode offers highest visual clarity."}
 </span>
 <a
 href={videoDirectLink}
 target="_blank"
 rel="noreferrer"
 className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl transition flex items-center gap-1.5 shadow"
 >
 <ExternalLink className="w-3.5 h-3.5" />
 <span>{isArabic ? "فتح في Google Drive" : "View on Google Drive"}</span>
 </a>
 </div>
 </div>
 </div>
 )}

 {/* Visual Filterable Gallery Section */}
 <section className="space-y-6">
 <Gallery isArabic={isArabic} />
 </section>

 {/* NEW: Certified Technical Specifications & Venue Blueprint */}
 <section className="bg-slate-50 border border-slate-200 rounded-3xl p-6 md:p-8 space-y-6">
 <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200/60 pb-5">
 <div className="space-y-1">
 <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-blue-50 text-blue-600 border border-blue-150 rounded-full text-[10px] font-bold font-mono tracking-wider uppercase">
 {isArabic ? "المواصفات الهندسية والتقنية" : "ENGINEERING & TECH SPECIFICATIONS"}
 </span>
 <h3 className="text-lg md:text-xl font-bold text-slate-900 font-sans">
 {isArabic ? "دليل التجهيزات والمواصفات المعتمدة للمرفق" : "Certified Venue Blueprint & Tech Specifications"}
 </h3>
 <p className="text-xs text-slate-500">
 {isArabic 
 ? "بيانات هندسية وتفاصيل تشغيلية دقيقة توفر لك الثقة والراحة التامة أثناء التخطيط لمناسبتك"
 : "Precise operational stats and spatial dimensions to ensure perfect planning for your guests"}
 </p>
 </div>
 <span className="text-[11px] text-slate-400 font-mono italic">
 {isArabic ? "مُحدّث لعام ٢٠٢٦" : "Updated for 2026"}
 </span>
 </div>

 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
 {/* Box 1: Spatial Dimensions */}
 <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3 shadow-sm">
 <span className="text-xs font-bold text-blue-600 block border-b border-slate-100 pb-2">
 {isArabic ? " المساحات والطاقة الاستيعابية" : " Spatial & Area Capacities"}
 </span>
 <ul className="space-y-2 text-xs text-slate-600">
 <li className="flex justify-between">
 <span className="text-slate-400">{isArabic ? "القاعة الداخلية الرئيسية:" : "Main Indoor Hall:"}</span>
 <span className="font-bold text-slate-800">120 {isArabic ? "متر مربع" : "SQM"}</span>
 </li>
 <li className="flex justify-between">
 <span className="text-slate-400">{isArabic ? "المسطحات والحدائق الخارجية:" : "Outdoor Green Lawns:"}</span>
 <span className="font-bold text-slate-800">300 {isArabic ? "متر مربع" : "SQM"}</span>
 </li>
 <li className="flex justify-between">
 <span className="text-slate-400">{isArabic ? "السعة التشغيلية المثالية:" : "Sweet-spot Capacity:"}</span>
 <span className="font-bold text-blue-600">50 - 80 {isArabic ? "ضيف" : "guests"}</span>
 </li>
 <li className="flex justify-between">
 <span className="text-slate-400">{isArabic ? "أقصى سعة للمقاعد:" : "Max Seating Capacity:"}</span>
 <span className="font-bold text-slate-800">120 {isArabic ? "كرسي" : "chairs"}</span>
 </li>
 </ul>
 </div>

 {/* Box 2: Mechanical & AC */}
 <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3 shadow-sm">
 <span className="text-xs font-bold text-blue-600 block border-b border-slate-100 pb-2">
 {isArabic ? " التكييف وميكانيكا الهواء" : " Air Conditioning & Fresh Air"}
 </span>
 <ul className="space-y-2 text-xs text-slate-600">
 <li className="flex justify-between">
 <span className="text-slate-400">{isArabic ? "نظام التكييف الداخلي:" : "AC System Type:"}</span>
 <span className="font-bold text-slate-800">{isArabic ? "مركزي دكت مخفي (Carrier)" : "Ducted Central (Carrier)"}</span>
 </li>
 <li className="flex justify-between">
 <span className="text-slate-400">{isArabic ? "القدرة التبريدية الإجمالية:" : "Total Cooling Power:"}</span>
 <span className="font-bold text-slate-800">30 {isArabic ? "طن تبريد" : "Tons"}</span>
 </li>
 <li className="flex justify-between">
 <span className="text-slate-400">{isArabic ? "فتحات سحب الهواء النقي:" : "Fresh Air Intake:"}</span>
 <span className="font-bold text-emerald-600">{isArabic ? "متاح بالكامل (تجديد هواء)" : "100% Active Ventilation"}</span>
 </li>
 <li className="flex justify-between">
 <span className="text-slate-400">{isArabic ? "وقت تبريد القاعة الكامل:" : "Full Chill down Time:"}</span>
 <span className="font-bold text-slate-800">15 {isArabic ? "دقيقة فقط" : "Mins"}</span>
 </li>
 </ul>
 </div>

 {/* Box 3: Power & Generator */}
 <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3 shadow-sm">
 <span className="text-xs font-bold text-blue-600 block border-b border-slate-100 pb-2">
 {isArabic ? " الكهرباء والمولد الاحتياطي" : " Electrical & Standby Power"}
 </span>
 <ul className="space-y-2 text-xs text-slate-600">
 <li className="flex justify-between">
 <span className="text-slate-400">{isArabic ? "الجهد والكهرباء المتاحة:" : "Voltage & Supply:"}</span>
 <span className="font-bold text-slate-800">220V • {isArabic ? "ثنائي الطور" : "Dual-Phase"}</span>
 </li>
 <li className="flex justify-between">
 <span className="text-slate-400">{isArabic ? "المولد الاحتياطي الطارئ:" : "Emergency Standby Generator:"}</span>
 <span className="font-bold text-emerald-600">{isArabic ? "كاتم صوت صامت تلقائي" : "Auto Silent Backup"}</span>
 </li>
 <li className="flex justify-between">
 <span className="text-slate-400">{isArabic ? "نظام توزيع الإضاءة:" : "Lighting Control:"}</span>
 <span className="font-bold text-slate-800">DMX {isArabic ? "ذكي متعدد القنوات" : "Multi-channel Dimming"}</span>
 </li>
 <li className="flex justify-between">
 <span className="text-slate-400">{isArabic ? "قدرة تحمل الأحمال الإضافية:" : "Extra Load Capacity:"}</span>
 <span className="font-bold text-slate-800">150 Amp {isArabic ? "كحد أقصى" : "Max"}</span>
 </li>
 </ul>
 </div>

 {/* Box 4: Audio-Visual technology */}
 <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3 shadow-sm">
 <span className="text-xs font-bold text-blue-600 block border-b border-slate-100 pb-2">
 {isArabic ? " التكنولوجيا السمعية والبصرية" : " Audio-Visual Infrastructure"}
 </span>
 <ul className="space-y-2 text-xs text-slate-600">
 <li className="flex justify-between">
 <span className="text-slate-400">{isArabic ? "العلامة التجارية للصوتيات:" : "Sound System Brand:"}</span>
 <span className="font-bold text-slate-800">Yamaha / Electro-Voice</span>
 </li>
 <li className="flex justify-between">
 <span className="text-slate-400">{isArabic ? "توزيع السماعات السقفية:" : "Speaker Distribution:"}</span>
 <span className="font-bold text-slate-800">8 {isArabic ? "سماعات محيطية متوزعة" : "Surround Speakers"}</span>
 </li>
 <li className="flex justify-between">
 <span className="text-slate-400">{isArabic ? "أجهزة المؤثرات المشمولة:" : "Included Special Effects:"}</span>
 <span className="font-bold text-slate-800">{isArabic ? "بخار مائي، ليزر، كشاف زفة" : "Water fog, Lasers, Spotlight"}</span>
 </li>
 <li className="flex justify-between">
 <span className="text-slate-400">{isArabic ? "نظام تشغيل وإدارة الدي جي:" : "DJ Console Mixer:"}</span>
 <span className="font-bold text-blue-600">Pioneer DJ {isArabic ? "احترافي مدمج" : "Console Pro"}</span>
 </li>
 </ul>
 </div>

 {/* Box 5: Parking & Access */}
 <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3 shadow-sm">
 <span className="text-xs font-bold text-blue-600 block border-b border-slate-100 pb-2">
 {isArabic ? " مواقف السيارات وسهولة الوصول" : " Parking & Accessibility"}
 </span>
 <ul className="space-y-2 text-xs text-slate-600">
 <li className="flex justify-between">
 <span className="text-slate-400">{isArabic ? "مواقف السيارات المؤمنة:" : "Private Secured Parking:"}</span>
 <span className="font-bold text-slate-800">40+ {isArabic ? "موقف مخصص" : "dedicated spots"}</span>
 </li>
 <li className="flex justify-between">
 <span className="text-slate-400">{isArabic ? "سهولة وصول كبار السن:" : "Elder & Wheelchair Access:"}</span>
 <span className="font-bold text-emerald-600">{isArabic ? "ممرات مخصصة بدون درجات" : "Step-free ramps & level"}</span>
 </li>
 <li className="flex justify-between">
 <span className="text-slate-400">{isArabic ? "عرض بوابات الدخول:" : "Entrance Gate Width:"}</span>
 <span className="font-bold text-slate-800">2.4 {isArabic ? "متر (سهل لدخول الفساتين)" : "meters (Wide-Dress flow)"}</span>
 </li>
 <li className="flex justify-between">
 <span className="text-slate-400">{isArabic ? "نظام الأمن والحراسة:" : "Security Presence:"}</span>
 <span className="font-bold text-slate-800">{isArabic ? "حارس خارجي + حارسة بوابة" : "Gate Guard + Abaya Hostess"}</span>
 </li>
 </ul>
 </div>

 {/* Box 6: Licensing & Safety */}
 <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3 shadow-sm">
 <span className="text-xs font-bold text-blue-600 block border-b border-slate-100 pb-2">
 {isArabic ? " التراخيص والسلامة العامة" : " Health, Safety & Licensing"}
 </span>
 <ul className="space-y-2 text-xs text-slate-600">
 <li className="flex justify-between">
 <span className="text-slate-400">{isArabic ? "التراخيص البلدية الرسمية:" : "Municipal & Govt Licenses:"}</span>
 <span className="font-bold text-emerald-600">{isArabic ? "مرخص بالكامل ونظامي" : "100% Fully Licensed"}</span>
 </li>
 <li className="flex justify-between">
 <span className="text-slate-400">{isArabic ? "أنظمة مكافحة الحريق:" : "Fire Suppression Systems:"}</span>
 <span className="font-bold text-slate-800">{isArabic ? "كواشف دخان ورذاذ تلقائي" : "Smoke detectors & sprayers"}</span>
 </li>
 <li className="flex justify-between">
 <span className="text-slate-400">{isArabic ? "صندوق الإسعافات الأولية:" : "First-Aid Equipment:"}</span>
 <span className="font-bold text-slate-800">{isArabic ? "متوفر ومحدث باستمرار" : "On-site and fully stocked"}</span>
 </li>
 <li className="flex justify-between">
 <span className="text-slate-400">{isArabic ? "كاميرات المراقبة الخارجية:" : "Exterior CCTV Monitoring:"}</span>
 <span className="font-bold text-slate-800">{isArabic ? "تغطية ٢٤ ساعة للمواقف والمحيط" : "24/7 parking lot coverage"}</span>
 </li>
 </ul>
 </div>
 </div>
 </section>

 {/* NEW: All-Inclusive Platinum Care Checklist */}
 <section className="space-y-6">
 <div className="text-center space-y-2">
 <span className="text-xs font-mono text-blue-600 font-bold uppercase tracking-widest">
 {isArabic ? "ضمان الضيافة المتكاملة" : "ALL-INCLUSIVE PLATINUM CARE"}
 </span>
 <h3 className="text-2xl font-bold font-serif text-slate-900">
 {isArabic ? "الخدمات المشمولة تلقائياً في كل حجز" : "Our Default Standard: Included on Every Booking"}
 </h3>
 <p className="text-xs text-slate-500 max-w-xl mx-auto">
 {isArabic 
 ? "تفاصيل صغيرة ولكنها تصنع الفرق! نلتزم بتقديم هذه الخدمات تلقائياً لضمان نجاح الحفل دون تكاليف خفية."
 : "Small details make the biggest difference. Here is our list of standard services included free in every plan."}
 </p>
 </div>

 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
 {/* Checklist 1: Preparation */}
 <div className="bg-white border border-slate-200/80 rounded-2xl p-5 space-y-3">
 <span className="text-xs font-black text-slate-900 block border-b border-slate-100 pb-2">
 {isArabic ? " التعقيم والتحضير الفندقي" : " Hotel-Standard Hygiene"}
 </span>
 <ul className="space-y-2.5 text-xs text-slate-600">
 <li className="flex items-start gap-2">
 <span className="text-emerald-500 font-bold"></span>
 <span>{isArabic ? "غسيل وتعقيم الكنب والأقمشة بالكامل قبل الحفل" : "Full dry-cleaning and vacuum of all sofas before doors open"}</span>
 </li>
 <li className="flex items-start gap-2">
 <span className="text-emerald-500 font-bold"></span>
 <span>{isArabic ? "كي مفارش الطاولات بالبخار لتبدو منسقة" : "Professional steam-ironing of table covers on site"}</span>
 </li>
 <li className="flex items-start gap-2">
 <span className="text-emerald-500 font-bold"></span>
 <span>{isArabic ? "توزيع مناديل الطاولات الفاخرة والمعطرات" : "Placing boutique linen napkins & room diffusers"}</span>
 </li>
 </ul>
 </div>

 {/* Checklist 2: Welcoming */}
 <div className="bg-white border border-slate-200/80 rounded-2xl p-5 space-y-3">
 <span className="text-xs font-black text-slate-900 block border-b border-slate-100 pb-2">
 {isArabic ? " استقبال وترحيب يليق بضيوفكم" : " Honorable Welcomings"}
 </span>
 <ul className="space-y-2.5 text-xs text-slate-600">
 <li className="flex items-start gap-2">
 <span className="text-emerald-500 font-bold"></span>
 <span>{isArabic ? "لوحة ترحيب زجاجية أنيقة تحمل اسم صاحب الحفل" : "Easel welcome glass sign personalized with your family name"}</span>
 </li>
 <li className="flex items-start gap-2">
 <span className="text-emerald-500 font-bold"></span>
 <span>{isArabic ? "رذاذ تبريد ورذاذ عطري بمحيط مدخل الاستراحة" : "Chilled aromatic water mist sprays operating at the garden gate"}</span>
 </li>
 <li className="flex items-start gap-2">
 <span className="text-emerald-500 font-bold"></span>
 <span>{isArabic ? "حامل استقبال العبايات والمعاطف ببطاقات أرقام" : "A designated numbered coat check and abaya rack"}</span>
 </li>
 </ul>
 </div>

 {/* Checklist 3: Staffing */}
 <div className="bg-white border border-slate-200/80 rounded-2xl p-5 space-y-3">
 <span className="text-xs font-black text-slate-900 block border-b border-slate-100 pb-2">
 {isArabic ? " فريق تشغيل نسائي محترف" : " Professional Female Staff"}
 </span>
 <ul className="space-y-2.5 text-xs text-slate-600">
 <li className="flex items-start gap-2">
 <span className="text-emerald-500 font-bold"></span>
 <span>{isArabic ? "مشرفة قاعة خبيرة للتنسيق والتحكم بالصوت والإضاءة" : "Dedicated on-site host supervisor managing DJ & light desk"}</span>
 </li>
 <li className="flex items-start gap-2">
 <span className="text-emerald-500 font-bold"></span>
 <span>{isArabic ? "عاملات مباشرة بزي موحد أنيق لتقديم القهوة والشاي" : "Chic uniformed female servers pouring Arabic coffee & hot tea"}</span>
 </li>
 <li className="flex items-start gap-2">
 <span className="text-emerald-500 font-bold"></span>
 <span>{isArabic ? "موظفة عبايات مخصصة لحفظ متعلقات السيدات بأمان" : "Dedicated abaya room receptionist ensuring privacy"}</span>
 </li>
 </ul>
 </div>

 {/* Checklist 4: Technology & FX */}
 <div className="bg-white border border-slate-200/80 rounded-2xl p-5 space-y-3">
 <span className="text-xs font-black text-slate-900 block border-b border-slate-100 pb-2">
 {isArabic ? " المؤثرات المسرحية الخاصة" : " Theatrical Stage Effects"}
 </span>
 <ul className="space-y-2.5 text-xs text-slate-600">
 <li className="flex items-start gap-2">
 <span className="text-emerald-500 font-bold"></span>
 <span>{isArabic ? "كشاف زفة العروسة المسلط باللون الأبيض الثلجي" : "Stunning follow spotlight for the grand entrance"}</span>
 </li>
 <li className="flex items-start gap-2">
 <span className="text-emerald-500 font-bold"></span>
 <span>{isArabic ? "جهاز ضباب ثقيل بارد يخلق تأثيراً ساحراً على الممر" : "Dense heavy-fog machine creating cloud walkway effects"}</span>
 </li>
 <li className="flex items-start gap-2">
 <span className="text-emerald-500 font-bold"></span>
 <span>{isArabic ? "تبخير مستمر للغرف والمجلس بمباخر العود الكمبودي" : "Periodic room steaming and authentic Cambodian oud incense"}</span>
 </li>
 </ul>
 </div>
 </div>
 </section>

 {/* Reviews & Testimonials section */}
 <section className="space-y-6">
 <div className="text-center space-y-2">
 <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-50 border border-blue-200 text-blue-600 rounded-full text-xs font-bold mx-auto">
 <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
 <span>5.0 / 5.0 • {isArabic ? "تقييمات مذهلة" : "Perfect Guest Ratings"}</span>
 </div>
 <h3 className="text-xl md:text-2xl font-bold font-serif text-slate-900">
 {isArabic ? "آراء وتجارب عملائنا الكرام" : "Words from Al-Yaqout Hosts"}
 </h3>
 <p className="text-xs text-slate-500 max-w-xl mx-auto">
 {isArabic 
 ? "نسعى دوماً لتقديم أعلى جودة لضيوفنا وتوفير الخصوصية الفندقية. اقرأ التقييمات وشاركنا تجربتك الخاصة."
 : "We strive to deliver flawless perfection. Read reviews from host families or post your own experience."}
 </p>
 </div>

 <TestimonialsSection isArabic={isArabic} onNavigate={onNavigate} />
 </section>

 {/* Structured FAQ Section */}
 <section className="space-y-6">
 <div className="text-center space-y-2">
 <span className="text-xs font-mono text-blue-600 font-bold uppercase tracking-widest">
 {isArabic ? "الأسئلة الشائعة والمساعدة" : "HAVE QUESTIONS?"}
 </span>
 <h3 className="text-2xl md:text-3xl font-bold font-serif text-slate-900">
 {isArabic ? "كل ما تود معرفته عن خدماتنا" : "Frequently Answered Inquiries"}
 </h3>
 <p className="text-xs md:text-sm text-slate-500 max-w-xl mx-auto">
 {isArabic 
 ? "إجابات تفاعلية ذكية لجميع الاستفسارات المتعلقة بمواقف السيارات، سياسات الحجز، ومرافق القاعة الفاخرة."
 : "Bespoke, dynamic answers regarding parking facilities, financial/booking policies, and luxury venue amenities."}
 </p>
 </div>

 <div className="max-w-5xl mx-auto">
 <SmartFAQ isArabic={isArabic} />
 </div>
 </section>

 <section className="bg-gradient-to-b from-blue-500/5 via-transparent to-transparent border border-blue-200 rounded-3xl p-8 flex flex-col md:flex-row items-center justify-around gap-6 text-center md:text-right shadow-sm">
 <div className="flex items-center gap-4">
 <div className="w-12 h-12 bg-blue-50 text-blue-600 border border-blue-100 rounded-2xl flex items-center justify-center shrink-0">
 <ShieldCheck className="w-6 h-6" />
 </div>
 <div>
 <h4 className="font-bold text-sm text-slate-900">
 {isArabic ? "ضمان الخصوصية والراحة" : "Privacy & Comfort Guaranteed"}
 </h4>
 <p className="text-xs text-slate-500 mt-1">
 {isArabic ? "بوابة نسائية معزولة بالكامل مع حراسة أمنية وإشراف عالي." : "Fully isolated private entrance with strict professional gate guards."}
 </p>
 </div>
 </div>

 <div className="flex items-center gap-4">
 <div className="w-12 h-12 bg-blue-50 text-blue-600 border border-blue-100 rounded-2xl flex items-center justify-center shrink-0">
 <Award className="w-6 h-6" />
 </div>
 <div>
 <h4 className="font-bold text-sm text-slate-900">
 {isArabic ? "عقد رسمي معتمد" : "Certified Formal Agreement"}
 </h4>
 <p className="text-xs text-slate-500 mt-1">
 {isArabic ? "نحفظ حقوقك بالكامل من خلال عقد رسمي يضمن كافة البنود والتفاصيل." : "Your rights are legally guaranteed via detailed official event contracts."}
 </p>
 </div>
 </div>

 <div className="flex items-center gap-4">
 <div className="w-12 h-12 bg-blue-50 text-blue-600 border border-blue-100 rounded-2xl flex items-center justify-center shrink-0">
 <Clock className="w-6 h-6" />
 </div>
 <div>
 <h4 className="font-bold text-sm text-slate-900">
 {isArabic ? "مرونة كاملة في التعديل" : "Flexible Date Policy"}
 </h4>
 <p className="text-xs text-slate-500 mt-1">
 {isArabic ? "إمكانية تعديل تاريخ المناسبة مجاناً قبل الموعد بـ 14 يوماً." : "Modify event date free of charge up to 14 days prior to schedule."}
 </p>
 </div>
 </div>
 </section>
 </div>
 );
}
