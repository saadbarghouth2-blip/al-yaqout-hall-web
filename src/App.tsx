import React, { useState } from "react";
import { IMAGES, OFFERS, CONTACT_INFO, GALLERY_ITEMS } from "./data";
import { Phone, MapPin, Calendar, Clock, Sparkles, Award, ArrowUpRight, MessageSquare, ExternalLink, HelpCircle, Eye, ChevronRight, ChevronDown, X, Volume2, ShieldCheck, Heart, LogOut, CheckCircle2, Menu, Check, Maximize2, Home, UtensilsCrossed, Layout, Calculator as CalcIcon, UserCheck, Bot, Globe, Star } from "lucide-react";
import { motion, AnimatePresence, useMotionValue, useTransform, useSpring, useMotionTemplate } from "motion/react";

// Import modular components
import AIPlanner from "./components/AIPlanner";
import { getImageSrcSet } from "./utils/imageUtils";
import SapphireLogo from "./components/SapphireLogo";
import Calculator from "./components/Calculator";
import MenuExplorer from "./components/MenuExplorer";
import HallPlanner from "./components/HallPlanner";
import BookingCalendar from "./components/BookingCalendar";
import HomeDetails from "./components/HomeDetails";
import MasonryGallery from "./components/MasonryGallery";
import InteractiveMap from "./components/InteractiveMap";
import ClientDashboard from "./components/ClientDashboard";
import AdminDashboard from "./components/AdminDashboard";
import PackagesSection from "./components/PackagesSection";
import TestimonialsSection from "./components/TestimonialsSection";
import ZoomableImage from "./components/ZoomableImage";
import FAQSection from "./components/FAQSection";
import { ToastProvider } from "./context/ToastContext";

// Framer Motion subtle staggering animation variants
const containerVariants = {
 hidden: { opacity: 0 },
 visible: {
 opacity: 1,
 transition: {
 staggerChildren: 0.1,
 delayChildren: 0.05
 }
 }
};

const itemVariants = {
 hidden: { opacity: 0, y: 15 },
 visible: { 
 opacity: 1, 
 y: 0,
 transition: { type: "spring", stiffness: 100, damping: 15 }
 }
};

