import React, { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
 Sparkles,
 Maximize2,
 Eye,
 Camera,
 Utensils,
 Building2,
 PartyPopper,
 Palette,
 Trees,
 X,
 ChevronLeft,
 ChevronRight,
 Play,
 Grid,
 LayoutGrid,
 MessageCircle,
 Share2,
 Check,
 Zap,
 Layers,
 Video,
 Volume2,
 VolumeX,
 ExternalLink
} from "lucide-react";
import { GALLERY_ITEMS, CONTACT_INFO } from "../data";
import { GalleryItem } from "../types";
import ZoomableImage from "./ZoomableImage";

interface MasonryGalleryProps {
 isArabic: boolean;
 onNavigate?: (pageId: string) => void;
}

// Enhanced photo collection with explicit categories and aspect ratios
export const EXTENDED_GALLERY_ITEMS: (GalleryItem & { aspectClass: string; categoryTagAr: string; categoryTagEn: string; isVideo?: boolean })[] = [
  {
    id: 201,
    title: "ممر المرايا المضيء الممتد وكشاف الزفة لعروس أسطورية",
    titleEn: "Illuminated Mirror Walkway & Bridal Procession Spotlight",
    image: "https://lh3.googleusercontent.com/d/11QsUL4wkn-NRTA_ygmX8xc_meHStWPHC",
    category: "lighting",
    categoryTagAr: "التجهيزات المضيئة 💡",
    categoryTagEn: "Illuminated Walkway 💡",
    aspectClass: "aspect-[4/3]"
  },
  {
    id: 202,
    title: "مؤثرات الليزر والديسكولايت التفاعلية بالمسرح الرئيسي",
    titleEn: "Interactive Laser FX & Disco Stage Illumination",
    image: "https://lh3.googleusercontent.com/d/1a1xlzySf8wnkcg0oilqq43hSWBKZoCNA",
    category: "lighting",
    categoryTagAr: "التجهيزات المضيئة ⚡",
    categoryTagEn: "Laser & Stage FX ⚡",
    aspectClass: "aspect-[4/3]"
  },
  {
    id: 301,
    title: "تنسيق الطاولات الدائرية الملكية مع كراسي نابليون المذهبة",
    titleEn: "Royal Round Tables with Golden Napoleon Chairs",
    image: "https://lh3.googleusercontent.com/d/1Y3wmpg0C1XATbSZDVJTETFPZhXzFGFJ5",
    category: "tables",
    categoryTagAr: "تنسيقات الطاولات 🍽️",
    categoryTagEn: "Royal Table Setup 🍽️",
    aspectClass: "aspect-[4/3]"
  },
  {
    id: 302,
    title: "سنتربيس الشمعدانات الفضية وتنسيقات الورود الطبيعية",
    titleEn: "Silver Candlestick Centerpieces & Fresh Floral Arrangements",
    image: "https://lh3.googleusercontent.com/d/1SED2cQu6gvqI-SWjEsTotPeLbNU1DcVj",
    category: "decor",
    categoryTagAr: "الديكور والتنسيق 🕯️",
    categoryTagEn: "Floral Centerpiece 🕯️",
    aspectClass: "aspect-[4/3]"
  },
  {
    id: 102,
    title: "بوفيه الياقوت الماسي المفتوح الأسطوري",
    titleEn: "Legendary 5-Meter Open Diamond Buffet",
    image: "https://lh3.googleusercontent.com/d/1sCJeaNNxxRb1NW65fKmCjequj_O1Rl47",
    category: "buffet",
    categoryTagAr: "البوفيه المفتوح",
    categoryTagEn: "Open Buffet",
    aspectClass: "aspect-[4/3]"
  },
  {
    id: 103,
    title: "التصميم الداخلي للقاعة الذهبية والطاولات الدائرية",
    titleEn: "Golden Hall Interior & Royal Round Tables",
    image: "https://lh3.googleusercontent.com/d/1pyReoBiD3sKJSmx6A-aEpt6KACLWEmqA",
    category: "interior",
    categoryTagAr: "التصميم الداخلي",
    categoryTagEn: "Hall Interior",
    aspectClass: "aspect-[4/3]"
  },
  {
    id: 105,
    title: "المجلس الداخلي الأنيق لاستقبال كبار الشخصيات VIP",
    titleEn: "Chic Indoor Majlis & VIP Reception Suite",
    image: "https://lh3.googleusercontent.com/d/17ynaNXmwy5DrnPo1uwsvO9wMoEDe1pNW",
    category: "interior",
    categoryTagAr: "التصميم الداخلي",
    categoryTagEn: "VIP Majlis",
    aspectClass: "aspect-[4/3]"
  },
  {
    id: 106,
    title: "الحدائق الخارجية والجلسات المفتوحة بالهواء الطلق",
    titleEn: "Lush Green Outdoor Lawn & Open Air Seating",
    image: "https://lh3.googleusercontent.com/d/1u698sHYxPuQE6bAdFeCGkCaloh0-IMFn",
    category: "exterior",
    categoryTagAr: "الفيلا والحدائق",
    categoryTagEn: "Outdoor Lawns",
    aspectClass: "aspect-[4/3]"
  },
  {
    id: 107,
    title: "سخانات الطعام الساخن والمقبلات الشامية والشرقية",
    titleEn: "Gourmet Hot Chafing Dishes & Savory Appetizers",
    image: "https://lh3.googleusercontent.com/d/1zHwi4_YyA90w3Ag72FQE-wzHUPNV-gmm",
    category: "buffet",
    categoryTagAr: "البوفيه المفتوح",
    categoryTagEn: "Hot Dishes",
    aspectClass: "aspect-[4/3]"
  },
  {
    id: 109,
    title: "ضيافة القهوة العربية الفاخرة والحلويات والموالح",
    titleEn: "Royal Arabic Coffee, Eastern Sweets & Savories",
    image: "https://lh3.googleusercontent.com/d/1tFux1WBcE9m4mawxL8gKjU-aQZzuLptJ",
    category: "buffet",
    categoryTagAr: "البوفيه والضيافة",
    categoryTagEn: "Hospitality & Sweets",
    aspectClass: "aspect-[4/3]"
  },
  {
    id: 110,
    title: "إضاءة الواجهة الخارجية للفيلا والاستراحة ليلاً",
    titleEn: "Villa Night Facade Illumination & Ambiance",
    image: "https://lh3.googleusercontent.com/d/1VLCkbDSStW0ZkR76oa0Tcpkb5HI3NmpL",
    category: "exterior",
    categoryTagAr: "الفيلا والحدائق",
    categoryTagEn: "Night Facade",
    aspectClass: "aspect-[4/3]"
  },
  {
    id: 112,
    title: "مواقف السيارات الواسعة والمدخل الخاص للفيلا",
    titleEn: "Private Secure Parking Field & Villa Driveway",
    image: "https://lh3.googleusercontent.com/d/1lvk3IhW3aXuZi5DvpRmXiffErw4JMQUw",
    category: "exterior",
    categoryTagAr: "الفيلا والحدائق",
    categoryTagEn: "Parking & Gates",
    aspectClass: "aspect-[4/3]"
  },
  {
    id: 113,
    title: "أركان الديكور والنباتات الخضراء المضاءة بالليزر",
    titleEn: "Modern Accent Plants & Spotlights Decor",
    image: "https://lh3.googleusercontent.com/d/1uEbHbF-I9pu2QJkCNvHI_y-3rB-ERh5H",
    category: "decor",
    categoryTagAr: "الديكور والتنسيق",
    categoryTagEn: "Spotlight Accents",
    aspectClass: "aspect-[4/3]"
  },
  {
    id: 114,
    title: "المسرح الرئيسي ونظام الصوت الشامل والدي جي",
    titleEn: "Main Stage Sound System & Interactive DJ Setup",
    image: "https://lh3.googleusercontent.com/d/1KPdAMZFb0uo0189hM9_Nr-vH1mob2mKR",
    category: "events",
    categoryTagAr: "المناسبات والزفات",
    categoryTagEn: "Stage & Sound",
    aspectClass: "aspect-[4/3]"
  }
];

