import React, { useState } from "react";
import { ServiceOffer } from "../types";
import { OFFERS, CONTACT_INFO, BUFFET_ITEMS } from "../data";
import {
 Sparkles,
 CheckCircle2,
 Calendar,
 ChevronDown,
 ChevronUp,
 MessageCircle,
 Calculator,
 Utensils,
 Award,
 Crown,
 Zap,
 ArrowRight,
 ShieldCheck,
 Coffee,
 Music,
 Flame,
 Star,
 Layers,
 ChevronRight,
 PhoneCall
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface PackagesSectionProps {
 isArabic: boolean;
 onSelectOffer: (id: number) => void;
 onNavigate?: (page: string) => void;
}

export default function PackagesSection({
 isArabic,
 onSelectOffer,
 onNavigate
}: PackagesSectionProps) {
 // State for active day type filter: 'midweek' or 'weekend'
 const [dayType, setDayType] = useState<"midweek" | "weekend">("midweek");
 // State for active category filter: 'all' | 'buffet' | 'basic'
 const [categoryFilter, setCategoryFilter] = useState<"all" | "buffet" | "basic">("all");
 // State for expanded card details ID on mobile/desktop
 const [expandedOfferId, setExpandedOfferId] = useState<number | null>(null);
 // State for active offer in comparison swipe on mobile
 const [compareOfferIndex, setCompareOfferIndex] = useState<number>(2); // Default to Offer 3 (Buffet 5m)

 // Filter offers
 const filteredOffers = OFFERS.filter((o) => {
 if (categoryFilter === "buffet") return !!o.buffetLength;
 if (categoryFilter === "basic") return !o.buffetLength;
 return true;
 });

 const toggleExpand = (id: number) => {
 setExpandedOfferId((prev) => (prev === id ? null : id));
 };

 // Helper function to get badge info for each offer
 const getOfferBadge = (offer: ServiceOffer) => {
 if (offer.id === 3) {
 return {
 labelAr: " الأكثر طلباً وشعبية",
 labelEn: " Most Popular Choice",
 bg: "bg-gradient-to-r from-amber-500 via-amber-400 to-amber-600 text-slate-950 font-black",
 border: "border-amber-300 shadow-amber-500/20"
 };
 }
 if (offer.id === 5) {
 return {
 labelAr: " الوليمة الملكية الماسية",
 labelEn: " Royal Diamond Banquet",
 bg: "bg-gradient-to-r from-blue-700 via-indigo-600 to-blue-800 text-white font-black",
 border: "border-blue-400 shadow-blue-500/20"
 };
 }
 if (offer.id === 1) {
 return {
 labelAr: " خيار اقتصادي متميز",
 labelEn: " Best Value Choice",
 bg: "bg-gradient-to-r from-emerald-600 to-teal-700 text-white font-bold",
 border: "border-emerald-400"
 };
 }
 if (offer.id === 2) {
 return {
 labelAr: " باقة الضيافة الشاملة",
 labelEn: " Premium Hospitality",
 bg: "bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold",
 border: "border-purple-400"
 };
 }
 return {
 labelAr: " مناسبات كبرى 7 أمتار",
 labelEn: " Grand Celebration 7M",
 bg: "bg-gradient-to-r from-blue-600 to-indigo-700 text-white font-bold",
 border: "border-blue-300"
 };
 };

 return (
 <div className="space-y-10 sm:space-y-14 pb-16">
 {/* 1. SECTION HEADER */}
 <div className="text-center max-w-3xl mx-auto space-y-3 px-2">
 <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-50 border border-blue-200 rounded-full text-blue-700 text-[11px] font-extrabold tracking-wide uppercase">
 <Sparkles className="w-3.5 h-3.5 text-amber-500 fill-amber-400" />
 <span>{isArabic ? "أسعار شفافة وباقات متكاملة" : "Transparent Pricing & Full Packages"}</span>
 </div>
 
 <h2 className="text-2xl sm:text-4xl font-extrabold font-serif text-slate-900 leading-tight">
 {isArabic ? "باقات قاعة الياقوت للمناسبات والحفلات" : "Al-Yaqout Exclusive Event Packages"}
 </h2>
 
 <p className="text-xs sm:text-base text-slate-600 max-w-xl mx-auto leading-relaxed">
 {isArabic
 ? "اختر الباقة المثالية لحفلتك، مع إمكانية التخصيص الكامل وحساب التكلفة بدقة عالية."
 : "Choose the perfect package for your event, with custom upgrades and instant quote calculations."}
 </p>
 </div>

 {/* 2. INTERACTIVE FILTER & DAY SELECTOR BAR */}
 <div className="bg-white border border-slate-200 rounded-2xl sm:rounded-3xl p-3 sm:p-5 shadow-sm max-w-4xl mx-auto space-y-4">
 <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
 
 {/* Day Selector Toggle: Midweek vs Weekend */}
 <div className="w-full sm:w-auto flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200/80">
 <button
 onClick={() => setDayType("midweek")}
 className={`flex-1 sm:flex-none px-3.5 py-2 rounded-lg text-xs font-extrabold transition-all duration-200 flex items-center justify-center gap-1.5 ${
 dayType === "midweek"
 ? "bg-blue-600 text-white shadow-md shadow-blue-600/30"
 : "text-slate-600 hover:text-slate-900"
 }`}
 >
 <Zap className={`w-3.5 h-3.5 ${dayType === "midweek" ? "text-amber-300 fill-amber-300" : "text-amber-500"}`} />
 <span>{isArabic ? "أسعار وسط الأسبوع (خصم)" : "Midweek Rate (Discount)"}</span>
 </button>
 <button
 onClick={() => setDayType("weekend")}
 className={`flex-1 sm:flex-none px-3.5 py-2 rounded-lg text-xs font-extrabold transition-all duration-200 flex items-center justify-center gap-1.5 ${
 dayType === "weekend"
 ? "bg-slate-900 text-white shadow-md"
 : "text-slate-600 hover:text-slate-900"
 }`}
 >
 <Calendar className="w-3.5 h-3.5 text-blue-400" />
 <span>{isArabic ? "الخميس والجمعة (العطلة)" : "Weekend Rate"}</span>
 </button>
 </div>

 {/* Category Filter Tabs */}
 <div className="w-full sm:w-auto flex items-center gap-1.5 w-full min-w-0 overflow-x-auto no-scrollbar pb-1 sm:pb-0 scrollbar-none touch-pan-x whitespace-nowrap">
 <button
 onClick={() => setCategoryFilter("all")}
 className={`shrink-0 whitespace-nowrap px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
 categoryFilter === "all"
 ? "bg-slate-900 text-white"
 : "bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-200"
 }`}
 >
 {isArabic ? "جميع الباقات (5)" : "All Packages (5)"}
 </button>
 <button
 onClick={() => setCategoryFilter("buffet")}
 className={`shrink-0 whitespace-nowrap px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1 ${
 categoryFilter === "buffet"
 ? "bg-blue-600 text-white"
 : "bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-200"
 }`}
 >
 <Utensils className="w-3 h-3 text-amber-400" />
 <span>{isArabic ? "البوفيه الماسي (3)" : "Diamond Buffet (3)"}</span>
 </button>
 <button
 onClick={() => setCategoryFilter("basic")}
 className={`shrink-0 whitespace-nowrap px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1 ${
 categoryFilter === "basic"
 ? "bg-purple-600 text-white"
 : "bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-200"
 }`}
 >
 <Coffee className="w-3 h-3 text-purple-300" />
 <span>{isArabic ? "باقات الضيافة (2)" : "Hospitality (2)"}</span>
 </button>
 </div>

 </div>

 {/* Savings banner notice */}
 {dayType === "midweek" && (
 <div className="bg-emerald-50 border border-emerald-200 rounded-xl px-3 py-2 text-center text-xs text-emerald-800 font-bold flex items-center justify-center gap-1.5 animate-fadeIn">
 <Sparkles className="w-4 h-4 text-emerald-600 shrink-0" />
 <span>
 {isArabic
 ? " أحسنت اختيارك! توفر من 700 إلى 800 ريال عند حجز مناسبتك أيام وسط الأسبوع (الأحد - الأربعاء)."
 : " Save up to 800 SAR by choosing midweek booking days!"}
 </span>
 </div>
 )}
 </div>

 {/* 3. PACKAGES GRID */}
 <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-6 max-w-7xl mx-auto px-1">
 {filteredOffers.map((o) => {
 const badge = getOfferBadge(o);
 const currentPrice = dayType === "midweek" ? o.priceMidWeek : o.priceWeekend;
 const altPrice = dayType === "midweek" ? o.priceWeekend : o.priceMidWeek;
 const savings = o.priceWeekend - o.priceMidWeek;
 const isExpanded = expandedOfferId === o.id;
 const isFeatured = o.id === 3 || o.id === 5;

 const whatsappMessage = encodeURIComponent(
 isArabic
 ? `السلام عليكم، أود الاستفسار وتأكيد حجز [${o.nameAr}] في قاعة الياقوت (${dayType === "midweek" ? "وسط الأسبوع" : "الخميس والجمعة"}).`
 : `Hello Al-Yaqout Venue, I'd like to ask about booking [${o.name}] (${dayType}).`
 );

 return (
 <div
 key={o.id}
 className={`relative rounded-2xl sm:rounded-3xl transition-all duration-300 bg-white flex flex-col justify-between overflow-hidden shadow-xs hover:shadow-xl ${
 isFeatured
 ? "border-2 border-amber-400/90 shadow-amber-500/10 ring-2 sm:ring-4 ring-amber-400/10"
 : "border border-slate-200/90 hover:border-blue-400"
 }`}
 >
 {/* Highlight ribbon / Tag */}
 <div className="pt-2.5 sm:pt-4 px-2.5 sm:px-5 flex items-center justify-between gap-1 flex-wrap">
 <span className={`inline-flex items-center gap-1 text-[8px] sm:text-[10px] px-2 sm:px-3 py-0.5 sm:py-1 rounded-full shadow-xs ${badge.bg}`}>
 <span>{isArabic ? badge.labelAr : badge.labelEn}</span>
 </span>

 {o.buffetLength && (
 <span className="text-[8px] sm:text-[10px] font-mono font-bold bg-blue-50 text-blue-700 px-1.5 sm:px-2.5 py-0.5 rounded-full border border-blue-200 flex items-center gap-0.5">
 <Utensils className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-blue-600" />
 <span>{isArabic ? `بوفيه ${o.buffetLength}م` : `Buffet ${o.buffetLength}M`}</span>
 </span>
 )}
 </div>

 {/* Card Body Header */}
 <div className="p-2.5 sm:p-6 space-y-2 sm:space-y-4 flex-1">
 <div>
 <h3 className="text-xs sm:text-xl font-black text-slate-900 leading-snug font-serif">
 {isArabic ? o.nameAr : o.name}
 </h3>
 <p className="text-[9px] sm:text-xs text-slate-500 mt-0.5 sm:mt-1 leading-snug sm:leading-relaxed line-clamp-2">
 {isArabic ? o.tagline : o.tagline}
 </p>
 </div>

 {/* Main Price Card Hero Display */}
 <div className="bg-gradient-to-br from-slate-900 to-slate-800 text-white rounded-xl sm:rounded-2xl p-2.5 sm:p-4 space-y-1 sm:space-y-2 relative overflow-hidden shadow-inner">
 <div className="absolute top-0 right-0 w-16 h-16 sm:w-24 sm:h-24 bg-blue-500/10 rounded-full blur-xl pointer-events-none" />
 
 <div className="flex items-baseline justify-between flex-wrap gap-1">
 <div>
 <span className="text-[8px] sm:text-[10px] text-blue-300 font-mono block uppercase font-bold">
 {dayType === "midweek"
 ? (isArabic ? "وسط الأسبوع" : "Midweek")
 : (isArabic ? "الخميس والجمعة" : "Weekend")}
 </span>
 <div className="flex items-baseline gap-0.5 mt-0.5">
 <span className="text-base sm:text-3xl font-black font-mono text-amber-300 tracking-tight">
 {currentPrice.toLocaleString()}
 </span>
 <span className="text-[9px] sm:text-xs font-bold text-slate-300">{isArabic ? "ر.س" : "SAR"}</span>
 </div>
 </div>

 <div className="text-left font-mono">
 <span className="text-[7px] sm:text-[9px] text-slate-400 block">{isArabic ? "الآخر" : "Alt"}</span>
 <span className="text-[9px] sm:text-xs font-bold text-slate-300 line-through">
 {altPrice.toLocaleString()} {isArabic ? "ر.س" : "SAR"}
 </span>
 </div>
 </div>

 {dayType === "midweek" && (
 <div className="pt-1 border-t border-slate-700/80 flex items-center justify-between text-[8px] sm:text-[10px] text-emerald-400 font-bold">
 <span className="flex items-center gap-0.5">
 <Zap className="w-2.5 h-2.5 text-amber-400" />
 <span>{isArabic ? `توفير ${savings} ر.س` : `Save ${savings}`}</span>
 </span>
 </div>
 )}
 </div>

 {/* Key Features Chips Summary */}
 <div className="space-y-1.5 pt-0.5">
 <div className="flex flex-wrap gap-1">
 <span className="text-[8px] sm:text-[10px] bg-blue-50 text-blue-700 px-1.5 py-0.5 rounded-md sm:rounded-lg border border-blue-100 font-bold flex items-center gap-0.5">
 <Crown className="w-2.5 h-2.5 text-blue-600" />
 <span>{isArabic ? "الكوشة" : "Stage"}</span>
 </span>
 <span className="text-[8px] sm:text-[10px] bg-purple-50 text-purple-700 px-1.5 py-0.5 rounded-md sm:rounded-lg border border-purple-100 font-bold flex items-center gap-0.5">
 <Music className="w-2.5 h-2.5 text-purple-600" />
 <span>{isArabic ? "دي جي" : "DJ"}</span>
 </span>
 <span className="text-[8px] sm:text-[10px] bg-amber-50 text-amber-800 px-1.5 py-0.5 rounded-md sm:rounded-lg border border-amber-200 font-bold flex items-center gap-0.5">
 <Coffee className="w-2.5 h-2.5 text-amber-600" />
 <span>{isArabic ? "ضيافة" : "Coffee"}</span>
 </span>
 </div>

 {/* Bullet Highlights */}
 <ul className="space-y-1 pt-1 text-[9px] sm:text-xs text-slate-700">
 {(isArabic ? o.featuresAr : o.features).slice(0, 3).map((feat, fIdx) => (
 <li key={fIdx} className="flex items-start gap-1">
 <CheckCircle2 className="w-3 h-3 text-blue-600 shrink-0 mt-0.5" />
 <span className="leading-tight font-medium line-clamp-1">{feat}</span>
 </li>
 ))}
 </ul>
 </div>

 {/* Expandable Accordion for Full Details & Buffet Preview */}
 <div className="pt-2">
 <button
 onClick={() => toggleExpand(o.id)}
 className="w-full py-2 px-3 bg-slate-50 hover:bg-blue-50 text-blue-700 font-bold text-xs rounded-xl transition flex items-center justify-between border border-slate-200/80 hover:border-blue-300"
 >
 <span className="flex items-center gap-1.5">
 <Layers className="w-3.5 h-3.5" />
 <span>
 {isExpanded
 ? (isArabic ? "إخفاء التفاصيل الكاملة" : "Hide Full Details")
 : (isArabic ? `استعراض كامل التفاصيل (${(isArabic ? o.featuresAr : o.features).length} مميزات)` : `View Full Features (${o.features.length})`)}
 </span>
 </span>
 {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
 </button>

 <AnimatePresence>
 {isExpanded && (
 <motion.div
 initial={{ opacity: 0, height: 0 }}
 animate={{ opacity: 1, height: "auto" }}
 exit={{ opacity: 0, height: 0 }}
 className="overflow-hidden mt-3 pt-3 border-t border-slate-100 space-y-3"
 >
 <h4 className="font-extrabold text-xs text-slate-900 flex items-center gap-1.5">
 <CheckCircle2 className="w-4 h-4 text-emerald-600" />
 <span>{isArabic ? "قائمة التجهيزات والخدمات المشمولة بالكامل:" : "Full List of Included Amenities:"}</span>
 </h4>

 <ul className="space-y-2 text-xs text-slate-600 pr-1">
 {(isArabic ? o.featuresAr : o.features).map((feat, fIdx) => (
 <li key={fIdx} className="flex items-start gap-2 bg-slate-50/70 p-2 rounded-lg border border-slate-100">
 <span className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-1.5 shrink-0" />
 <span className="leading-relaxed font-medium text-slate-800">{feat}</span>
 </li>
 ))}
 </ul>

 {/* If Buffet Package: Show Sample Buffet Dishes */}
 {o.buffetLength && (
 <div className="bg-amber-50/80 border border-amber-200/80 rounded-xl p-3 space-y-2">
 <div className="flex items-center justify-between">
 <span className="text-xs font-bold text-amber-900 flex items-center gap-1">
 <Utensils className="w-3.5 h-3.5 text-amber-600" />
 <span>{isArabic ? `عينة من قائمة البوفيه الماسي (${o.buffetLength} متر):` : `Sample Diamond Buffet Items (${o.buffetLength}M):`}</span>
 </span>
 </div>

 <div className="flex flex-wrap gap-1">
 {BUFFET_ITEMS.slice(0, 8).map((dish) => (
 <span key={dish.id} className="text-[10px] bg-white text-slate-800 font-medium px-2 py-0.5 rounded-md border border-amber-200">
 {isArabic ? dish.nameAr : dish.name}
 </span>
 ))}
 <span className="text-[10px] bg-amber-200 text-amber-900 font-extrabold px-2 py-0.5 rounded-md">
 {isArabic ? "+ المزيد من الأطباق" : "+ More Menu Dishes"}
 </span>
 </div>
 </div>
 )}
 </motion.div>
 )}
 </AnimatePresence>
 </div>
 </div>

 {/* Action Buttons Footer */}
 <div className="p-2 sm:p-4 bg-slate-50 border-t border-slate-100 space-y-1.5">
 <button
 onClick={() => onSelectOffer(o.id)}
 className="w-full py-2 sm:py-3 bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-700 hover:from-blue-700 hover:to-indigo-800 text-white font-black text-[9px] sm:text-xs rounded-lg sm:rounded-xl shadow-xs transition-all flex items-center justify-center gap-1 cursor-pointer"
 >
 <Calculator className="w-3 h-3 text-amber-300" />
 <span>{isArabic ? "حاسبة التكلفة" : "Cost Calculator"}</span>
 <ChevronRight className={`w-3 h-3 ${isArabic ? "rotate-180" : ""}`} />
 </button>

 <div className="grid grid-cols-2 gap-1">
 <a
 href={`https://wa.me/966546565410?text=${whatsappMessage}`}
 target="_blank"
 rel="noopener noreferrer"
 className="py-1.5 sm:py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[8px] sm:text-xs rounded-lg transition flex items-center justify-center gap-1 shadow-xs"
 >
 <MessageCircle className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5" />
 <span>{isArabic ? "واتساب" : "WhatsApp"}</span>
 </a>

 <button
 onClick={() => {
 if (onNavigate) onNavigate("calendar");
 }}
 className="py-1.5 sm:py-2.5 bg-white hover:bg-slate-100 text-slate-800 font-bold text-[8px] sm:text-xs rounded-lg border border-slate-300 transition flex items-center justify-center gap-1"
 >
 <Calendar className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 text-blue-600" />
 <span>{isArabic ? "حجز" : "Book"}</span>
 </button>
 </div>
 </div>
 </div>
 );
 })}
 </div>

 {/* 4. MOBILE-FRIENDLY PACKAGE COMPARISON MATRIX */}
 <section className="bg-white border border-slate-200/90 rounded-3xl p-5 sm:p-8 space-y-6 shadow-sm max-w-7xl mx-auto">
 <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
 <div>
 <div className="inline-flex items-center gap-1 text-[10px] text-blue-600 font-mono font-bold uppercase tracking-widest mb-1">
 <Layers className="w-3.5 h-3.5" />
 <span>{isArabic ? "مقارنة دقيقة وشاملة" : "Side-by-Side Comparison"}</span>
 </div>
 <h3 className="text-lg sm:text-2xl font-black text-slate-900 font-serif">
 {isArabic ? "جدول المقارنة السريعة بين الباقات الـ 5" : "Package Feature Matrix"}
 </h3>
 </div>

 {/* Mobile Swipe Selector for Comparison */}
 <div className="w-full sm:w-auto flex items-center gap-1 overflow-x-auto pb-1 sm:pb-0">
 {OFFERS.map((offerItem, idx) => (
 <button
 key={offerItem.id}
 onClick={() => setCompareOfferIndex(idx)}
 className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
 compareOfferIndex === idx
 ? "bg-blue-600 text-white shadow-md"
 : "bg-slate-100 text-slate-600 hover:bg-slate-200"
 }`}
 >
 {isArabic ? `عرض ${offerItem.id}` : `Offer ${offerItem.id}`}
 </button>
 ))}
 </div>
 </div>

 {/* Mobile View: Dedicated Active Package Spotlight Comparison Card */}
 <div className="block lg:hidden bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-4">
 <div className="flex items-center justify-between border-b border-slate-200 pb-3">
 <div>
 <span className="text-[10px] text-blue-600 font-mono font-bold uppercase">
 {isArabic ? `الباقة المحددة رقم (${OFFERS[compareOfferIndex].id})` : `Offer #${OFFERS[compareOfferIndex].id}`}
 </span>
 <h4 className="text-base font-extrabold text-slate-900 font-serif">
 {isArabic ? OFFERS[compareOfferIndex].nameAr : OFFERS[compareOfferIndex].name}
 </h4>
 </div>

 <div className="text-right font-mono">
 <span className="text-xs font-black text-blue-600 block">
 {OFFERS[compareOfferIndex].priceMidWeek} {isArabic ? "ريال" : "SAR"}
 </span>
 <span className="text-[10px] text-slate-500">
 {isArabic ? "وسط الأسبوع" : "Midweek"}
 </span>
 </div>
 </div>

 <div className="grid grid-cols-2 gap-2 text-xs">
 <div className="bg-white p-2.5 rounded-xl border border-slate-200 space-y-1">
 <span className="text-[10px] text-slate-400 block">{isArabic ? "البوفيه الماسي" : "Buffet Length"}</span>
 <span className="font-bold text-slate-800">
 {OFFERS[compareOfferIndex].buffetLength
 ? (isArabic ? `${OFFERS[compareOfferIndex].buffetLength} أمتار` : `${OFFERS[compareOfferIndex].buffetLength} Meters`)
 : (isArabic ? "غير مشمول" : "Not Included")}
 </span>
 </div>

 <div className="bg-white p-2.5 rounded-xl border border-slate-200 space-y-1">
 <span className="text-[10px] text-slate-400 block">{isArabic ? "تورتة العروسة" : "Bride Cake"}</span>
 <span className="font-bold text-slate-800">
 {OFFERS[compareOfferIndex].cakeTiers
 ? (isArabic ? `${OFFERS[compareOfferIndex].cakeTiers} أدوار` : `${OFFERS[compareOfferIndex].cakeTiers} Tiers`)
 : (isArabic ? "غير مشمول" : "Not Included")}
 </span>
 </div>

 <div className="bg-white p-2.5 rounded-xl border border-slate-200 space-y-1">
 <span className="text-[10px] text-slate-400 block">{isArabic ? "الحلا والموالح" : "Sweets & Savory"}</span>
 <span className="font-bold text-emerald-600">
 {OFFERS[compareOfferIndex].hasSweetsAndSavory ? (isArabic ? "مشمولة بالكامل " : "Included ") : (isArabic ? "غير مشمولة" : "Excluded")}
 </span>
 </div>

 <div className="bg-white p-2.5 rounded-xl border border-slate-200 space-y-1">
 <span className="text-[10px] text-slate-400 block">{isArabic ? "العصيرات الطازجة" : "Fresh Juices"}</span>
 <span className="font-bold text-emerald-600">
 {OFFERS[compareOfferIndex].hasJuices ? (isArabic ? "مشمولة بالكامل " : "Included ") : (isArabic ? "غير مشمولة" : "Excluded")}
 </span>
 </div>
 </div>

 <button
 onClick={() => onSelectOffer(OFFERS[compareOfferIndex].id)}
 className="w-full py-2.5 bg-blue-600 text-white font-bold text-xs rounded-xl shadow-sm flex items-center justify-center gap-1.5"
 >
 <Calculator className="w-4 h-4 text-amber-300" />
 <span>{isArabic ? "تخصيص وحساب تكلفة هذه الباقة" : "Calculate This Package"}</span>
 </button>
 </div>

 {/* Desktop View: Full Responsive Comparison Table */}
 <div className="hidden lg:block overflow-x-auto rounded-2xl border border-slate-200">
 <table className="w-full text-right text-xs">
 <thead className="bg-slate-900 text-white font-mono">
 <tr>
 <th className="p-3 text-right">{isArabic ? "الميزة / الخدمة" : "Feature / Service"}</th>
 {OFFERS.map((o) => (
 <th key={o.id} className="p-3 text-center border-r border-slate-800">
 <span className="block font-bold text-amber-300 text-xs">{isArabic ? `عرض ${o.id}` : `Offer ${o.id}`}</span>
 <span className="text-[10px] font-normal text-slate-300 block">{o.priceMidWeek} SAR</span>
 </th>
 ))}
 </tr>
 </thead>
 <tbody className="divide-y divide-slate-100 font-medium">
 <tr>
 <td className="p-3 font-bold bg-slate-50">{isArabic ? "كوشة القاعة والمسرح" : "Kosha & Stage"}</td>
 {OFFERS.map((o) => (
 <td key={o.id} className="p-3 text-center border-r border-slate-100 text-emerald-600 font-bold"></td>
 ))}
 </tr>
 <tr>
 <td className="p-3 font-bold bg-slate-50">{isArabic ? "طاقم المباشرة والعبايات والأمن" : "Staff & Security"}</td>
 {OFFERS.map((o) => (
 <td key={o.id} className="p-3 text-center border-r border-slate-100 text-emerald-600 font-bold"></td>
 ))}
 </tr>
 <tr>
 <td className="p-3 font-bold bg-slate-50">{isArabic ? "الدي جي وكشاف الزفة والبخار" : "DJ & Laser Lights"}</td>
 {OFFERS.map((o) => (
 <td key={o.id} className="p-3 text-center border-r border-slate-100 text-emerald-600 font-bold"></td>
 ))}
 </tr>
 <tr>
 <td className="p-3 font-bold bg-slate-50">{isArabic ? "تقديم حلا وموالح مشكلة" : "Sweets & Savory"}</td>
 {OFFERS.map((o) => (
 <td key={o.id} className="p-3 text-center border-r border-slate-100">
 {o.hasSweetsAndSavory ? <span className="text-emerald-600 font-bold"></span> : <span className="text-slate-300">—</span>}
 </td>
 ))}
 </tr>
 <tr>
 <td className="p-3 font-bold bg-slate-50">{isArabic ? "عصيرات طازجة باردة" : "Fresh Juices"}</td>
 {OFFERS.map((o) => (
 <td key={o.id} className="p-3 text-center border-r border-slate-100">
 {o.hasJuices ? <span className="text-emerald-600 font-bold"></span> : <span className="text-slate-300">—</span>}
 </td>
 ))}
 </tr>
 <tr>
 <td className="p-3 font-bold bg-slate-50">{isArabic ? "بوفيه مفتوح (أمتار)" : "Buffet Length"}</td>
 {OFFERS.map((o) => (
 <td key={o.id} className="p-3 text-center border-r border-slate-100 font-bold text-blue-600">
 {o.buffetLength ? `${o.buffetLength}m` : "—"}
 </td>
 ))}
 </tr>
 <tr>
 <td className="p-3 font-bold bg-slate-50">{isArabic ? "تورتة العروسة (أدوار)" : "Cake Tiers"}</td>
 {OFFERS.map((o) => (
 <td key={o.id} className="p-3 text-center border-r border-slate-100 font-bold text-purple-600">
 {o.cakeTiers ? `${o.cakeTiers} Tiers` : "—"}
 </td>
 ))}
 </tr>
 </tbody>
 </table>
 </div>
 </section>

 {/* 5. ALL PACKAGES FREE INCLUSIONS BANNER */}
 <div className="bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 text-white rounded-3xl p-6 sm:p-8 border border-blue-800/60 shadow-xl max-w-7xl mx-auto space-y-4">
 <div className="flex items-center gap-2 text-amber-400 font-bold text-xs uppercase tracking-wider">
 <ShieldCheck className="w-4 h-4" />
 <span>{isArabic ? "ضمانات وتجهيزات الياقوت الموحدة" : "Standard Al-Yaqout Guarantees"}</span>
 </div>

 <h3 className="text-lg sm:text-2xl font-extrabold font-serif">
 {isArabic ? "جميع الباقات العروض أعلاه تشمل التجهيزات التالية مجاناً:" : "All 5 Packages Include These Perks Free:"}
 </h3>

 <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 text-xs">
 <div className="bg-white/10 backdrop-blur-md p-3 rounded-2xl border border-white/10 space-y-1">
 <span className="text-amber-300 text-lg"></span>
 <h5 className="font-extrabold text-white">{isArabic ? "الاستراحة مجاناً" : "Free Attached Villa"}</h5>
 <p className="text-[10px] text-slate-300 leading-snug">
 {isArabic ? "إمكانية دمج الاستراحة الملحقة مجاناً مع حجز القاعة." : "Free use of attached luxury villa with booking."}
 </p>
 </div>

 <div className="bg-white/10 backdrop-blur-md p-3 rounded-2xl border border-white/10 space-y-1">
 <span className="text-amber-300 text-lg"></span>
 <h5 className="font-extrabold text-white">{isArabic ? "تكييف متطور" : "Advanced AC"}</h5>
 <p className="text-[10px] text-slate-300 leading-snug">
 {isArabic ? "أنظمة تكييف قوية وتبريد ممتاز في أشد أوقات الصيف." : "High-capacity air conditioning system."}
 </p>
 </div>

 <div className="bg-white/10 backdrop-blur-md p-3 rounded-2xl border border-white/10 space-y-1">
 <span className="text-amber-300 text-lg"></span>
 <h5 className="font-extrabold text-white">{isArabic ? "خصوصية تامة" : "Complete Privacy"}</h5>
 <p className="text-[10px] text-slate-300 leading-snug">
 {isArabic ? "حراسة ومباشرات للإشراف الكامل على مدخل النساء." : "Dedicated female staff and door security."}
 </p>
 </div>

 <div className="bg-white/10 backdrop-blur-md p-3 rounded-2xl border border-white/10 space-y-1">
 <span className="text-amber-300 text-lg"></span>
 <h5 className="font-extrabold text-white">{isArabic ? "مواقف سهلة" : "Spacious Parking"}</h5>
 <p className="text-[10px] text-slate-300 leading-snug">
 {isArabic ? "ساحات مواقف واسعة ومريحة لجميع سيارات الضيوف." : "Ample parking area for all guest vehicles."}
 </p>
 </div>
 </div>
 </div>
 </div>
 );
}