export default function App() {
 const [isArabic, setIsArabic] = useState<boolean>(true);

  React.useEffect(() => {
    document.title = isArabic ? "قاعة الياقوت" : "Alyaqoot Hall";
  }, [isArabic]);
 const [selectedOfferId, setSelectedOfferId] = useState<number>(3); // Default to Offer 3 (5m buffet)
 const [currentPage, setCurrentPage] = useState<string>("home");
 const [heroImage, setHeroImage] = useState<string>(IMAGES.interior);
 const [isFloatingChatOpen, setIsFloatingChatOpen] = useState<boolean>(false);
 const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
 const [isHeroZoomModalOpen, setIsHeroZoomModalOpen] = useState<boolean>(false);

 // Hero 3D Tilt, Parallax & Glow-on-Hover Motion Values
 const heroMouseX = useMotionValue(0);
 const heroMouseY = useMotionValue(0);

 const springConfig = { stiffness: 180, damping: 22 };
 const heroRotateX = useSpring(useTransform(heroMouseY, [-0.5, 0.5], [6, -6]), springConfig);
 const heroRotateY = useSpring(useTransform(heroMouseX, [-0.5, 0.5], [-6, 6]), springConfig);

 const heroBgX = useSpring(useTransform(heroMouseX, [-0.5, 0.5], [15, -15]), springConfig);
 const heroBgY = useSpring(useTransform(heroMouseY, [-0.5, 0.5], [15, -15]), springConfig);

 const heroContentX = useSpring(useTransform(heroMouseX, [-0.5, 0.5], [-8, 8]), springConfig);
 const heroContentY = useSpring(useTransform(heroMouseY, [-0.5, 0.5], [-8, 8]), springConfig);

 const heroGlowX = useSpring(useTransform(heroMouseX, [-0.5, 0.5], [10, 90]), springConfig);
 const heroGlowY = useSpring(useTransform(heroMouseY, [-0.5, 0.5], [10, 90]), springConfig);
 const heroGlowBackground = useMotionTemplate`radial-gradient(600px circle at ${heroGlowX}% ${heroGlowY}%, rgba(59, 130, 246, 0.35), rgba(99, 102, 241, 0.15), transparent 70%)`;
 const heroBorderGlow = useMotionTemplate`radial-gradient(450px circle at ${heroGlowX}% ${heroGlowY}%, rgba(96, 165, 250, 0.85), rgba(168, 85, 247, 0.5), transparent 75%)`;

 const handleHeroMouseMove = (e: React.MouseEvent<HTMLElement>) => {
 const rect = e.currentTarget.getBoundingClientRect();
 const x = (e.clientX - rect.left) / rect.width - 0.5;
 const y = (e.clientY - rect.top) / rect.height - 0.5;
 heroMouseX.set(x);
 heroMouseY.set(y);
 };

 const handleHeroMouseLeave = () => {
 heroMouseX.set(0);
 heroMouseY.set(0);
 };

 const [globalDataVer, setGlobalDataVer] = useState<number>(0);
 const [contact, setContact] = useState<any>(() => {
 const saved = localStorage.getItem("alyoqut_contact");
 return saved ? JSON.parse(saved) : CONTACT_INFO;
 });

 const handleRefreshGlobalData = () => {
 const savedContact = localStorage.getItem("alyoqut_contact");
 if (savedContact) {
 setContact(JSON.parse(savedContact));
 }
 setGlobalDataVer(prev => prev + 1);
 };

 // URL route checking for /admin
 React.useEffect(() => {
 const checkPath = () => {
 const path = window.location.pathname;
 const hash = window.location.hash;
 const search = window.location.search;
 if (path === "/admin" || path.endsWith("/admin") || hash === "#admin" || search.includes("admin")) {
 setCurrentPage("admin");
 }
 };

 checkPath();
 window.addEventListener("popstate", checkPath);
 window.addEventListener("hashchange", checkPath);
 return () => {
 window.removeEventListener("popstate", checkPath);
 window.removeEventListener("hashchange", checkPath);
 };
 }, []);

 // Pages definitions with icons for mobile drawer & desktop nav
 const pages = [
 { id: "home", name: "الرئيسية", nameEn: "Home", icon: Home },
 { id: "packages", name: "الباقات والعروض", nameEn: "Packages", icon: Sparkles },
 { id: "buffet", name: "البوفيه الماسي", nameEn: "Diamond Buffet", icon: UtensilsCrossed },
 { id: "reviews", name: "آراء العملاء", nameEn: "Reviews", icon: MessageSquare },
 { id: "seating", name: "مخطط القاعة", nameEn: "Floorplan", icon: Layout },
 { id: "calculator", name: "حاسبة الأسعار", nameEn: "Calculator", icon: CalcIcon },
 { id: "booking", name: "حجز زيارة", nameEn: "Book Visit", icon: Calendar },
 { id: "ai-planner", name: "ياقوت المساعد الذكي", nameEn: "Yaqout Mascot AI", icon: Bot },
 { id: "dashboard", name: "متابعة الحجز", nameEn: "My Booking", icon: UserCheck }
 ];

 const handleSelectOffer = (id: number) => {
 setSelectedOfferId(id);
 setCurrentPage("calculator"); // Auto-switch to calculator page
 window.scrollTo({ top: 0, behavior: "smooth" });
 };

 const handleNavigate = (page: string) => {
 setCurrentPage(page);
 setIsMobileMenuOpen(false);
 window.scrollTo({ top: 0, behavior: "smooth" });
 };

 return (
 <ToastProvider isArabic={isArabic}>
 <div className="min-h-screen bg-[#f8fafc] text-slate-800 flex flex-col relative overflow-x-clip selection:bg-blue-600 selection:text-white font-sans" dir={isArabic ? "rtl" : "ltr"}>
 {/* Background radial glow */}
 <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[600px] bg-gradient-to-b from-blue-500/10 via-transparent to-transparent pointer-events-none rounded-full blur-3xl"></div>

 {/* Top Real-time Info & Contact Ribbon */}
 <div className="bg-gradient-to-r from-blue-950 via-slate-900 to-indigo-950 text-white/90 text-[11px] sm:text-xs py-1.5 px-3 sm:px-6 z-50 border-b border-blue-800/30">
 <div className="max-w-[1400px] mx-auto flex items-center justify-between gap-2">
 <div className="flex items-center gap-2 sm:gap-4 overflow-hidden whitespace-nowrap">
 <span className="flex items-center gap-1.5 font-bold text-amber-300">
 <Sparkles className="w-3 h-3 text-amber-400 fill-amber-400 shrink-0" />
 <span>{isArabic ? "قاعة الياقوت - جدة أحدث القاعات الملكية" : "Al-Yaqout Luxury Royal Venue Jeddah"}</span>
 </span>
 <span className="hidden md:inline-flex items-center gap-1.5 text-slate-300">
 <MapPin className="w-3 h-3 text-blue-400 shrink-0" />
 <span>{isArabic ? "جدة، حي أبحر الشمالية، طريق الملك سعود، خلف محطة بترومين" : "Jeddah, Abhur Al-Shamaliyah, King Saud Rd, Behind Petromin"}</span>
 </span>
 </div>

 <div className="flex items-center gap-2.5 sm:gap-3 shrink-0 text-slate-200 text-[11px]">
 <a href={`tel:${contact.phone}`} className="hover:text-amber-300 transition-colors flex items-center gap-1 font-mono font-bold">
 <Phone className="w-3 h-3 text-blue-400 shrink-0" />
 <span className="hidden sm:inline">{contact.phoneFormatted}</span>
 </a>
 <span className="text-slate-700 hidden sm:inline">•</span>
 <a href={contact.whatsapp} target="_blank" rel="noreferrer" className="hover:text-emerald-300 transition-colors flex items-center gap-1 text-emerald-400 font-bold">
 <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
 <span>{isArabic ? "حجوزات الواتساب" : "WhatsApp"}</span>
 </a>
 </div>
 </div>
 </div>

 {/* Top Navigation Bar - Pristine White & Royal Blue Luxury Header */}
 <header className="relative bg-white/95 border-b border-blue-100/80 shadow-md shadow-blue-900/5 backdrop-blur-xl sticky top-0 z-40 px-3 sm:px-6 py-2 transition-colors">
 <div className="max-w-[1400px] mx-auto flex items-center justify-between gap-2 sm:gap-4">
 {/* Brand Logo & Title */}
 <div className="flex items-center shrink-0 min-w-0">
 <div 
 onClick={() => handleNavigate("home")}
 onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') handleNavigate("home"); }}
 role="button"
 tabIndex={0}
 aria-label={isArabic ? "قاعة الياقوت - الانتقال إلى الصفحة الرئيسية" : "Al-Yaqout Hall & Villa - Go to homepage"}
 className="flex items-center gap-1.5 sm:gap-2.5 cursor-pointer group select-none p-1 sm:px-2 sm:py-1 rounded-2xl hover:bg-blue-50/80 transition-all duration-200 min-w-0"
 >
 <div className="relative flex items-center justify-center shrink-0">
 <SapphireLogo size={32} glow={false} />
 <div className="absolute inset-0 bg-blue-500/10 rounded-full blur-sm group-hover:bg-blue-500/20 transition-colors pointer-events-none" />
 </div>
 <div className="flex flex-col min-w-0">
 <div className="flex items-center gap-1">
 <h1 className="text-xs sm:text-base font-black font-serif tracking-tight text-slate-900 group-hover:text-blue-600 transition-colors leading-tight truncate max-w-[130px] min-[400px]:max-w-[180px] sm:max-w-none">
 {isArabic ? "قاعة الياقوت" : "Al-Yaqout Hall & Villa"}
 </h1>
 <span className="hidden xl:inline-flex items-center gap-1 px-1.5 py-0.5 text-[9px] font-extrabold bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 text-blue-700 rounded-full leading-none shadow-2xs whitespace-nowrap">
 <Sparkles className="w-2.5 h-2.5 text-amber-500 fill-amber-400" />
 <span>{isArabic ? "الماسية VIP" : "Luxury VIP"}</span>
 </span>
 </div>
 <p className="text-[10px] text-slate-500 font-sans hidden 2xl:flex items-center gap-1 mt-0.5 font-medium whitespace-nowrap">
 <MapPin className="w-2.5 h-2.5 text-blue-600 shrink-0" />
 <span>{isArabic ? "جدة، حي أبحر الشمالية، طريق الملك سعود، خلف محطة بترومين" : "Jeddah, Abhur Al-Shamaliyah, King Saud Rd, Behind Petromin"}</span>
 </p>
 </div>
 </div>
 </div>

 {/* Center Desktop Nav Links */}
 <nav aria-label={isArabic ? "قائمة التصفح الرئيسية" : "Main navigation bar"} className="hidden 2xl:flex items-center gap-0.5 bg-slate-100/90 backdrop-blur-md p-1 rounded-full border border-slate-200/80 shadow-inner">
 {pages.map((p) => {
 const IconComp = p.icon;
 const isActive = currentPage === p.id;
 return (
 <button
 key={p.id}
 onClick={() => handleNavigate(p.id)}
 aria-label={isArabic ? `الانتقال إلى قسم ${p.name}` : `Navigate to ${p.nameEn}`}
 className={`px-2 py-1.5 rounded-full text-[11px] font-extrabold transition-all duration-200 cursor-pointer relative flex items-center gap-1 whitespace-nowrap group ${
 isActive
 ? "text-white bg-gradient-to-r from-blue-600 to-indigo-600 shadow-sm shadow-blue-600/30 border border-blue-500/80"
 : "text-slate-700 hover:text-blue-600 hover:bg-white/90"
 }`}
 >
 <IconComp className={`w-3.5 h-3.5 shrink-0 transition-transform duration-200 ${isActive ? "text-white" : "text-blue-600 group-hover:scale-110"}`} />
 <span>{isArabic ? p.name : p.nameEn}</span>
 </button>
 );
 })}
 </nav>

 {/* Medium/Large Compact Desktop Nav (between xl and 2xl) */}
 <nav aria-label={isArabic ? "قائمة التصفح المختصرة" : "Compact navigation bar"} className="hidden xl:flex 2xl:hidden items-center gap-0.5 bg-slate-100/90 backdrop-blur-md p-1 rounded-full border border-slate-200/80 shadow-inner">
 {pages.slice(0, 6).map((p) => {
 const IconComp = p.icon;
 const isActive = currentPage === p.id;
 return (
 <button
 key={p.id}
 onClick={() => handleNavigate(p.id)}
 aria-label={isArabic ? `الانتقال إلى قسم ${p.name}` : `Navigate to ${p.nameEn}`}
 className={`px-2 py-1 rounded-full text-[11px] font-extrabold transition-all duration-200 cursor-pointer relative flex items-center gap-1 whitespace-nowrap group ${
 isActive
 ? "text-white bg-gradient-to-r from-blue-600 to-indigo-600 shadow-sm shadow-blue-600/30 border border-blue-500/80"
 : "text-slate-700 hover:text-blue-600 hover:bg-white/90"
 }`}
 >
 <IconComp className={`w-3.5 h-3.5 shrink-0 transition-transform duration-200 ${isActive ? "text-white" : "text-blue-600 group-hover:scale-110"}`} />
 <span>{isArabic ? p.name : p.nameEn}</span>
 </button>
 );
 })}
 </nav>

 {/* Action CTAs (Call + WhatsApp + Language + Mobile Toggle) */}
 <div className="flex items-center gap-1 sm:gap-2 shrink-0 z-10">
 {/* Direct Call Button */}
 <a
 id="topbar-call-btn"
 href={`tel:${contact.phone}`}
 aria-label={isArabic ? `اتصل بنا هاتفياً على الرقم ${contact.phoneFormatted}` : `Call us directly at ${contact.phoneFormatted}`}
 className="group relative text-xs p-2 sm:px-3 sm:py-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-extrabold rounded-xl flex items-center gap-1.5 transition-all duration-200 shadow-sm shadow-blue-600/25 border border-blue-500 active:scale-95 overflow-hidden whitespace-nowrap shrink-0"
 >
 <span className="relative z-10 flex items-center gap-1.5">
 <Phone className="w-3.5 h-3.5 text-white animate-bounce shrink-0" />
 <span className="font-mono hidden xl:inline text-white font-bold whitespace-nowrap">{contact.phoneFormatted}</span>
 <span className="hidden sm:inline xl:hidden text-white font-extrabold text-[11px] whitespace-nowrap">{isArabic ? "اتصل" : "Call"}</span>
 </span>
 <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/25 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
 </a>

 {/* WhatsApp Direct Button */}
 <a
 id="topbar-whatsapp-btn"
 href={contact.whatsapp}
 target="_blank"
 rel="noreferrer"
 aria-label={isArabic ? "تواصل معنا فوراً عبر واتساب قاعة الياقوت" : "Chat with Al-Yaqout directly on WhatsApp"}
 className="group relative text-xs p-2 sm:px-3 sm:py-2 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-extrabold rounded-xl flex items-center gap-1.5 transition-all duration-200 shadow-sm shadow-emerald-600/25 border border-emerald-500 active:scale-95 overflow-hidden whitespace-nowrap shrink-0"
 title={isArabic ? "تواصل عبر الواتساب" : "WhatsApp Inquiry"}
 >
 <span className="relative z-10 flex items-center gap-1.5">
 <svg className="w-3.5 h-3.5 fill-current text-white shrink-0" viewBox="0 0 24 24">
 <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.205 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.882-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
 </svg>
 <span className="hidden sm:inline text-white font-bold whitespace-nowrap">{isArabic ? "واتساب" : "WhatsApp"}</span>
 </span>
 <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/25 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
 </a>

 {/* Language Switcher - visible on sm and up, embedded in drawer for mobile */}
 <button
 id="lang-switcher"
 onClick={() => setIsArabic(!isArabic)}
 aria-label={isArabic ? "التغيير إلى اللغة الإنجليزية" : "Switch site language to Arabic"}
 className="hidden sm:flex text-[11px] sm:text-xs font-bold px-2 sm:px-2.5 py-1.5 sm:py-2 rounded-xl border border-slate-200 bg-slate-50 hover:bg-blue-50 hover:border-blue-300 text-slate-700 hover:text-blue-700 transition cursor-pointer shadow-2xs items-center gap-1 shrink-0"
 >
 <Globe className="w-3.5 h-3.5 text-blue-600 shrink-0" />
 <span>{isArabic ? "English" : "العربية"}</span>
 </button>

 {/* Mobile / Tablet Hamburger Trigger */}
 <button
 id="mobile-menu-toggle"
 onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
 className="p-2 rounded-xl border border-blue-200 bg-blue-50 text-blue-700 xl:hidden hover:bg-blue-100 cursor-pointer transition-colors shadow-2xs flex items-center justify-center shrink-0"
 aria-label={isMobileMenuOpen ? (isArabic ? "إغلاق قائمة التنقل الجانبية" : "Close navigation drawer") : (isArabic ? "فتح قائمة التنقل الجانبية" : "Open navigation drawer")}
 >
 <Menu className="w-5 h-5 text-blue-600 transition-transform duration-200" />
 </button>
 </div>
 </div>
 </header>

 {/* Mobile / Tablet Slide-over Side Drawer & Backdrop Overlay */}
 <AnimatePresence>
 {isMobileMenuOpen && (
 <div className="fixed inset-0 z-[100] xl:hidden overflow-hidden">
 {/* Dimmed backdrop to close on click outside */}
 <motion.div
 initial={{ opacity: 0 }}
 animate={{ opacity: 1 }}
 exit={{ opacity: 0 }}
 onClick={() => setIsMobileMenuOpen(false)}
 role="button"
 tabIndex={0}
 aria-label={isArabic ? "إغلاق قائمة التنقل الجانبية" : "Close navigation menu overlay"}
 onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') setIsMobileMenuOpen(false); }}
 className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm cursor-pointer"
 />
 
 {/* Side Panel */}
 <motion.div
 initial={{ x: isArabic ? "100%" : "-100%" }}
 animate={{ x: 0 }}
 exit={{ x: isArabic ? "100%" : "-100%" }}
 transition={{ type: "spring", damping: 28, stiffness: 280 }}
 style={{ direction: isArabic ? "rtl" : "ltr" }}
 className={`fixed top-0 bottom-0 ${
 isArabic ? "right-0 border-l" : "left-0 border-r"
 } w-80 max-w-[85vw] bg-white border-blue-100 shadow-2xl z-[101] flex flex-col justify-between overflow-y-auto`}
 >
 {/* Side Drawer Header */}
 <div className="p-4 sm:p-5 border-b border-slate-100 flex items-center justify-between bg-gradient-to-r from-blue-50/50 to-indigo-50/50">
 <div className="flex items-center gap-2.5">
 <SapphireLogo size={32} glow={false} />
 <div className="flex flex-col">
 <span className="text-xs font-black text-slate-900 font-serif">
 {isArabic ? "قاعة الياقوت" : "Al-Yaqout Hall"}
 </span>
 <span className="text-[10px] text-blue-700 font-bold flex items-center gap-1">
 <Sparkles className="w-2.5 h-2.5 text-amber-500 fill-amber-400" />
 <span>{isArabic ? "قائمة التنقل الجانبية" : "Navigation Menu"}</span>
 </span>
 </div>
 </div>

 <button
 onClick={() => setIsMobileMenuOpen(false)}
 aria-label={isArabic ? "إغلاق القائمة" : "Close menu"}
 className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 rounded-full transition cursor-pointer"
 >
 <X className="w-5 h-5" />
 </button>
 </div>

 {/* Side Drawer Menu Navigation Links */}
 <div className="p-3.5 sm:p-4 flex-1 space-y-1.5 overflow-y-auto">
 <nav aria-label={isArabic ? "قائمة التنقل الجانبية" : "Side Navigation Links"} className="space-y-1">
 {pages.map((p) => {
 const IconComp = p.icon;
 const isActive = currentPage === p.id;
 return (
 <button
 key={p.id}
 onClick={() => handleNavigate(p.id)}
 aria-label={isArabic ? `الانتقال إلى قسم ${p.name}` : `Navigate to ${p.nameEn}`}
 className={`w-full py-3 px-3.5 rounded-2xl text-xs font-extrabold transition-all duration-200 flex items-center justify-between active:scale-[0.98] cursor-pointer ${
 isActive
 ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md shadow-blue-600/20"
 : "text-slate-700 hover:text-blue-700 hover:bg-blue-50/80"
 }`}
 >
 <div className="flex items-center gap-3">
 <div className={`p-1.5 rounded-xl transition-colors ${isActive ? "bg-white/20 text-white" : "bg-slate-100 text-blue-600"}`}>
 <IconComp className="w-4 h-4" />
 </div>
 <span className="text-xs font-bold">{isArabic ? p.name : p.nameEn}</span>
 </div>

 {isActive ? (
 <span className="text-[10px] bg-white/20 text-white font-extrabold px-2 py-0.5 rounded-full">
 {isArabic ? "نشط" : "Active"}
 </span>
 ) : (
 <ChevronRight className={`w-4 h-4 text-slate-400 ${isArabic ? "rotate-180" : ""}`} />
 )}
 </button>
 );
 })}
 </nav>
 </div>

 {/* Side Drawer Footer & Contact Actions */}
 <div className="p-4 border-t border-slate-100 bg-slate-50 space-y-3">
 {/* Language Switcher in Drawer */}
 <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-200/60">
 <span className="text-xs font-bold text-slate-500">{isArabic ? "اللغة / Language" : "Language"}</span>
 <button
 onClick={() => { setIsArabic(!isArabic); }}
 className="text-xs font-bold px-3 py-1.5 rounded-xl border border-slate-200 bg-white hover:bg-blue-50 text-slate-700 hover:text-blue-700 transition cursor-pointer flex items-center gap-1.5 shadow-2xs"
 >
 <Globe className="w-3.5 h-3.5 text-blue-600" />
 <span>{isArabic ? "English" : "العربية"}</span>
 </button>
 </div>

 {/* Direct Contact Buttons */}
 <div className="grid grid-cols-2 gap-2">
 <a
 href={`tel:${contact.phone}`}
 aria-label={isArabic ? `اتصل بنا هاتفياً على ${contact.phoneFormatted}` : `Call us directly at ${contact.phoneFormatted}`}
 className="py-2.5 px-2 bg-blue-600 hover:bg-blue-700 text-white font-extrabold rounded-xl text-xs flex items-center justify-center gap-1.5 shadow-sm active:scale-95"
 >
 <Phone className="w-3.5 h-3.5 shrink-0" />
 <span>{isArabic ? "اتصال هاتف" : "Call"}</span>
 </a>

 <a
 href={contact.whatsapp}
 target="_blank"
 rel="noreferrer"
 aria-label={isArabic ? "تواصل معنا مباشرة عبر واتساب" : "Chat with us directly on WhatsApp"}
 className="py-2.5 px-2 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold rounded-xl text-xs flex items-center justify-center gap-1.5 shadow-sm active:scale-95"
 >
 <svg className="w-3.5 h-3.5 fill-current text-white shrink-0" viewBox="0 0 24 24">
 <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.892-1.99-.001-3.951-.5-5.688-1.448l-6.205 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.882-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
 </svg>
 <span>{isArabic ? "واتساب" : "WhatsApp"}</span>
 </a>
 </div>

 {/* Location Tag */}
 <div className="flex items-center justify-center gap-1.5 text-[10px] text-slate-500 font-medium">
 <MapPin className="w-3 h-3 text-blue-600" />
 <span>{isArabic ? "جدة، أبحر الشمالية • طريق الملك سعود" : "North Obhur, Jeddah"}</span>
 </div>
 </div>
 </motion.div>
 </div>
 )}
 </AnimatePresence>

 {/* Main Content Render */}
 <main className="flex-1 max-w-7xl mx-auto px-4 py-8 w-full">
 <AnimatePresence mode="wait">
 <motion.div
 key={currentPage}
 initial={{ opacity: 0, y: 15 }}
 animate={{ opacity: 1, y: 0 }}
 transition={{ duration: 0.25 }}
 >
 {/* HOME PAGE */}
 {currentPage === "home" && (
 <div className="space-y-10 sm:space-y-12">
 {/* Hero Showcase Block - Full Background Image with White/Blue Glass Overlay & 3D Tilt/Parallax */}
 <motion.section 
 id="hero-section" 
 aria-label={isArabic ? "قسم الواجهة الرئيسية لقاعة الياقوت" : "Hero section of Al-Yaqout Hall"}
 onMouseMove={handleHeroMouseMove}
 onMouseLeave={handleHeroMouseLeave}
 style={{
 rotateX: heroRotateX,
 rotateY: heroRotateY,
 transformStyle: "preserve-3d" as const,
 }}
 className="relative rounded-2xl sm:rounded-3xl overflow-hidden border border-blue-100/80 shadow-2xl bg-slate-950 min-h-[480px] sm:min-h-[540px] md:min-h-[600px] flex items-center p-4 sm:p-8 md:p-12 my-1 sm:my-2 group/hero transition-all duration-300 [perspective:1000px] will-change-transform"
 >
 {/* Ambient Gentle Breathing Border Pulse Effect (Breathing when not hovering) */}
 <motion.div
 animate={{
 boxShadow: [
 "0 0 12px rgba(59, 130, 246, 0.2), inset 0 0 12px rgba(59, 130, 246, 0.15)",
 "0 0 28px rgba(99, 102, 241, 0.45), inset 0 0 22px rgba(99, 102, 241, 0.25)",
 "0 0 12px rgba(59, 130, 246, 0.2), inset 0 0 12px rgba(59, 130, 246, 0.15)",
 ],
 borderColor: [
 "rgba(147, 197, 253, 0.35)",
 "rgba(96, 165, 250, 0.8)",
 "rgba(147, 197, 253, 0.35)",
 ]
 }}
 transition={{
 duration: 3.2,
 repeat: Infinity,
 ease: "easeInOut"
 }}
 className="absolute -inset-px z-10 pointer-events-none rounded-2xl sm:rounded-3xl border group-hover/hero:opacity-20 transition-opacity duration-500"
 />

 {/* Smooth Framer-Motion Radial Gradient Glow-on-Hover Background */}
 <motion.div
 style={{ background: heroGlowBackground }}
 className="absolute inset-0 z-[1] pointer-events-none opacity-0 group-hover/hero:opacity-100 transition-opacity duration-500 rounded-2xl sm:rounded-3xl mix-blend-screen"
 />

 {/* Smooth Framer-Motion Radial Gradient Border Glow Pulse Overlay */}
 <motion.div
 style={{ background: heroBorderGlow }}
 className="absolute -inset-px z-20 pointer-events-none opacity-0 group-hover/hero:opacity-100 transition-opacity duration-500 rounded-2xl sm:rounded-3xl border border-blue-400/50 shadow-[0_0_35px_rgba(59,130,246,0.4)]"
 />
 
 {/* Full HD Background Image - Parallax Motion */}
 <motion.div 
 onClick={() => setIsHeroZoomModalOpen(true)} 
 onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') setIsHeroZoomModalOpen(true); }}
 role="button"
 tabIndex={0}
 aria-label={isArabic ? "عرض وتكبير صورة واجهة قاعة الياقوت بدقة عالية HD" : "Expand and view full HD image of Al-Yaqout venue"}
 style={{
 x: heroBgX,
 y: heroBgY,
 scale: 1.08,
 }}
 className="absolute -inset-4 z-0 cursor-pointer overflow-hidden group/heroimg"
 title={isArabic ? "اضغط لمعاينة الصورة بالكامل HD" : "Click to view full HD image"}
      >
        <img
          src="https://lh3.googleusercontent.com/d/1SED2cQu6gvqI-SWjEsTotPeLbNU1DcVj"
          srcSet={getImageSrcSet("https://lh3.googleusercontent.com/d/1SED2cQu6gvqI-SWjEsTotPeLbNU1DcVj")}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 100vw, 1600px"
          loading="lazy"
          decoding="async"
          alt="واجهة قاعة الياقوت واسترحتها بأبحر الشمالية"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center transition-all duration-1000 ease-out group-hover/hero:scale-105 group-hover/hero:brightness-105"
        />
        <div className={`absolute inset-0 ${isArabic ? "bg-gradient-to-l" : "bg-gradient-to-r"} from-slate-950/60 via-slate-950/25 to-transparent pointer-events-none transition-opacity duration-700`} />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-slate-950/15 pointer-events-none" />
      </motion.div>

 {/* Hero Overlay Content - Translucent Glass Cards with Parallax Depth */}
 <motion.div 
 className={`relative z-10 max-w-xl space-y-3 sm:space-y-4 p-1 sm:p-2 ${isArabic ? 'text-right' : 'text-left'}`} 
 style={{ 
 x: heroContentX,
 y: heroContentY,
 }}
 variants={containerVariants}
 initial="hidden"
 animate="visible"
 >
 <motion.div variants={itemVariants} className="inline-flex items-center gap-1.5 px-3 py-1 bg-slate-950/50 border border-blue-400/40 text-blue-200 rounded-full text-[10px] sm:text-xs font-mono font-extrabold tracking-wider backdrop-blur-md shadow-lg">
 <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
 <span>{isArabic ? "الموقع الرسمي • قاعة الياقوت" : "Official Website • Al-Yaqout Hall"}</span>
 </motion.div>

 <motion.h2 variants={itemVariants} className="text-2xl sm:text-3xl md:text-5xl font-black font-serif text-white leading-[1.2] tracking-tight [text-shadow:_0_4px_24px_rgba(0,0,0,0.9)]">
 {isArabic ? "تألق باحتفالك بلمسات" : "Celebrate Your Big Day with"}{" "}
 <span className="bg-gradient-to-r from-blue-300 via-sky-200 to-amber-200 bg-clip-text text-transparent">
 {isArabic ? "ماسية فاخرة" : "Diamond Luxury"}
 </span>
 </motion.h2>

 <motion.p variants={itemVariants} className="text-xs sm:text-sm md:text-base text-slate-100 font-medium leading-relaxed font-sans bg-slate-950/45 backdrop-blur-md p-3 sm:p-4 rounded-xl sm:rounded-2xl border border-white/20 shadow-xl [text-shadow:_0_1px_4px_rgba(0,0,0,0.8)]">
 {isArabic
 ? "نستقبلكم في أرقى قاعات المناسبات بأبحر الشمالية بجدة. نضمن لك ليلة لا تُنسى في تخرجك، خطوبتك، أو زفافك من خلال باقات الخدمات الشاملة والبوفيه المفتوح الماسي."
 : "Discover Jeddah's premier boutique venue in North Obhur. We offer all-inclusive catering, magical mirrored runways, and custom lighting."}
 </motion.p>

 {/* Quick Stats Badges - Translucent Glass Cards */}
 <motion.div variants={itemVariants} className="grid grid-cols-3 gap-2 sm:gap-3 border border-white/20 bg-slate-950/45 backdrop-blur-md rounded-xl sm:rounded-2xl p-2.5 sm:p-3 shadow-xl">
 <div className="text-right">
 <span className="text-sky-300 font-black text-xs sm:text-lg md:text-xl font-mono block">100 {isArabic ? "ضيف" : "Guests"}</span>
 <span className="text-slate-200 text-[9px] sm:text-xs font-bold block leading-tight">{isArabic ? "سعة المدعوين" : "Guests Capacity"}</span>
 </div>
 <div className="text-right">
 <span className="text-sky-300 font-black text-xs sm:text-lg md:text-xl font-mono block">5 {isArabic ? "عروض" : "Offers"}</span>
 <span className="text-slate-200 text-[9px] sm:text-xs font-bold block leading-tight">{isArabic ? "باقات أسعار" : "Packages"}</span>
 </div>
 <div className="text-right">
 <span className="text-sky-300 font-black text-xs sm:text-lg md:text-xl font-mono block">10M</span>
 <span className="text-slate-200 text-[9px] sm:text-xs font-bold block leading-tight">{isArabic ? "بوفيه مفتوح" : "Max Buffet"}</span>
 </div>
 </motion.div>

 <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-2.5 sm:gap-3 pt-1">
 <motion.button
 id="hero-book-now"
 onClick={() => handleNavigate("booking")}
 aria-label={isArabic ? "احجز موعداً مبدئياً لحفلكم في قاعة الياقوت" : "Book a provisional date for your event at Al-Yaqout Hall"}
 whileHover={{ scale: 1.02 }}
 whileTap={{ scale: 0.98 }}
 className="py-2.5 px-4 sm:py-3 sm:px-6 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-black rounded-xl transition shadow-xl shadow-blue-600/30 text-xs sm:text-sm flex items-center justify-center gap-2 cursor-pointer border border-blue-400/60 backdrop-blur-md"
 >
 <Calendar className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white" />
 <span>{isArabic ? "احجز موعداً مبدئياً" : "Book Date Draft"}</span>
 </motion.button>

 <button
 id="hero-planner-chat"
 onClick={() => handleNavigate("ai-planner")}
 aria-label={isArabic ? "تحدث مع المخطط الذكي لتنظيم باقة المناسبة" : "Talk to the AI Planner to customize your event package"}
 className="py-2.5 px-3.5 sm:py-3 sm:px-5 border border-white/30 rounded-xl bg-slate-950/40 hover:bg-slate-950/60 text-white font-extrabold transition text-xs sm:text-sm flex items-center justify-center gap-2 cursor-pointer backdrop-blur-md shadow-lg"
 >
 <MessageSquare className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-sky-300" />
 <span>{isArabic ? "تحدث مع المخطط الذكي" : "Talk to AI Planner"}</span>
 </button>
 </motion.div>
 </motion.div>

 {/* Bouncing Scroll Down Indicator at Bottom-Center */}
 <motion.div
 initial={{ opacity: 0, y: -8 }}
 animate={{ opacity: 1, y: [0, 6, 0] }}
 transition={{
 opacity: { duration: 0.6, delay: 0.4 },
 y: { repeat: Infinity, duration: 1.6, ease: "easeInOut" }
 }}
 onClick={() => {
 window.scrollBy({ top: 480, behavior: "smooth" });
 }}
 onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') window.scrollBy({ top: 480, behavior: "smooth" }); }}
 role="button"
 tabIndex={0}
 aria-label={isArabic ? "التمرير لأسفل لترتيب الأقسام والتفاصيل" : "Scroll down to explore venue details and sections"}
 className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center cursor-pointer group/scroll text-white/90 hover:text-white"
 title={isArabic ? "التمرير لأسفل لترتيب الأقسام" : "Scroll down to explore"}
 >
 <span className="text-[10px] font-extrabold tracking-wider text-slate-200 group-hover/scroll:text-blue-300 transition-colors drop-shadow-md mb-1">
 {isArabic ? "استكشف المزيد" : "Scroll down"}
 </span>
 <div className="p-1.5 rounded-full bg-slate-900/70 border border-white/30 backdrop-blur-md shadow-lg group-hover/scroll:border-blue-400 group-hover/scroll:bg-blue-600/60 transition-all">
 <ChevronDown className="w-4 h-4 text-white group-hover/scroll:scale-110 transition-transform" />
 </div>
 </motion.div>
 </motion.section>

 {/* FULLSCREEN LIGHTBOX MODAL FOR HERO IMAGE */}
 <AnimatePresence>
 {isHeroZoomModalOpen && (
 <motion.div
 initial={{ opacity: 0 }}
 animate={{ opacity: 1 }}
 exit={{ opacity: 0 }}
 className="fixed inset-0 z-50 bg-black/95 backdrop-blur-2xl flex flex-col p-4 sm:p-6"
 >
 {/* Modal Header */}
 <div className="flex items-center justify-between mb-3 text-white pb-3 border-b border-slate-800">
 <div className="flex items-center gap-2">
 <Sparkles className="w-5 h-5 text-blue-400 animate-pulse" />
 <h3 className="font-bold text-sm sm:text-base text-blue-300">
 {isArabic ? "معاينة واجهة قاعة الياقوت بالكامل HD" : "Full HD Al-Yaqout Venue Facade"}
 </h3>
 </div>
 <button
 onClick={() => setIsHeroZoomModalOpen(false)}
 aria-label={isArabic ? "إغلاق نافذة المعاينة المكبرة" : "Close enlarged preview modal"}
 className="p-2 bg-slate-800 hover:bg-slate-700 rounded-full text-slate-300 hover:text-white transition cursor-pointer"
 >
 <X className="w-5 h-5" />
 </button>
 </div>

 {/* Modal Zoomable Body */}
 <div className="flex-1 w-full h-full relative overflow-hidden flex items-center justify-center">
 <ZoomableImage
 src="https://lh3.googleusercontent.com/d/1SED2cQu6gvqI-SWjEsTotPeLbNU1DcVj"
 alt="صورة واجهة قاعة الياقوت واسترحتها بأبحر الشمالية كامله"
 isArabic={isArabic}
 />
 </div>
 </motion.div>
 )}
 </AnimatePresence>

 {/* Masonry Image Gallery with Category Filters */}
 <MasonryGallery isArabic={isArabic} onNavigate={handleNavigate} />

 {/* Highly Polished Home Details Component */}
 <HomeDetails isArabic={isArabic} onNavigate={handleNavigate} />

 {/* Frequently Asked Questions Section */}
 <FAQSection 
 isArabic={isArabic} 
 onNavigateToAI={() => handleNavigate("ai-planner")} 
 onNavigateToCalc={() => handleNavigate("calculator")} 
 />
 </div>
 )}

 {/* OFFERS & PACKAGES PAGE */}
 {currentPage === "packages" && (
 <PackagesSection
 isArabic={isArabic}
 onSelectOffer={handleSelectOffer}
 onNavigate={handleNavigate}
 />
 )}

 {/* DIAMOND BUFFET PAGE */}
 {currentPage === "buffet" && (
 <MenuExplorer isArabic={isArabic} onSelectOffer={handleSelectOffer} />
 )}

 {/* DEDICATED CLIENT REVIEWS PAGE */}
 {currentPage === "reviews" && (
 <div className="space-y-4 sm:space-y-8 animate-fadeIn" style={{ direction: isArabic ? "rtl" : "ltr" }}>
   {/* Dedicated Page Hero / Header Banner */}
   <div className="relative rounded-3xl bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 text-white p-6 sm:p-10 overflow-hidden shadow-2xl border border-blue-800/40">
     <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>
     <div className="relative z-10 text-center max-w-3xl mx-auto space-y-3">
       <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-blue-500/20 border border-blue-400/40 text-blue-200 rounded-full text-xs font-bold shadow-lg backdrop-blur-md">
         <Star className="w-4 h-4 fill-amber-400 text-amber-400 animate-pulse" />
         <span>{isArabic ? "سجل التقييمات والتوصيات الموثقة 100%" : "100% Authentic Verified Client Testimonials"}</span>
       </div>
       <h2 className="text-2xl sm:text-3xl md:text-5xl font-black font-serif text-white tracking-tight leading-tight">
         {isArabic ? "صفحة آراء وتجارب العملاء" : "Client Reviews & Host Testimonials"}
       </h2>
       <p className="text-slate-300 text-xs sm:text-sm md:text-base leading-relaxed max-w-2xl mx-auto font-sans">
         {isArabic
           ? "مساحة خاصة مكرسة لاستعراض تقييمات وتجارب عوائلنا ومستضيفينا الكرام بعد تنظيم حفلات التخرج، الملكة، الخطوبة، والمناسبات السعيدة في قاعة الياقوت بأبحر الشمالية."
           : "A dedicated page celebrating authentic host reviews and ratings from families who celebrated their weddings, graduations, and engagements at Al-Yaqout Hall in North Obhur."}
       </p>

       {/* Quick Stat Highlights */}
       <div className="pt-4 grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-xl mx-auto text-center">
         <div className="p-3 bg-white/10 backdrop-blur-md rounded-2xl border border-white/15">
           <span className="text-amber-400 font-extrabold text-lg sm:text-2xl font-mono block">5.0 ★</span>
           <span className="text-[10px] text-slate-300 block">{isArabic ? "التقييم العام" : "Overall Rating"}</span>
         </div>
         <div className="p-3 bg-white/10 backdrop-blur-md rounded-2xl border border-white/15">
           <span className="text-blue-300 font-extrabold text-lg sm:text-2xl font-mono block">30+</span>
           <span className="text-[10px] text-slate-300 block">{isArabic ? "رأي موثق" : "Verified Reviews"}</span>
         </div>
         <div className="p-3 bg-white/10 backdrop-blur-md rounded-2xl border border-white/15">
           <span className="text-emerald-300 font-extrabold text-lg sm:text-2xl font-mono block">100%</span>
           <span className="text-[10px] text-slate-300 block">{isArabic ? "رضا المستضيفين" : "Host Satisfaction"}</span>
         </div>
         <div className="p-3 bg-white/10 backdrop-blur-md rounded-2xl border border-white/15">
           <span className="text-sky-300 font-extrabold text-lg sm:text-2xl font-mono block">HD</span>
           <span className="text-[10px] text-slate-300 block">{isArabic ? "لقطات حقيقية" : "Real Event Shots"}</span>
         </div>
       </div>
     </div>
   </div>

   {/* Dedicated Testimonials Component */}
   <TestimonialsSection isArabic={isArabic} onNavigate={handleNavigate} />
 </div>
 )}

 {/* FLOORPLAN PLANNER PAGE */}
 {currentPage === "seating" && (
 <HallPlanner isArabic={isArabic} />
 )}

 {/* COST ESTIMATOR CALCULATOR PAGE */}
 {currentPage === "calculator" && (
 <Calculator
 isArabic={isArabic}
 selectedOfferId={selectedOfferId}
 onSelectOffer={(id) => setSelectedOfferId(id)}
 />
 )}

 {/* BOOKING CALENDAR & DIRECTIONS PAGE */}
 {currentPage === "booking" && (
 <div className="space-y-12">
 {/* Intro Title */}
 <div className="text-center max-w-xl mx-auto space-y-1">
 <span className="text-[10px] text-blue-600 font-mono tracking-widest uppercase font-bold">{isArabic ? "خطوتك الأولى لليلتك الكبرى" : "BOOK DATE DRAFT"}</span>
 <h2 className="text-2xl md:text-4xl font-bold font-serif text-slate-900">
 {isArabic ? "طلب حجز موعد ومعاينة ومعلومات الموقع" : "Draft Booking request & Directions"}
 </h2>
 <p className="text-xs text-slate-500">
 {isArabic
 ? "اختر التاريخ المفضل ونوع العرض المبدئي لإثبات الحجز، وتصفح خرائط الموقع التفصيلية."
 : "Register your preferred timing draft and easily locate our high-end Obhur villa."}
 </p>
 </div>

 {/* Calendar Component */}
 <BookingCalendar
 isArabic={isArabic}
 selectedOfferId={selectedOfferId}
 />

 {/* Map, Directions & Accessibility */}
 <section id="location-section" className="bg-white border border-slate-200/80 rounded-3xl p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-sm">
 {/* Location Content */}
 <div className="lg:col-span-5 space-y-4" style={{ direction: isArabic ? "rtl" : "ltr" }}>
 <span className="text-xs font-mono text-blue-600 font-bold uppercase tracking-widest">{isArabic ? "موقع استثنائي في أبحر الشمالية" : "OUR PREMIUM LOCATION"}</span>
 <h4 className="text-xl md:text-2xl font-bold font-serif text-slate-900">
 {isArabic ? "أين تقع قاعة الياقوت؟" : "How to Find Al-Yaqout Hall?"}
 </h4>
 <p className="text-xs md:text-sm text-slate-600 leading-relaxed">
 {isArabic
 ? `تتميز القاعة بموقعها الاستراتيجي الهادئ والسهل في جدة، حي أبحر الشمالية، شارع الملك سعود، خلف محطة بترومين مباشرة. يسهل الوصول إليها ومواقفها واسعة ومريحة لجميع المدعوين.`
 : `We are located in North Obhur, King Saud Road, Jeddah. Centered in a calm, modern neighborhood with excellent accessibility and ample secure parking spaces for your guests.`}
 </p>

 <div className="space-y-2.5 pt-2 text-xs md:text-sm">
 <div className="flex items-start gap-2.5 text-slate-700">
 <MapPin className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
 <span>{isArabic ? contact.locationAr : contact.locationEn}</span>
 </div>
 <div className="flex items-center gap-2.5 text-slate-700">
 <Clock className="w-4 h-4 text-blue-600 shrink-0" />
 <span>{isArabic ? "متاحة طوال أيام الأسبوع للمعاينة والحجز" : "Open daily for viewings and reservation consults"}</span>
 </div>
 </div>

 <div className="pt-4 flex flex-col sm:flex-row gap-3">
 <a
 id="maps-google-link-page"
 href={contact.coordinateLink}
 target="_blank"
 rel="noreferrer"
 className="py-2.5 px-5 bg-slate-50 hover:bg-slate-100 border border-slate-200 hover:border-blue-300 text-slate-700 hover:text-blue-600 font-bold text-xs rounded-xl transition flex items-center justify-center gap-2 cursor-pointer text-center shadow-sm"
 >
 <ExternalLink className="w-4 h-4" />
 {isArabic ? "افتح في خرائط جوجل" : "Open Google Maps"}
 </a>
 <a
 id="maps-whatsapp-location-page"
 href={contact.whatsapp}
 target="_blank"
 rel="noreferrer"
 className="py-2.5 px-5 bg-emerald-500/5 hover:bg-emerald-500/10 border border-emerald-200 hover:border-emerald-500 text-emerald-600 font-bold text-xs rounded-xl transition flex items-center justify-center gap-2 cursor-pointer text-center shadow-sm"
 >
 <Phone className="w-4 h-4" />
 {isArabic ? "اطلب الموقع عبر الواتساب" : "Request Location via WhatsApp"}
 </a>
 </div>
 </div>

 {/* Map Preview Card */}
 <div className="lg:col-span-7">
 <InteractiveMap isArabic={isArabic} />
 </div>
 </section>
 </div>
 )}

 {/* CLIENT DASHBOARD PAGE */}
 {currentPage === "dashboard" && (
 <ClientDashboard isArabic={isArabic} onNavigate={handleNavigate} />
 )}

 {/* ADMIN DASHBOARD PAGE */}
 {currentPage === "admin" && (
 <AdminDashboard 
 isArabic={isArabic} 
 onNavigate={handleNavigate} 
 onRefreshGlobalData={handleRefreshGlobalData} 
 />
 )}

 {/* AI WEDDING PLANNER PAGE */}
 {currentPage === "ai-planner" && (
 <div className="space-y-8">
 {/* Intro details */}
 <div className="text-center max-w-xl mx-auto space-y-1">
 <span className="text-[10px] text-blue-600 font-mono tracking-widest uppercase font-bold">{isArabic ? "المساعد الذكي الفوري" : "24/7 EVENT ASSISTANT"}</span>
 <h2 className="text-2xl md:text-4xl font-bold font-serif text-slate-900">
 {isArabic ? "تحدث مع ياقوت: مستشار حفلاتكم الذكي" : "Consult Yaqout, Your Event Assistant"}
 </h2>
 <p className="text-xs text-slate-500">
 {isArabic
 ? "اطرح أي أسئلة تخص الباقات، الأسعار، تنوع الأطباق أو سعة الكراسي، واحصل على استشارات تخطيط فورية."
 : "Ask about pricing, buffet menus, capacity layout plans, or weekend booking policies immediately."}
 </p>
 </div>

 {/* Full screen planner chatbot container */}
 <div className="bg-[#020617] border border-amber-500/20 rounded-3xl p-2 sm:p-4 shadow-2xl h-[680px] overflow-hidden flex flex-col">
 <div className="flex-1 h-full overflow-hidden">
 <AIPlanner isArabic={isArabic} onSelectOffer={handleSelectOffer} />
 </div>
 </div>
 </div>
 )}
 </motion.div>
 </AnimatePresence>
 </main>

 {/* Embedded Intelligent Planner floating button/widget on HOME or other pages */}
 {currentPage !== "ai-planner" && (
 <>
 {/* Floating Chat Widget */}
 <AnimatePresence>
 {isFloatingChatOpen && (
 <motion.div
 initial={{ opacity: 0, scale: 0.9, y: 50 }}
 animate={{ opacity: 1, scale: 1, y: 0 }}
 exit={{ opacity: 0, scale: 0.9, y: 50 }}
 className={`fixed bottom-5 z-50 w-[360px] sm:w-[400px] h-[520px] shadow-2xl ${
 isArabic ? "left-5" : "right-5"
 }`}
 >
 <div className="relative h-full flex flex-col bg-white border border-slate-200/80 rounded-2xl overflow-hidden shadow-2xl">
 {/* Floating Chat Header with Close */}
 <div className="absolute top-4 right-4 z-50">
 <button
 id="floating-chat-close-btn"
 onClick={() => setIsFloatingChatOpen(false)}
 className="p-1.5 rounded-lg bg-slate-100/80 text-slate-500 hover:text-slate-800 transition hover:bg-slate-200"
 title="Close AI Planner"
 >
 <X className="w-4 h-4" />
 </button>
 </div>

 {/* Chat embed */}
 <div className="flex-1">
 <AIPlanner isArabic={isArabic} onSelectOffer={handleSelectOffer} />
 </div>
 </div>
 </motion.div>
 )}
 </AnimatePresence>

 {/* Trigger floating button */}
 {!isFloatingChatOpen && (
 <button
 id="floating-chat-trigger"
 onClick={() => setIsFloatingChatOpen(true)}
 className={`fixed z-40 p-4 rounded-full bg-gradient-to-r from-blue-600 via-blue-500 to-blue-700 text-white hover:scale-105 shadow-xl shadow-blue-600/30 transition cursor-pointer flex items-center justify-center gap-2 border border-blue-400 ${
 isArabic ? "left-5" : "right-5"
 } ${
 currentPage === "calculator" ? "bottom-20 lg:bottom-5" : "bottom-5"
 }`}
 >
 <Sparkles className="w-5 h-5 animate-pulse text-white" />
 <span className="text-xs font-black hidden sm:inline">{isArabic ? "خطط بالذكاء الاصطناعي" : "Plan with AI"}</span>
 </button>
 )}

 {/* Mobile-Only Floating WhatsApp Button */}
 <a
 id="mobile-floating-whatsapp-btn"
 href={contact.whatsapp}
 target="_blank"
 rel="noreferrer"
 className={`fixed z-40 sm:hidden py-3 px-4 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white shadow-xl shadow-emerald-600/35 transition active:scale-95 flex items-center justify-center gap-2 border border-emerald-400 ${
 isArabic ? "right-4" : "left-4"
 } ${
 currentPage === "calculator" ? "bottom-20" : "bottom-5"
 }`}
 aria-label={isArabic ? "تواصل عبر الواتساب" : "Contact on WhatsApp"}
 >
 <span className="relative flex h-2.5 w-2.5">
 <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-200 opacity-75"></span>
 <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-white"></span>
 </span>
 <svg className="w-4 h-4 fill-current text-white shrink-0" viewBox="0 0 24 24">
 <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.205 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.882-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
 </svg>
 <span className="text-[11px] font-black tracking-wide">{isArabic ? "تواصل واتساب" : "WhatsApp"}</span>
 </a>
 </>
 )}

 {/* Complete Footer */}
 <footer id="footer-section" className="bg-slate-50 border-t border-blue-100 text-slate-700 py-12 px-4 mt-8">
 <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 border-b border-slate-200/80 pb-10">
 <div className="space-y-3 text-right md:text-right" style={{ direction: isArabic ? "rtl" : "ltr" }}>
 <div className="flex items-center gap-2.5">
 <SapphireLogo size={28} glow={false} />
 <h5 className="font-extrabold font-sans text-sm text-slate-900 tracking-wide">
 {isArabic ? "قاعة الياقوت" : "Al-Yaqout Hall"}
 </h5>
 </div>
 <p className="text-xs text-slate-500 leading-relaxed font-sans">
 {isArabic
 ? "نوفر لكم أجواء فخمة ومريحة تليق بليالي العمر وحفلات التخرج السعيدة بمحيط أبحر الشمالية بجدة."
 : "A luxury boutique venue for wedding events, social gatherings, and graduation parties in Jeddah."}
 </p>
 </div>

 <div className="space-y-2 text-right md:text-right" style={{ direction: isArabic ? "rtl" : "ltr" }}>
 <h6 className="text-[10px] text-blue-600 uppercase tracking-widest font-mono font-bold">{isArabic ? "روابط سريعة" : "QUICK LINKS"}</h6>
 <ul className="space-y-1.5 text-xs text-slate-600">
 {pages.map((p) => (
 <li key={p.id}>
 <button
 onClick={() => handleNavigate(p.id)}
 className="hover:text-blue-600 transition cursor-pointer text-right text-xs font-medium"
 >
 {isArabic ? p.name : p.nameEn}
 </button>
 </li>
 ))}
 </ul>
 </div>

 <div className="space-y-3 text-right md:text-right" style={{ direction: isArabic ? "rtl" : "ltr" }}>
 <h6 className="text-[10px] text-blue-600 uppercase tracking-widest font-mono font-bold">{isArabic ? "تواصل وحجوزات" : "BOOKINGS & INQUIRIES"}</h6>
 <div className="text-xs space-y-1 text-slate-600 font-mono">
 <p>{isArabic ? "الجوال الموحد:" : "Phone:"} <a href={`tel:${contact.phone}`} className="hover:text-blue-600 font-bold transition">{contact.phoneFormatted}</a></p>
 <p>{isArabic ? "واتساب متاح:" : "WhatsApp:"} <a href={contact.whatsapp} target="_blank" rel="noreferrer" className="hover:text-emerald-600 font-bold transition">{contact.phoneFormatted}</a></p>
 <p className="text-[11px] text-slate-600 font-bold leading-normal font-sans">{isArabic ? "جدة، حي أبحر الشمالية، طريق الملك سعود، خلف محطة بترومين" : "Jeddah, Abhur Al-Shamaliyah, King Saud Road, Behind Petromin Station"}</p>
 </div>
 </div>
 </div>

 <div className="max-w-7xl mx-auto pt-8 flex flex-col md:flex-row items-center justify-between text-slate-500 text-xs font-sans font-medium">
 <span>
 © {new Date().getFullYear()} {isArabic ? "قاعة الياقوت الماسية بجدة. جميع الحقوق محفوظة." : "Al-Yaqout celebrations venue. All rights reserved."}
 </span>
 <span className="text-[10px] font-mono mt-2 md:mt-0 text-slate-400">
 {isArabic ? "تصميم وتطوير تفاعلي متقدم بالذكاء الاصطناعي" : "Developed with Gemini AI Studio Build"}
 </span>
 </div>
 </footer>
 </div>
 </ToastProvider>
 );
}
