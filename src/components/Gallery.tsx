import React, { useState } from "react";
import { GALLERY_ITEMS } from "../data";
import { getImageSrcSet } from "../utils/imageUtils";
import { Sparkles, Award, Utensils, Coffee, Maximize2, Play, Eye, ExternalLink, X, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import InteractiveTextDetails from "./InteractiveTextDetails";
import ZoomableImage from "./ZoomableImage";
import { GalleryItem } from "../types";

interface GalleryProps {
 isArabic: boolean;
}

export default function Gallery({ isArabic }: GalleryProps) {
 const [galleryItems, setGalleryItems] = useState<GalleryItem[]>(() => {
    localStorage.removeItem("alyoqut_gallery"); // Reset legacy cache with duplicates
    return GALLERY_ITEMS;
 const saved = localStorage.getItem("alyoqut_gallery");
 if (!saved) return GALLERY_ITEMS;
 try {
 const parsed: GalleryItem[] = JSON.parse(saved);
 const missingDefaults = GALLERY_ITEMS.filter(
 def => !parsed.some(item => item.id === def.id || (def.driveId && item.image?.includes(def.driveId)))
 );
 if (missingDefaults.length > 0) {
 const merged = [...parsed, ...missingDefaults];
 localStorage.setItem("alyoqut_gallery", JSON.stringify(merged));
 return merged;
 }
 return parsed;
 } catch {
 return GALLERY_ITEMS;
 }
 });

 React.useEffect(() => {
 const handleStorageChange = () => {
 const saved = localStorage.getItem("alyoqut_gallery");
 if (saved) setGalleryItems(JSON.parse(saved));
 };
 window.addEventListener("storage", handleStorageChange);
 return () => window.removeEventListener("storage", handleStorageChange);
 }, []);

 const [galleryFilter, setGalleryFilter] = useState<string>("all");
 const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);
 const [useIframe, setUseIframe] = useState<boolean>(false);

 const filteredGallery = galleryFilter === "all" 
 ? galleryItems 
 : galleryItems.filter(item => item.category === galleryFilter);

 const handleNext = (e: React.MouseEvent) => {
 e.stopPropagation();
 if (!lightboxItem) return;
 const currentIndex = filteredGallery.findIndex(i => i.id === lightboxItem.id);
 if (currentIndex === -1) return;
 const nextIndex = (currentIndex + 1) % filteredGallery.length;
 setLightboxItem(filteredGallery[nextIndex]);
 };

 const handlePrev = (e: React.MouseEvent) => {
 e.stopPropagation();
 if (!lightboxItem) return;
 const currentIndex = filteredGallery.findIndex(i => i.id === lightboxItem.id);
 if (currentIndex === -1) return;
 const prevIndex = (currentIndex - 1 + filteredGallery.length) % filteredGallery.length;
 setLightboxItem(filteredGallery[prevIndex]);
 };

 return (
 <div className="space-y-6">
 {/* Gallery Header */}
 <div className="text-center space-y-2">
 <span className="text-xs font-mono text-blue-600 font-bold uppercase tracking-widest bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
 {isArabic ? "المعرض الواقعي الشامل • صور وفيديوهات حقيقية" : "THE REAL VENUE GALLERY • REAL MEDIA"}
 </span>
 <h3 className="text-2xl md:text-3xl font-bold font-serif text-slate-900">
 {isArabic ? "تفاصيل الفخامة بعيون زوارنا" : "Captured Moments of Elegance"}
 </h3>
 <p className="text-xs md:text-sm text-slate-500 max-w-2xl mx-auto leading-relaxed">
 {isArabic 
 ? "استعرض الصور والفيديوهات الحقيقية لقاعة الياقوت والفيلا بالتفصيل - مقسمة حسب الأقسام لتسهيل تصفحك."
 : "Browse real un-edited photos & videos of Al-Yaqout Hall & Villa in absolute detail, categorized beautifully for your reference."}
 </p>
 </div>

 {/* Gallery Filters */}
 <div className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto no-scrollbar py-1 px-1 touch-pan-x whitespace-nowrap w-full scroll-smooth">
 {[
 { id: "all", name: "الكل", nameEn: "All Media" },
 { id: "interior", name: "القاعة والممشى", nameEn: "Hall & Aisle" },
 { id: "decor", name: "الديكور والتفاصيل", nameEn: "Decor & Details" },
 { id: "catering", name: "البوفيه والضيافة", nameEn: "Buffet & Catering" },
 { id: "exterior", name: "الفيلا والحدائق", nameEn: "Villa & Exterior" }
 ].map(f => (
 <button
 key={f.id}
 onClick={() => setGalleryFilter(f.id)}
 className={`shrink-0 whitespace-nowrap px-4 py-2 rounded-full text-xs font-bold transition cursor-pointer ${
 galleryFilter === f.id
 ? "bg-blue-600 text-white shadow-md shadow-blue-200"
 : "bg-white hover:bg-slate-50 text-slate-600 border border-slate-200/80"
 }`}
 >
 {isArabic ? f.name : f.nameEn}
 </button>
 ))}
 </div>

 {/* Gallery Grid */}
 <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 sm:gap-6">
 <AnimatePresence mode="popLayout">
 {filteredGallery.map((item) => (
 <motion.div
 key={item.id}
 layout
 initial={{ opacity: 0, scale: 0.95 }}
 animate={{ opacity: 1, scale: 1 }}
 exit={{ opacity: 0, scale: 0.95 }}
 transition={{ duration: 0.3 }}
 onClick={() => {
 setLightboxItem(item);
 setUseIframe(false);
 }}
 className="group relative bg-slate-900 border border-slate-200/80 rounded-2xl overflow-hidden aspect-video shadow-sm hover:shadow-xl hover:border-blue-400 hover:scale-[1.02] transition-all duration-300 cursor-pointer"
 >
 {item.hasTextDetails ? (
 <div className="w-full h-full relative flex flex-col justify-between p-4 bg-gradient-to-br from-slate-900 via-slate-950 to-blue-950 text-white overflow-hidden">
 {/* Abstract Background pattern */}
 <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/10 rounded-full blur-xl pointer-events-none"></div>
 <div className="absolute bottom-0 left-0 w-24 h-24 bg-amber-50/5 rounded-full blur-xl pointer-events-none"></div>
 
 {/* Elegant Top Header with Sparkles */}
 <div className="flex items-center justify-between border-b border-white/10 pb-2 relative z-10">
 <span className="text-[8px] tracking-wider uppercase font-mono text-amber-400 font-bold bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
 {isArabic ? "باقة تفاعلية ذكية" : "INTELLIGENT PACK"}
 </span>
 <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
 </div>

 {/* Centered Graphic Representing the Item */}
 <div className="my-auto flex flex-col items-center justify-center text-center space-y-1 py-1.5 relative z-10">
 {item.id === 11 && (
 <div className="w-11 h-11 rounded-full bg-blue-600/20 border border-blue-400/30 flex items-center justify-center text-blue-400 shadow-[0_0_15px_rgba(59,130,246,0.2)] mb-1">
 <Award className="w-5 h-5 text-blue-400 animate-pulse" />
 </div>
 )}
 {item.id === 12 && (
 <div className="w-11 h-11 rounded-full bg-purple-600/20 border border-purple-400/30 flex items-center justify-center text-purple-400 shadow-[0_0_15px_rgba(168,85,247,0.2)] mb-1">
 <Sparkles className="w-5 h-5 text-purple-400" />
 </div>
 )}
 {item.id === 13 && (
 <div className="w-11 h-11 rounded-full bg-emerald-600/20 border border-emerald-400/30 flex items-center justify-center text-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.2)] mb-1">
 <Utensils className="w-5 h-5 text-emerald-400 animate-pulse" />
 </div>
 )}
 {item.id === 17 && (
 <div className="w-11 h-11 rounded-full bg-amber-600/20 border border-amber-400/30 flex items-center justify-center text-amber-400 shadow-[0_0_15px_rgba(245,158,11,0.2)] mb-1">
 <Coffee className="w-5 h-5 text-amber-400" />
 </div>
 )}

 <span className="text-[11px] font-black tracking-wide text-slate-100 leading-snug font-serif">
 {isArabic ? item.title : item.titleEn}
 </span>
 <span className="text-[9px] text-amber-300 font-medium animate-pulse">
 {isArabic ? "اضغط للمعاينة والتخصيص التفاعلي " : "Tap for live interactive preview "}
 </span>
 </div>
 </div>
 ) : (
 <div className="w-full h-full relative">
 
 <img
 src={item.image}
 srcSet={getImageSrcSet(item.image)}
 sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"
 alt={isArabic ? item.title : item.titleEn}
 referrerPolicy="no-referrer"
 loading="lazy"
 decoding="async"
 className="w-full h-full object-cover transition duration-700 group-hover:scale-105 opacity-90 group-hover:opacity-100"
 />
 </div>
 )}
 
 {/* Clean Hover Overlay with Zoom Icon - No text or blue box on image */}
 <div className="absolute inset-0 bg-slate-950/20 opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none flex items-center justify-center">
 <div className="p-2.5 rounded-full bg-slate-900/80 text-white border border-white/20 shadow-lg backdrop-blur-sm">
 <Maximize2 className="w-4 h-4" />
 </div>
 </div>
 </motion.div>
 ))}
 </AnimatePresence>
 </div>

 {/* Advanced Interactive Lightbox Modal */}
 <AnimatePresence>
 {lightboxItem && (
 <motion.div
 initial={{ opacity: 0 }}
 animate={{ opacity: 1 }}
 exit={{ opacity: 0 }}
 className="fixed inset-0 bg-[#f8fafc]/98 z-50 flex flex-col justify-between overflow-hidden"
 onClick={() => setLightboxItem(null)}
 >
 {/* Top Bar Controls */}
 <div 
 className="bg-white/90 backdrop-blur-md border-b border-slate-200/80 py-4 px-6 flex flex-col sm:flex-row items-center justify-between gap-4 relative z-50 shadow-sm"
 onClick={(e) => e.stopPropagation()}
 >
 <div className="flex items-center gap-3.5 w-full sm:w-auto">
 <span className="text-xs px-3 py-1.5 bg-blue-50 text-blue-600 border border-blue-100 rounded-xl font-bold font-sans shrink-0">
 {isArabic 
 ? `صورة ${filteredGallery.findIndex(i => i.id === lightboxItem.id) + 1} من ${filteredGallery.length}`
 : `Image ${filteredGallery.findIndex(i => i.id === lightboxItem.id) + 1} of ${filteredGallery.length}`}
 </span>
 <div className="text-right">
 <h4 className="text-sm md:text-base font-bold text-slate-800 font-serif leading-tight">
 {isArabic ? lightboxItem.title : lightboxItem.titleEn}
 </h4>
 <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-0.5">
 {lightboxItem.category === "interior" ? (isArabic ? "القسم: القاعة والممشى" : "Category: Hall & Aisle") :
 lightboxItem.category === "decor" ? (isArabic ? "القسم: الديكور والتفاصيل" : "Category: Decor & Details") :
 lightboxItem.category === "catering" ? (isArabic ? "القسم: البوفيه والضيافة الماسية" : "Category: Buffet & Catering") :
 (isArabic ? "القسم: الفيلا والحدائق" : "Category: Villa & Exterior")}
 </p>
 </div>
 </div>

 {/* Action buttons */}
 <div className="flex items-center justify-end gap-2 w-full sm:w-auto border-t sm:border-t-0 pt-3 sm:pt-0 border-slate-100">
 {/* View Mode Toggle */}
 {!lightboxItem.hasTextDetails && lightboxItem.driveId && (
 <button
 onClick={() => setUseIframe(!useIframe)}
 className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition cursor-pointer border ${
 useIframe 
 ? "bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-200" 
 : "bg-white text-slate-600 hover:bg-slate-50 border-slate-200 shadow-sm"
 }`}
 title={isArabic ? "التبديل بين المشغل الذكي والصورة السريعة" : "Toggle player mode"}
 >
 {useIframe ? <Play className="w-3.5 h-3.5 text-current animate-pulse" /> : <Eye className="w-3.5 h-3.5 text-current" />}
 <span>{useIframe ? (isArabic ? "مشغل تفاعلي نشط" : "Interactive Player") : (isArabic ? "عرض صورة سريعة" : "Static Image")}</span>
 </button>
 )}

 {/* Open in drive */}
 {!lightboxItem.hasTextDetails && lightboxItem.link && (
 <a
 href={lightboxItem.link}
 target="_blank"
 rel="noopener noreferrer"
 className="bg-white hover:bg-slate-50 text-slate-600 border border-slate-200 p-2.5 rounded-xl transition shadow-sm"
 title={isArabic ? "فتح المصدر في Google Drive" : "Open source Drive link"}
 onClick={(e) => e.stopPropagation()}
 >
 <ExternalLink className="w-4 h-4" />
 </a>
 )}

 {/* Close Button */}
 <button
 onClick={() => setLightboxItem(null)}
 className="bg-white text-slate-500 hover:bg-red-50 hover:text-red-600 border border-slate-200 p-2.5 rounded-xl transition cursor-pointer shadow-sm"
 title={isArabic ? "إغلاق" : "Close"}
 >
 <X className="w-4 h-4" />
 </button>
 </div>
 </div>

 {/* Main Interactive Stage with slide arrows */}
 <div className="flex-1 relative flex items-center justify-center p-4 md:p-8">
 {/* Prev handle */}
 <button
 onClick={handlePrev}
 className="absolute left-4 md:left-6 z-40 w-11 h-11 rounded-full bg-white/90 border border-slate-200 text-slate-700 hover:bg-blue-600 hover:border-blue-600 hover:text-white transition flex items-center justify-center cursor-pointer shadow-lg backdrop-blur-md"
 >
 <ChevronLeft className="w-5 h-5" />
 </button>

 {/* Media viewer block */}
 <div 
 className={`w-full max-w-4xl rounded-2xl overflow-hidden flex items-center justify-center relative shadow-xl border ${
 lightboxItem.hasTextDetails 
 ? "bg-white p-2 sm:p-4 h-[82vh] sm:h-[78vh] md:h-[72vh] border-slate-200/85" 
 : "bg-white border-slate-100 h-[65vh] md:h-[72vh]"
 }`}
 onClick={(e) => e.stopPropagation()}
 >
 <AnimatePresence mode="wait">
 <motion.div
 key={`${lightboxItem.id}-${useIframe}`}
 initial={{ opacity: 0 }}
 animate={{ opacity: 1 }}
 exit={{ opacity: 0 }}
 transition={{ duration: 0.3, ease: "easeInOut" }}
 className="w-full h-full flex items-center justify-center"
 >
 {lightboxItem.hasTextDetails ? (
 <div className="w-full h-full overflow-y-auto bg-white rounded-xl">
 <InteractiveTextDetails itemId={lightboxItem.id} isArabic={isArabic} />
 </div>
 ) : (lightboxItem.isVideo || lightboxItem.videoEmbedUrl) ? (
 <div className="w-full h-full relative bg-black flex items-center justify-center rounded-xl overflow-hidden min-h-[350px]">
 <video
    src={`/api/video-stream/${lightboxItem.driveId || "1G2ldt-iJQDCBX4dIsyG86eh2FmIHzTqc"}`}
    autoPlay
    loop
    playsInline
    controls
    onEnded={(e) => {
      e.currentTarget.currentTime = 0;
      e.currentTarget.play().catch(() => {});
    }}
    className="w-full h-full border-0 rounded-2xl object-cover"
  />
 </div>
 ) : (
 <ZoomableImage
 src={lightboxItem.image}
 alt={isArabic ? lightboxItem.title : lightboxItem.titleEn}
 isArabic={isArabic}
 />
 )}
 </motion.div>
 </AnimatePresence>
 </div>

 {/* Next handle */}
 <button
 onClick={handleNext}
 className="absolute right-4 md:right-6 z-40 w-11 h-11 rounded-full bg-white/90 border border-slate-200 text-slate-700 hover:bg-blue-600 hover:border-blue-600 hover:text-white transition flex items-center justify-center cursor-pointer shadow-lg backdrop-blur-md"
 >
 <ChevronRight className="w-5 h-5" />
 </button>
 </div>

 {/* Bottom Status Info */}
 <div 
 className="bg-white/90 border-t border-slate-200/80 py-3.5 px-6 text-center text-[11px] text-slate-500 flex flex-col sm:flex-row items-center justify-between gap-3 relative z-50 shadow-inner"
 onClick={(e) => e.stopPropagation()}
 >
 {lightboxItem.hasTextDetails ? (
 <span className="font-medium text-slate-600">
 {isArabic
 ? " تمت صياغة وعرض تفاصيل هذا المنشور المكتوب بشكل رقمي أنيق وتفاعلي بدلاً من عرض صورة رديئة."
 : " This flyer's details are formulated and presented in an elegant, interactive layout."}
 </span>
 ) : (
 <span className="font-medium text-slate-500">
 {isArabic 
 ? " تلميح: يمكنك تكبير الصورة وتحريكها لمعاينة كافة التفاصيل الدقيقة بشكل واضح وسلس."
 : " Hint: You can zoom and drag the image to examine all fine details smoothly."}
 </span>
 )}
 
 {!lightboxItem.hasTextDetails && lightboxItem.driveId && (
 <div className="flex gap-4">
 <button 
 onClick={() => setUseIframe(true)}
 className={`transition hover:text-blue-600 text-xs font-bold cursor-pointer ${useIframe ? 'text-blue-600' : 'text-slate-400'}`}
 >
 {isArabic ? "مشغل تفاعلي" : "Interactive Player"}
 </button>
 <button 
 onClick={() => setUseIframe(false)}
 className={`transition hover:text-blue-600 text-xs font-bold cursor-pointer ${!useIframe ? 'text-blue-600' : 'text-slate-400'}`}
 >
 {isArabic ? "معاينة صورة سريعة" : "Static Image View"}
 </button>
 </div>
 )}
 </div>
 </motion.div>
 )}
 </AnimatePresence>
 </div>
 );
}