export default function MasonryGallery({ isArabic, onNavigate }: MasonryGalleryProps) {
 const [activeCategory, setActiveCategory] = useState<string>("all");
 const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
 const [denseMode, setDenseMode] = useState<boolean>(false);
 const [copiedLink, setCopiedLink] = useState<boolean>(false);
 const [isVideoMuted, setIsVideoMuted] = useState<boolean>(true);
 const [useDriveIframe, setUseDriveIframe] = useState<boolean>(false);

 // Categories config
 const categories = [
 { id: "all", nameAr: "الكل", nameEn: "All Media", icon: Grid },
 { id: "lighting", nameAr: "التجهيزات المضيئة 💡", nameEn: "Lighting Setups 💡", icon: Zap },
 { id: "tables", nameAr: "تنسيقات الطاولات 🍽️", nameEn: "Table Arrangements 🍽️", icon: Utensils },
 { id: "videos", nameAr: "الفيديوهات الحية 🎥", nameEn: "Live Videos 🎥", icon: Video },
 { id: "interior", nameAr: "التصميم الداخلي", nameEn: "Interior", icon: Building2 },
 { id: "buffet", nameAr: "البوفيه والضيافة", nameEn: "Buffet & Food", icon: Utensils },
 { id: "events", nameAr: "المناسبات والزفات", nameEn: "Events & Kosha", icon: PartyPopper },
 { id: "decor", nameAr: "الديكور والتنسيق", nameEn: "Decor & Details", icon: Palette },
 { id: "exterior", nameAr: "الفيلا والحدائق", nameEn: "Villa & Lawns", icon: Trees },
 ];

 // Filtered photos
 const filteredPhotos = useMemo(() => {
 if (activeCategory === "all") return EXTENDED_GALLERY_ITEMS;
 return EXTENDED_GALLERY_ITEMS.filter((item) => item.category === activeCategory);
 }, [activeCategory]);

 const activePhoto = lightboxIndex !== null ? filteredPhotos[lightboxIndex] : null;

 // Keyboard Navigation for Lightbox Modal
 useEffect(() => {
 const handleKeyDown = (e: KeyboardEvent) => {
 if (lightboxIndex === null) return;
 if (e.key === "Escape") {
 setLightboxIndex(null);
 } else if (e.key === "ArrowLeft") {
 setLightboxIndex((prev) => (prev !== null ? (isArabic ? (prev + 1) % filteredPhotos.length : (prev - 1 + filteredPhotos.length) % filteredPhotos.length) : null));
 } else if (e.key === "ArrowRight") {
 setLightboxIndex((prev) => (prev !== null ? (isArabic ? (prev - 1 + filteredPhotos.length) % filteredPhotos.length : (prev + 1) % filteredPhotos.length) : null));
 }
 };

 window.addEventListener("keydown", handleKeyDown);
 return () => window.removeEventListener("keydown", handleKeyDown);
 }, [lightboxIndex, filteredPhotos.length, isArabic]);

 const handleNext = (e?: React.MouseEvent) => {
 if (e) e.stopPropagation();
 if (lightboxIndex === null) return;
 setLightboxIndex((lightboxIndex + 1) % filteredPhotos.length);
 };

 const handlePrev = (e?: React.MouseEvent) => {
 if (e) e.stopPropagation();
 if (lightboxIndex === null) return;
 setLightboxIndex((lightboxIndex - 1 + filteredPhotos.length) % filteredPhotos.length);
 };

 const getWhatsAppLink = (photoTitle: string) => {
 const text = isArabic
 ? `السلام عليكم، أود الاستفسار عن تفاصيل وحجز القاعة بناءً على هذه التغطية المصورة: (${photoTitle})`
 : `Hello, I would like to inquire about booking details based on this photo preview: (${photoTitle})`;
 return `https://wa.me/966546565410?text=${encodeURIComponent(text)}`;
 };

 return (
 <section
 id="masonry-gallery-section"
 aria-label={isArabic ? "معرض الصور الشبكي الفاخر لقاعة الياقوت" : "Al-Yaqout Photo Gallery Grid"}
 className="bg-gradient-to-b from-slate-900 via-indigo-950 to-slate-950 text-white rounded-3xl p-4 sm:p-7 md:p-9 shadow-2xl border border-blue-900/60 relative overflow-hidden my-8"
 >
 {/* Background Decorative Ambient Glows */}
 <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
 <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />

 {/* Section Header */}
 <div className="relative z-10 text-center max-w-2xl mx-auto space-y-2 sm:space-y-3 mb-6">
 <div className="inline-flex items-center gap-2 px-3.5 py-1 bg-blue-900/80 border border-blue-700/80 text-blue-200 rounded-full text-[11px] sm:text-xs font-mono font-bold shadow-md">
 <Camera className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
 <span>{isArabic ? "المعرض المصور التفاعلي • Visual Storytelling" : "Interactive Venue Gallery"}</span>
 </div>

 <h3 className="text-xl sm:text-2xl md:text-3xl font-black font-serif text-white tracking-tight leading-snug">
 {isArabic ? "استكشف معالم القاعة بالصورة الحية" : "Experience Al-Yaqout Venue in High Detail"}
 </h3>

 <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans max-w-lg mx-auto">
 {isArabic
 ? "تصفح الصور والتجهيزات الواقعية بجانب بعضها بسهولة. انقر على أي صورة لفتح شاشة المعاينة الفاخرة بدقة عالية."
 : "Browse unedited photos side-by-side cleanly. Click any image for ultra-HD professional preview."}
 </p>
 </div>

 {/* Category Filter Tabs & Layout Switcher Controls */}
 <div className="relative z-10 flex flex-col sm:flex-row items-center justify-between gap-2.5 mb-6 bg-slate-950/40 p-2 sm:p-3 rounded-2xl border border-slate-800/80 w-full min-w-0">
 {/* Categories */}
 <div className="flex items-center gap-1.5 sm:gap-2 w-full min-w-0 overflow-x-auto no-scrollbar py-1 px-0.5 touch-pan-x whitespace-nowrap scroll-smooth">
 {categories.map((cat) => {
 const CatIcon = cat.icon;
 const isActive = activeCategory === cat.id;
 const count =
 cat.id === "all"
 ? EXTENDED_GALLERY_ITEMS.length
 : EXTENDED_GALLERY_ITEMS.filter((item) => item.category === cat.id).length;

 return (
 <button
 key={cat.id}
 onClick={() => setActiveCategory(cat.id)}
 className={`shrink-0 whitespace-nowrap px-2.5 sm:px-3.5 py-1.5 sm:py-2 rounded-xl text-[11px] sm:text-xs font-extrabold flex items-center gap-1.5 transition-all duration-300 cursor-pointer ${
 isActive
 ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md shadow-blue-600/30 scale-102 border border-blue-400"
 : "bg-slate-800/80 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700/80"
 }`}
 >
 <CatIcon className={`w-3 h-3 sm:w-3.5 sm:h-3.5 ${isActive ? "text-amber-300" : "text-blue-400"}`} />
 <span>{isArabic ? cat.nameAr : cat.nameEn}</span>
 <span
 className={`text-[9px] sm:text-[10px] px-1.5 py-0.2 rounded-full font-mono font-bold ${
 isActive ? "bg-white/20 text-white" : "bg-slate-900/80 text-slate-400"
 }`}
 >
 {count}
 </span>
 </button>
 );
 })}
 </div>

 {/* Dense View Toggle Button */}
 <div className="flex items-center gap-2 shrink-0">
 <button
 onClick={() => setDenseMode(!denseMode)}
 className={`px-3 py-1.5 rounded-xl text-[10px] sm:text-xs font-bold border flex items-center gap-1.5 transition cursor-pointer ${
 denseMode
 ? "bg-amber-400 text-slate-950 border-amber-300 shadow-md font-extrabold"
 : "bg-slate-800 text-slate-300 hover:text-white border-slate-700 hover:border-slate-600"
 }`}
 title={isArabic ? "تبديل وضع العرض المصغر" : "Toggle compact micro grid"}
 >
 <LayoutGrid className="w-3.5 h-3.5" />
 <span>{isArabic ? (denseMode ? "عرض قياسي (2-4)" : "عرض مصغر (3-6)") : denseMode ? "Standard Grid" : "Dense Grid"}</span>
 </button>
 </div>
 </div>

 {/* COMPACT SIDE-BY-SIDE RESPONSIVE PHOTO GRID */}
 <motion.div
 layout
 className={`relative z-10 grid gap-2.5 sm:gap-3.5 md:gap-4 ${
 denseMode
 ? "grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6"
 : "grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4"
 }`}
 >
 <AnimatePresence>
 {filteredPhotos.map((photo, idx) => (
 <motion.div
 key={photo.id}
 layout
 initial={{ opacity: 0, scale: 0.95 }}
 animate={{ opacity: 1, scale: 1 }}
 exit={{ opacity: 0, scale: 0.95 }}
 transition={{ duration: 0.25, delay: idx * 0.02 }}
 onClick={() => setLightboxIndex(idx)}
 className="relative rounded-xl sm:rounded-2xl overflow-hidden border border-slate-800 hover:border-amber-400/80 bg-slate-900 group cursor-pointer shadow-md hover:shadow-xl hover:shadow-amber-500/15 transition-all duration-300 transform hover:-translate-y-1"
 >
 {/* Compact Aspect Ratio Image/Video Container */}
 <div className="w-full aspect-[4/3] relative overflow-hidden bg-slate-950">
 
 <img
    src={photo.image}
    alt={isArabic ? photo.title : photo.titleEn}
    loading="lazy"
    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
  />

 {/* Clean Hover Overlay with Zoom Icon - No text or badges on image */}
 <div className="absolute inset-0 bg-slate-950/20 opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none flex items-center justify-center">
 <div className="p-2 sm:p-2.5 rounded-full bg-slate-900/80 text-white border border-white/20 shadow-lg backdrop-blur-sm">
 <Maximize2 className="w-4 h-4" />
 </div>
 </div>
 </div>
 </motion.div>
 ))}
 </AnimatePresence>
 </motion.div>

 {/* Bottom CTA Bar */}
 {onNavigate && (
 <div className="relative z-10 mt-8 pt-5 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-right">
 <div className="space-y-1">
 <h4 className="text-xs sm:text-sm font-bold text-white flex items-center justify-center sm:justify-start gap-2">
 <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
 <span>{isArabic ? "هل ترغب بمعاينة القاعة والفيلا على الطبيعة؟" : "Would you like an in-person tour of the venue?"}</span>
 </h4>
 <p className="text-[11px] text-slate-300">
 {isArabic
 ? "احجز زيارة ميدانية مجانية اليوم مع مشرفة القاعة واستكشف جميع التجهيزات."
 : "Schedule a free venue visit with our event supervisor and check all details in person."}
 </p>
 </div>

 <button
 onClick={() => onNavigate("booking")}
 className="px-5 py-2.5 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-slate-950 font-black text-xs rounded-xl shadow-lg shadow-amber-500/20 hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer shrink-0"
 >
 {isArabic ? "حجز زيارة ميدانية مجاناً " : "Book Venue Visit Free "}
 </button>
 </div>
 )}

 {/* LUXURIOUS FULLSCREEN LIGHTBOX MODAL WITH THUMBNAIL FILMSTRIP */}
 <AnimatePresence>
 {activePhoto && lightboxIndex !== null && (
 <motion.div
 initial={{ opacity: 0 }}
 animate={{ opacity: 1 }}
 exit={{ opacity: 0 }}
 onClick={() => setLightboxIndex(null)}
 className="fixed inset-0 z-50 bg-slate-950/95 backdrop-blur-2xl flex flex-col p-2 sm:p-5 select-none"
 >
 {/* Lightbox Header Bar */}
 <div
 onClick={(e) => e.stopPropagation()}
 className="flex items-center justify-between text-white p-2 sm:p-3 bg-slate-900/90 rounded-2xl border border-slate-800 mb-2 shrink-0 shadow-xl"
 >
 {/* Photo Title & Index Badge */}
 <div className="flex items-center gap-2.5 min-w-0 max-w-[60%] sm:max-w-[70%]">
 <span className="px-2.5 py-1 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl text-[10px] sm:text-xs font-mono font-extrabold shadow-md shrink-0">
 {lightboxIndex + 1} / {filteredPhotos.length}
 </span>

 <div className="flex flex-col min-w-0">
 <h4 className="font-black text-xs sm:text-sm md:text-base text-white truncate leading-tight">
 {isArabic ? activePhoto.title : activePhoto.titleEn}
 </h4>
 <span className="text-[10px] text-amber-300 font-bold flex items-center gap-1 mt-0.5">
 <Sparkles className="w-3 h-3 text-amber-400 inline" />
 <span>{isArabic ? activePhoto.categoryTagAr : activePhoto.categoryTagEn}</span>
 </span>
 </div>
 </div>

 {/* Top Action Buttons */}
 <div className="flex items-center gap-2 shrink-0">
 {/* Direct WhatsApp Inquiry Button */}
 <a
 href={getWhatsAppLink(isArabic ? activePhoto.title : activePhoto.titleEn)}
 target="_blank"
 rel="noopener noreferrer"
 className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold transition shadow-md"
 title={isArabic ? "استفسر عن هذه الخدمة عبر واتساب" : "Inquire via WhatsApp"}
 >
 <MessageCircle className="w-3.5 h-3.5 fill-current" />
 <span>{isArabic ? "استفسار واتساب" : "WhatsApp"}</span>
 </a>

 {/* Close Modal */}
 <button
 onClick={() => setLightboxIndex(null)}
 className="p-2 bg-slate-800 hover:bg-rose-600 rounded-xl text-slate-200 hover:text-white transition cursor-pointer border border-slate-700"
 title={isArabic ? "إغلاق (Esc)" : "Close (Esc)"}
 >
 <X className="w-5 h-5" />
 </button>
 </div>
 </div>

 {/* Lightbox Main Stage Canvas */}
 <div
 onClick={(e) => e.stopPropagation()}
 className="flex-1 w-full relative overflow-hidden flex items-center justify-center min-h-0 bg-slate-950/80 rounded-2xl border border-slate-800/80 p-2"
 >
 {/* Media Container */}
 <AnimatePresence mode="wait">
 <motion.div
 key={activePhoto.id}
 initial={{ opacity: 0, scale: 0.96 }}
 animate={{ opacity: 1, scale: 1 }}
 exit={{ opacity: 0, scale: 0.96 }}
 transition={{ duration: 0.2 }}
 className="w-full h-full flex items-center justify-center"
 >
 {activePhoto.isVideo ? (
 <div className="w-full h-full max-w-4xl flex flex-col items-center justify-center relative bg-black rounded-2xl overflow-hidden border border-slate-800 min-h-[360px]">
 <video
    src={`/api/video-stream/${activePhoto.driveId || "1G2ldt-iJQDCBX4dIsyG86eh2FmIHzTqc"}`}
    autoPlay
    loop
    playsInline
    controls
    onEnded={(e) => {
      e.currentTarget.currentTime = 0;
      e.currentTarget.play().catch(() => {});
    }}
    className="w-full h-full min-h-[360px] sm:min-h-[500px] max-h-[75vh] border-0 rounded-2xl object-cover"
  />
 <div className="absolute top-3 left-3 z-30 flex items-center gap-2">
 <a
 href={`https://drive.google.com/file/d/${activePhoto.driveId || "1G2ldt-iJQDCBX4dIsyG86eh2FmIHzTqc"}/view?usp=sharing`}
 target="_blank"
 rel="noopener noreferrer"
 className="px-3 py-1.5 bg-slate-900/90 hover:bg-slate-800 text-white rounded-xl text-xs font-bold border border-slate-700 flex items-center gap-1.5 shadow-xl"
 >
 <ExternalLink className="w-3.5 h-3.5 text-blue-400" />
 <span>{isArabic ? "فتح في Google Drive" : "Open in Drive"}</span>
 </a>
 </div>
 </div>
 ) : (
 <ZoomableImage
 src={activePhoto.image}
 alt={isArabic ? activePhoto.title : activePhoto.titleEn}
 isArabic={isArabic}
 />
 )}
 </motion.div>
 </AnimatePresence>

 {/* Prev Navigation Button */}
 <button
 onClick={handlePrev}
 className={`absolute top-1/2 -translate-y-1/2 ${
 isArabic ? "right-2 sm:right-4" : "left-2 sm:left-4"
 } p-2.5 sm:p-3.5 rounded-2xl bg-slate-900/85 hover:bg-blue-600 text-white border border-slate-700 hover:border-blue-400 shadow-2xl backdrop-blur-md transition-all hover:scale-110 cursor-pointer z-20`}
 title={isArabic ? "الصورة السابقة (السهم الأيمن)" : "Previous (Left Arrow)"}
 >
 <ChevronLeft className={`w-5 h-5 sm:w-6 sm:h-6 ${isArabic ? "rotate-180" : ""}`} />
 </button>

 {/* Next Navigation Button */}
 <button
 onClick={handleNext}
 className={`absolute top-1/2 -translate-y-1/2 ${
 isArabic ? "left-2 sm:left-4" : "right-2 sm:right-4"
 } p-2.5 sm:p-3.5 rounded-2xl bg-slate-900/85 hover:bg-blue-600 text-white border border-slate-700 hover:border-blue-400 shadow-2xl backdrop-blur-md transition-all hover:scale-110 cursor-pointer z-20`}
 title={isArabic ? "الصورة التالية (السهم الأيسر)" : "Next (Right Arrow)"}
 >
 <ChevronRight className={`w-5 h-5 sm:w-6 sm:h-6 ${isArabic ? "rotate-180" : ""}`} />
 </button>
 </div>

 {/* BOTTOM FILMSTRIP / THUMBNAIL CAROUSEL */}
 <div
 onClick={(e) => e.stopPropagation()}
 className="mt-2 bg-slate-900/90 rounded-2xl p-2 border border-slate-800 shrink-0 shadow-xl"
 >
 <div className="flex items-center gap-2 overflow-x-auto pb-1 pt-0.5 scrollbar-thin scrollbar-thumb-slate-700 scrollbar-track-transparent max-w-full">
 {filteredPhotos.map((item, thumbIdx) => {
 const isCurrent = thumbIdx === lightboxIndex;
 return (
 <button
 key={item.id}
 onClick={() => {
 setLightboxIndex(thumbIdx);
 setIsVideoMuted(true);
 setUseDriveIframe(false);
 }}
 className={`relative rounded-xl overflow-hidden shrink-0 transition-all duration-300 cursor-pointer ${
 isCurrent
 ? "w-16 sm:w-20 h-12 sm:h-14 ring-2 ring-amber-400 border-2 border-amber-300 scale-105 shadow-lg shadow-amber-500/20"
 : "w-12 sm:w-16 h-9 sm:h-12 opacity-50 hover:opacity-100 border border-slate-700"
 }`}
 >
 {item.isVideo ? (
 <div className="w-full h-full bg-slate-950 relative flex items-center justify-center">
 <img src={item.image} alt={item.title} className="w-full h-full object-cover opacity-75" />
 <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
 <Play className="w-3.5 h-3.5 text-amber-400 fill-current" />
 </div>
 </div>
 ) : (
 <img
 src={item.image}
 alt={isArabic ? item.title : item.titleEn}
 className="w-full h-full object-cover"
 />
 )}
 {isCurrent && (
 <div className="absolute inset-0 bg-amber-400/20 flex items-center justify-center">
 <Check className="w-4 h-4 text-white drop-shadow-md" />
 </div>
 )}
 </button>
 );
 })}
 </div>

 {/* Bottom Quick Help Info */}
 <div className="flex items-center justify-between text-[10px] text-slate-400 font-medium px-1 mt-1">
 <span className="flex items-center gap-1 text-slate-300">
 <Zap className="w-3 h-3 text-amber-400" />
 {isArabic
 ? "يمكنك استخدام أسهم الكيبورد ⬅ أو النقر على شريط الصور السفلية للتنقل السريع"
 : "Use keyboard arrows ⬅ or click thumbnails below for quick browsing"}
 </span>

 <a
 href={getWhatsAppLink(isArabic ? activePhoto.title : activePhoto.titleEn)}
 target="_blank"
 rel="noopener noreferrer"
 className="sm:hidden text-emerald-400 font-bold underline"
 >
 {isArabic ? "استفسار واتساب" : "Inquire WhatsApp"}
 </a>
 </div>
 </div>
 </motion.div>
 )}
 </AnimatePresence>
 </section>
 );
}

