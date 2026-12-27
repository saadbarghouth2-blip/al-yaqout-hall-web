import React, { useState, useEffect } from "react";
import { 
 Calendar, Clock, Sparkles, Award, Volume2, ShieldCheck, Heart, 
 CheckCircle2, ChevronRight, RefreshCw, Sliders, Play, Pause, Music, 
 Settings, Plus, Minus, Coffee, Zap, HelpCircle, Calculator, FileText
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { OFFERS } from "../data";
import { useToast } from "../context/ToastContext";
import BookingSimulator from "./BookingSimulator";

interface ClientDashboardProps {
 isArabic: boolean;
 onNavigate: (page: string) => void;
}

interface BookingData {
 ref: string;
 name: string;
 phone: string;
 date: string;
 offerId: number;
 guestsCount: number;
 timestamp: string;
 isConfirmed?: boolean;
}

export default function ClientDashboard({ isArabic, onNavigate }: ClientDashboardProps) {
 const toast = useToast();
 
 // Real bookings from localStorage
 const [bookings, setBookings] = useState<BookingData[]>([]);
 const [activeBooking, setActiveBooking] = useState<BookingData | null>(null);
 
 // Real-time countdown state
 const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
 const [isCountdownActive, setIsCountdownActive] = useState<boolean>(false);

 // Dashboard Navigation Mode ("hub" or "simulator")
 const [dashboardMode, setDashboardMode] = useState<"hub" | "simulator">("simulator");

 // Active service section interaction state
 const [activeServiceTab, setActiveServiceTab] = useState<string>("decor");

 // Interactive Widgets States
 // 1. Decor
 const [koushaTheme, setKoushaTheme] = useState<string>("golden");
 const [backlightBrightness, setBacklightBrightness] = useState<number>(80);
 const [flowerType, setFlowerType] = useState<string>("classic_white");

 // 2. Buffet
 const [appetizers, setAppetizers] = useState({
 grapeLeaves: true,
 hummus: true,
 fattoush: true,
 tabbouleh: false,
 kibbeh: true
 });
 const [fountainActive, setFountainActive] = useState<boolean>(true);
 const [cakeFlavor, setCakeFlavor] = useState<string>("vanilla_fruits");

 // 3. Audio
 const [playlistMood, setPlaylistMood] = useState<string>("graduation_hype");
 const [volume, setVolume] = useState<number>(75);
 const [isEqPlaying, setIsEqPlaying] = useState<boolean>(false);

 // 4. Special FX
 const [smokeDensity, setSmokeDensity] = useState<string>("medium");
 const [incenseType, setIncenseType] = useState<string>("oud_royal");
 const [spotlightColor, setSpotlightColor] = useState<string>("gold");

 // 5. VIP Suite
 const [acTemperature, setAcTemperature] = useState<number>(20);
 const [suiteLighting, setSuiteLighting] = useState<string>("makeup");

 // 6. Hospitality
 const [coffeeBlend, setCoffeeBlend] = useState<string>("cardamom");
 const [teaSweetness, setTeaSweetness] = useState<string>("medium_sugar");

 // Load bookings and handle confirmation state
 useEffect(() => {
 const fetchBookings = () => {
 const saved = localStorage.getItem("alyoqut_bookings");
 let list: BookingData[] = saved ? JSON.parse(saved) : [];
 
 // Auto-add "Confirmed" flag to stored bookings if not present, for representation
 list = list.map((b, i) => ({
 ...b,
 isConfirmed: b.isConfirmed !== undefined ? b.isConfirmed : i === 0 // Make the first one confirmed by default
 }));

 setBookings(list);

 // Select the upcoming confirmed booking
 const confirmedFutureBooking = list.find(b => {
 const bDate = new Date(b.date);
 const now = new Date();
 now.setHours(0, 0, 0, 0);
 return b.isConfirmed && bDate >= now;
 });

 if (confirmedFutureBooking) {
 setActiveBooking(confirmedFutureBooking);
 } else if (list.length > 0) {
 // If there are bookings but none confirmed or all in the past, just take the first one
 setActiveBooking(list[0]);
 } else {
 setActiveBooking(null);
 }
 };

 fetchBookings();
 
 // Listen to localstorage updates if any
 window.addEventListener("storage", fetchBookings);
 return () => window.removeEventListener("storage", fetchBookings);
 }, []);

 // Load a mock confirmed booking for demonstration
 const handleLoadDemoBooking = () => {
 // Generate a date exactly 5 days, 8 hours, and 30 minutes from now
 const demoDate = new Date();
 demoDate.setDate(demoDate.getDate() + 5);
 demoDate.setHours(demoDate.getHours() + 8);
 
 const formattedMonth = String(demoDate.getMonth() + 1).padStart(2, "0");
 const formattedDay = String(demoDate.getDate()).padStart(2, "0");
 const dateStr = `${demoDate.getFullYear()}-${formattedMonth}-${formattedDay}`;

 const demo: BookingData = {
 ref: "YAQ-998822",
 name: isArabic ? "أميرة الحربي" : "Ameera Al-Harbi",
 phone: "0546565410",
 date: dateStr,
 offerId: 3,
 guestsCount: 65,
 timestamp: new Date().toISOString(),
 isConfirmed: true
 };

 // Save to local storage so it persists
 const saved = localStorage.getItem("alyoqut_bookings");
 const list: BookingData[] = saved ? JSON.parse(saved) : [];
 
 // Check if demo already exists
 if (!list.some(b => b.ref === demo.ref)) {
 list.push(demo);
 localStorage.setItem("alyoqut_bookings", JSON.stringify(list));
 }

 setBookings(list);
 setActiveBooking(demo);

 toast.success(
 "Demo confirmed booking has been loaded! Check out the real-time countdown.",
 "تم تحميل حجز تجريبي مؤكد بنجاح! تصفح العداد التنازلي المباشر الآن.",
 "Demo Loaded",
 "تم تحميل العرض التجريبي"
 );
 };

 // Clear demo / all bookings
 const handleClearBookings = () => {
 localStorage.removeItem("alyoqut_bookings");
 setBookings([]);
 setActiveBooking(null);
 setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
 setIsCountdownActive(false);

 toast.info(
 "Local bookings database has been cleared.",
 "تم تفريغ سجل الحجوزات المحلية بنجاح.",
 "Database Cleared",
 "تم مسح السجل"
 );
 };

 // Countdown timer logic based on active booking date
 useEffect(() => {
 if (!activeBooking) {
 setIsCountdownActive(false);
 return;
 }

 // Since we only store "YYYY-MM-DD", we assume the event starts at 5:00 PM (17:00)
 const targetDateStr = `${activeBooking.date}T17:00:00`;
 const targetTime = new Date(targetDateStr).getTime();

 const updateTimer = () => {
 const now = new Date().getTime();
 const difference = targetTime - now;

 if (difference <= 0) {
 setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
 setIsCountdownActive(false);
 } else {
 setTimeLeft({
 days: Math.floor(difference / (1000 * 60 * 60 * 24)),
 hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
 minutes: Math.floor((difference / 1000 / 60) % 60),
 seconds: Math.floor((difference / 1000) % 60),
 });
 setIsCountdownActive(true);
 }
 };

 updateTimer();
 const interval = setInterval(updateTimer, 1000);

 return () => clearInterval(interval);
 }, [activeBooking]);

 const chosenOffer = activeBooking ? (OFFERS.find(o => o.id === activeBooking.offerId) || OFFERS[2]) : OFFERS[2];

 // Helper for rendering interactive service sections list
 const serviceSections = [
 {
 id: "decor",
 titleAr: "الكوشة وتنسيق الصالة",
 titleEn: "Stage & Floral Decor",
 icon: Award,
 color: "from-amber-500 to-yellow-600",
 bgLight: "bg-amber-50/50 border-amber-100",
 accentText: "text-amber-700"
 },
 {
 id: "buffet",
 titleAr: "البوفيه الماسي المفتوح",
 titleEn: "Diamond Buffet Spread",
 icon: Heart,
 color: "from-rose-500 to-pink-600",
 bgLight: "bg-rose-50/50 border-rose-100",
 accentText: "text-rose-700"
 },
 {
 id: "audio",
 titleAr: "الدي جي والنظام الصوتي",
 titleEn: "DJ & Surround Sound",
 icon: Volume2,
 color: "from-blue-500 to-indigo-600",
 bgLight: "bg-blue-50/50 border-blue-100",
 accentText: "text-blue-700"
 },
 {
 id: "special_fx",
 titleAr: "كشاف الزفة والمؤثرات",
 titleEn: "Zaffah Spot & Special FX",
 icon: Sparkles,
 color: "from-purple-500 to-fuchsia-600",
 bgLight: "bg-purple-50/50 border-purple-100",
 accentText: "text-purple-700"
 },
 {
 id: "vip_suite",
 titleAr: "جناح كبار الشخصيات والتحضير",
 titleEn: "Graduates VIP Suite",
 icon: ShieldCheck,
 color: "from-emerald-500 to-teal-600",
 bgLight: "bg-emerald-50/50 border-emerald-100",
 accentText: "text-emerald-700"
 },
 {
 id: "hospitality",
 titleAr: "الضيافة والخدمة العربية",
 titleEn: "Arabic Hospitality",
 icon: Coffee,
 color: "from-amber-600 to-orange-700",
 bgLight: "bg-amber-100/30 border-amber-200",
 accentText: "text-amber-800"
 }
 ];

 return (
 <div id="client-dashboard-root" className="space-y-8" style={{ direction: isArabic ? "rtl" : "ltr" }}>
 
 {/* Dashboard Main Banner */}
 <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-slate-900 via-slate-950 to-blue-950 text-white p-6 md:p-8 border border-slate-800 shadow-xl">
 {/* Absolute Glowing Pattern Background */}
 <div className="absolute top-0 right-0 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>
 <div className="absolute bottom-0 left-0 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"></div>

 <div className="relative flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 z-10">
 <div className="space-y-2">
 <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-500/10 border border-blue-500/20 text-blue-400 rounded-full text-[10px] font-mono font-bold tracking-wider uppercase">
 <Sparkles className="w-3.5 h-3.5 text-blue-400 animate-pulse" />
 {isArabic ? "بوابة العميل الرقمية الموحدة" : "Al-Yaqout Client Hub"}
 </span>
 <h2 className="text-2xl md:text-3xl font-bold font-serif leading-tight">
 {activeBooking ? (
 isArabic ? (
 <>أهلاً بك، <span className="text-blue-400 font-sans">{activeBooking.name}</span> </>
 ) : (
 <>Welcome back, <span className="text-blue-400 font-sans">{activeBooking.name}</span> </>
 )
 ) : (
 isArabic ? "لوحة التحكم وإدارة التجهيزات الرقمية" : "Client Portal & Setup Dashboard"
 )}
 </h2>
 <p className="text-slate-400 text-xs max-w-xl leading-relaxed">
 {isArabic 
 ? "من هنا يمكنك متابعة حالة حجزك، الاطلاع على تفاصيل الفاتورة، وتخصيص كافة خدمات الحفل التفاعلية كالكوشة والدي جي والبوفيه لتناسب ذوقك الرفيع."
 : "Manage your reservation, track billing details, and customize your celebration setup (Kousha, DJ playlist, buffet list) to match your exquisite style."}
 </p>
 </div>

 <div className="flex flex-wrap gap-3 self-start lg:self-auto">
 {!activeBooking && (
 <button
 id="db-load-demo-btn"
 onClick={handleLoadDemoBooking}
 className="py-2.5 px-4 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs rounded-xl transition flex items-center gap-2 cursor-pointer shadow-md"
 >
 <RefreshCw className="w-3.5 h-3.5 animate-spin-slow" />
 <span>{isArabic ? "تحميل حجز تجريبي مؤكد" : "Load Demo Confirmed Booking"}</span>
 </button>
 )}
 
 {activeBooking && (
 <button
 id="db-clear-all-btn"
 onClick={handleClearBookings}
 className="py-2.5 px-4 bg-slate-800 hover:bg-red-950 hover:text-red-200 text-slate-300 font-bold text-xs rounded-xl transition flex items-center gap-2 cursor-pointer border border-slate-700"
 >
 <span>{isArabic ? "مسح الحجوزات وإعادة التعيين" : "Clear Active Bookings"}</span>
 </button>
 )}

 <button
 id="db-nav-booking-btn"
 onClick={() => onNavigate("booking")}
 className="py-2.5 px-4 bg-white hover:bg-slate-50 text-slate-900 font-bold text-xs rounded-xl transition flex items-center gap-1.5 cursor-pointer shadow-sm"
 >
 <span>{isArabic ? "جدولة حجز جديد" : "Request New Date"}</span>
 <ChevronRight className={`w-3.5 h-3.5 ${isArabic ? "rotate-180" : ""}`} />
 </button>
 </div>
 </div>
 </div>

 {/* Mode Selector Navigation Bar */}
 <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-100 p-2 rounded-2xl border border-slate-200">
 <div className="flex items-center gap-2">
 <button
 id="db-toggle-simulator-btn"
 onClick={() => setDashboardMode("simulator")}
 className={`px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition flex items-center gap-2 cursor-pointer ${
 dashboardMode === "simulator"
 ? "bg-amber-500 text-slate-950 font-black shadow-md"
 : "bg-white text-slate-700 hover:text-slate-900 border border-slate-200"
 }`}
 >
 <Calculator className="w-4 h-4 text-amber-950" />
 <span>{isArabic ? "محاكي الحجز والجدول الزمني التفاعلي" : "Booking Simulator & Timeline"}</span>
 <span className="px-2 py-0.5 rounded-full bg-amber-400/40 text-amber-950 font-mono text-[10px] font-bold">
 {isArabic ? "تفاعلي" : "Interactive"}
 </span>
 </button>

 <button
 id="db-toggle-hub-btn"
 onClick={() => setDashboardMode("hub")}
 className={`px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition flex items-center gap-2 cursor-pointer ${
 dashboardMode === "hub"
 ? "bg-blue-600 text-white font-bold shadow-md"
 : "bg-white text-slate-700 hover:text-slate-900 border border-slate-200"
 }`}
 >
 <Sliders className="w-4 h-4" />
 <span>{isArabic ? "لوحة المتابعة وتعديل الخيارات" : "Booking & Setup Hub"}</span>
 </button>
 </div>

 <div className="text-xs text-slate-500 font-medium px-2 hidden md:block">
 {dashboardMode === "simulator"
 ? (isArabic ? "قم بتجربة خياراتك وحساب التكلفة والجدول الزمني للحفل" : "Simulate date, guests, extra services & timeline schedule")
 : (isArabic ? "تصفح العداد التنازلي وتفاصيل الفاتورة وتنسيق الخدمات" : "Track countdown, invoice & customize active services")}
 </div>
 </div>

 {/* Conditional Rendering: Simulator vs Dashboard Hub */}
 {dashboardMode === "simulator" ? (
 <div className="space-y-6">
 <BookingSimulator isArabic={isArabic} />
 
 {/* Footer hint to switch to hub */}
 <div className="bg-blue-50 border border-blue-200/80 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-blue-900">
 <div className="flex items-center gap-2">
 <Sparkles className="w-4 h-4 text-blue-600 shrink-0" />
 <span>
 {isArabic 
 ? "هل تود الاطلاع على العداد التنازلي لحجزك الحالي وتعديل خيارات العشاء والدي جي؟" 
 : "Want to track your confirmed booking countdown and active DJ/decor specs?"}
 </span>
 </div>
 <button
 onClick={() => setDashboardMode("hub")}
 className="px-3.5 py-1.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition cursor-pointer shrink-0"
 >
 {isArabic ? "الانتقال للوحة التحكم" : "Switch to Hub"}
 </button>
 </div>
 </div>
 ) : (
 <div className="space-y-8">
 {/* Booking Status & Countdown Block */}
 <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
 
 {/* Left Card: Countdown Timer (7 cols) */}
 <div className="lg:col-span-7 bg-white border border-slate-200/80 rounded-3xl p-6 shadow-sm flex flex-col justify-between relative overflow-hidden">
 <div className="space-y-4">
 <div className="flex items-center justify-between border-b border-slate-100 pb-3">
 <div className="flex items-center gap-2.5">
 <Clock className="w-5 h-5 text-blue-600" />
 <h3 className="font-bold text-slate-900 text-sm md:text-base font-sans">
 {isArabic ? "العداد التنازلي للمناسبة القادمة" : "Countdown to Your Elegant Event"}
 </h3>
 </div>
 <span className={`text-[10px] font-extrabold font-mono uppercase px-2.5 py-1 rounded-full ${
 isCountdownActive 
 ? "bg-emerald-50 text-emerald-600 border border-emerald-200 animate-pulse" 
 : "bg-slate-100 text-slate-400 border border-slate-200"
 }`}>
 {isCountdownActive ? (isArabic ? "حجز مؤكد" : "Confirmed Booking") : (isArabic ? "لا يوجد حجز مؤكد" : "No Confirmed Booking")}
 </span>
 </div>

 {isCountdownActive ? (
 <div className="space-y-5 py-2">
 <p className="text-slate-500 text-xs leading-relaxed">
 {isArabic 
 ? `متبقي على موعد حفلتك الفاخرة بقاعة الياقوت والمقرر في تاريخ: `
 : `Time remaining until your premium celebration at Al-Yaqout Hall on: `}
 <span className="font-mono font-bold text-slate-800 bg-slate-50 border border-slate-100 px-2 py-0.5 rounded ml-1 text-sm">
 {activeBooking?.date}
 </span>
 </p>

 {/* Styled Countdown Numbers Row */}
 <div className="grid grid-cols-4 gap-3 sm:gap-4 max-w-md" dir="ltr">
 {/* Days */}
 <div className="bg-gradient-to-b from-blue-50 to-white border border-blue-100/80 rounded-2xl p-3 text-center shadow-sm">
 <span className="font-mono text-2xl md:text-3xl font-black text-blue-600 block leading-tight">
 {String(timeLeft.days).padStart(2, "0")}
 </span>
 <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider block mt-1">
 {isArabic ? "أيام" : "Days"}
 </span>
 </div>

 {/* Hours */}
 <div className="bg-gradient-to-b from-blue-50 to-white border border-blue-100/80 rounded-2xl p-3 text-center shadow-sm">
 <span className="font-mono text-2xl md:text-3xl font-black text-blue-600 block leading-tight">
 {String(timeLeft.hours).padStart(2, "0")}
 </span>
 <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider block mt-1">
 {isArabic ? "ساعات" : "Hours"}
 </span>
 </div>

 {/* Minutes */}
 <div className="bg-gradient-to-b from-blue-50 to-white border border-blue-100/80 rounded-2xl p-3 text-center shadow-sm">
 <span className="font-mono text-2xl md:text-3xl font-black text-blue-600 block leading-tight">
 {String(timeLeft.minutes).padStart(2, "0")}
 </span>
 <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider block mt-1">
 {isArabic ? "دقائق" : "Minutes"}
 </span>
 </div>

 {/* Seconds */}
 <div className="bg-gradient-to-b from-blue-50 to-white border border-blue-100/80 rounded-2xl p-3 text-center shadow-sm">
 <span className="font-mono text-2xl md:text-3xl font-black text-rose-500 block leading-tight">
 {String(timeLeft.seconds).padStart(2, "0")}
 </span>
 <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider block mt-1">
 {isArabic ? "ثواني" : "Seconds"}
 </span>
 </div>
 </div>

 {/* Progress bar visual */}
 <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden mt-3 border border-slate-200/50">
 <motion.div 
 initial={{ width: "0%" }}
 animate={{ width: "65%" }}
 transition={{ duration: 1.5, ease: "easeOut" }}
 className="bg-gradient-to-r from-blue-600 to-indigo-500 h-full rounded-full"
 />
 </div>
 </div>
 ) : (
 <div className="py-8 text-center space-y-4">
 <div className="w-12 h-12 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto border border-slate-200">
 <Calendar className="w-6 h-6" />
 </div>
 <div className="space-y-1">
 <h4 className="font-bold text-slate-800 text-xs sm:text-sm">
 {isArabic ? "لا يوجد تاريخ حفل نشط ومؤكد حالياً" : "No Active Confirmed Booking Found"}
 </h4>
 <p className="text-slate-400 text-xs max-w-sm mx-auto leading-relaxed">
 {isArabic 
 ? "بإمكانك حجز موعد مبدئي وتحويل العربون لتفعيل العداد التنازلي التفاعلي، أو اضغط على 'تحميل حجز تجريبي مؤكد' بالعلالي للمعاينة الفورية."
 : "Please request a booking date and settle the deposit to unlock this countdown timer. Or use the demo injector above."}
 </p>
 </div>
 <button
 id="db-empty-cta"
 onClick={handleLoadDemoBooking}
 className="py-1.5 px-4 border border-blue-200 hover:border-blue-500 bg-blue-50/50 text-blue-600 text-xs font-bold rounded-xl transition cursor-pointer"
 >
 {isArabic ? "تفعيل حجز تجريبي مؤكد" : "Inject Trial Booking"}
 </button>
 </div>
 )}
 </div>

 {activeBooking && (
 <div className="border-t border-slate-100 pt-4 mt-6 flex justify-between items-center text-[10px] md:text-xs text-slate-500">
 <span className="flex items-center gap-1.5">
 <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
 <span>{isArabic ? "تاريخ الحفل رسمي ومدرج في جدول التشغيل" : "Event date officially booked"}</span>
 </span>
 <span className="font-mono text-slate-400 font-bold">Ref: {activeBooking.ref}</span>
 </div>
 )}
 </div>

 {/* Right Card: Booking Details Card (5 cols) */}
 <div className="lg:col-span-5 bg-gradient-to-br from-slate-50 to-slate-100 border border-slate-200 rounded-3xl p-6 shadow-inner flex flex-col justify-between">
 <div className="space-y-4">
 <h3 className="font-bold text-slate-900 text-sm md:text-base font-sans pb-3 border-b border-slate-200 flex items-center justify-between">
 <span>{isArabic ? "بيانات تذكرة المناسبة" : "Active Event Ticket"}</span>
 <span className="text-[10px] bg-blue-100 text-blue-700 font-mono font-black px-2 py-0.5 rounded">
 {activeBooking ? (isArabic ? "مفعلة" : "ACTIVE") : (isArabic ? "مسودة" : "DRAFT")}
 </span>
 </h3>

 {activeBooking ? (
 <div className="space-y-3 font-sans text-xs">
 {/* Ref */}
 <div className="flex justify-between items-center bg-white p-2.5 rounded-xl border border-slate-200/60">
 <span className="text-slate-400">{isArabic ? "رقم المرجع الموحد" : "Booking Reference"}</span>
 <span className="font-mono font-bold text-blue-600 text-sm tracking-wider">{activeBooking.ref}</span>
 </div>

 {/* Client Name */}
 <div className="flex justify-between items-center bg-white p-2.5 rounded-xl border border-slate-200/60">
 <span className="text-slate-400">{isArabic ? "اسم العميل" : "Customer Name"}</span>
 <span className="font-bold text-slate-800">{activeBooking.name}</span>
 </div>

 {/* Offer Package */}
 <div className="flex justify-between items-center bg-white p-2.5 rounded-xl border border-slate-200/60">
 <span className="text-slate-400">{isArabic ? "الباقة المطلوبة" : "Chosen Package"}</span>
 <span className="font-semibold text-slate-700">{isArabic ? chosenOffer.nameAr : chosenOffer.name}</span>
 </div>

 {/* Estimated Guests */}
 <div className="flex justify-between items-center bg-white p-2.5 rounded-xl border border-slate-200/60">
 <span className="text-slate-400">{isArabic ? "عدد الحضور المقدر" : "Estimated Guests"}</span>
 <span className="font-bold text-slate-800 font-mono">{activeBooking.guestsCount} {isArabic ? "شخص" : "guests"}</span>
 </div>
 </div>
 ) : (
 <div className="py-12 text-center text-slate-400 text-xs space-y-2">
 <HelpCircle className="w-8 h-8 text-slate-300 mx-auto" />
 <p>{isArabic ? "يرجى حجز موعد مبدئي لعرض الفاتورة وتفاصيل الباقة والتحقق من الشروط." : "Please book an event date to generate your service ticket."}</p>
 </div>
 )}
 </div>

 {activeBooking && (
 <div className="pt-4 border-t border-slate-200 mt-4 flex items-center justify-between text-xs">
 <span className="text-slate-500">{isArabic ? "تكلفة الباقة التقديرية:" : "Est. Total Cost:"}</span>
 <span className="font-mono font-black text-blue-600 text-base">{chosenOffer.priceMidWeek} {isArabic ? "ريال" : "SAR"}</span>
 </div>
 )}
 </div>
 </div>

 {/* Services Hub (الأقسام المتاحة والتحكم التفاعلي) */}
 <div className="bg-white border border-slate-200/80 rounded-3xl p-6 md:p-8 space-y-6 shadow-sm">
 
 {/* Section Header */}
 <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
 <div className="flex items-center gap-3">
 <div className="p-2.5 bg-blue-50 text-blue-600 rounded-xl">
 <Sliders className="w-5 h-5 text-blue-600" />
 </div>
 <div>
 <h3 className="font-bold text-slate-900 text-base md:text-lg font-sans">
 {isArabic ? "أقسام الخدمات وتخصيص التجهيزات الرقمية" : "Service Sections & Interactive Customization"}
 </h3>
 <p className="text-xs text-slate-500 mt-0.5">
 {isArabic 
 ? "اختر قسماً من الأقسام التفاعلية أدناه لتخصيص خيارات العشاء، الموسيقى، الإضاءة، والمؤثرات مباشرة لليلة العمر." 
 : "Tap any category below to tweak dinner, music, lighting presets, and special effects dynamically."}
 </p>
 </div>
 </div>
 </div>

 {/* 6 Interactive Service Icons Grid */}
 <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
 {serviceSections.map((sec) => {
 const Icon = sec.icon;
 const isSelected = activeServiceTab === sec.id;
 
 return (
 <button
 key={sec.id}
 id={`service-tab-btn-${sec.id}`}
 onClick={() => {
 setActiveServiceTab(sec.id);
 toast.info(
 `Opened customization options for: ${isArabic ? sec.titleAr : sec.titleEn}`,
 `تم فتح لوحة تحكم: ${isArabic ? sec.titleAr : sec.titleEn}`,
 "Service Tab Changed",
 "تغيير التبويب"
 );
 }}
 className={`p-4 rounded-2xl text-center border-2 transition-all duration-300 flex flex-col items-center justify-between gap-3 cursor-pointer group relative overflow-hidden ${
 isSelected 
 ? "border-blue-600 bg-blue-50/20 shadow-md ring-1 ring-blue-500/20 scale-102" 
 : "border-slate-100 hover:border-slate-300 bg-slate-50/50 hover:bg-slate-50 hover:scale-102 shadow-sm"
 }`}
 >
 {/* Colored Top Highlight */}
 <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${sec.color}`} />
 
 <div className={`p-3 rounded-xl bg-gradient-to-br ${sec.color} text-white shadow-sm transition-transform duration-300 group-hover:scale-110`}>
 <Icon className="w-5 h-5" />
 </div>

 <div className="space-y-1">
 <h4 className="font-bold text-[11px] md:text-xs text-slate-900 leading-tight">
 {isArabic ? sec.titleAr : sec.titleEn}
 </h4>
 <span className={`text-[9px] font-mono font-bold block ${isSelected ? "text-blue-600 animate-pulse" : "text-slate-400"}`}>
 {isSelected ? (isArabic ? "قيد التعديل" : "ACTIVE EDIT") : (isArabic ? "اضغط للتعديل" : "CONFIGURE")}
 </span>
 </div>
 </button>
 );
 })}
 </div>

 {/* Dynamic Customization Panel based on activeServiceTab */}
 <div className="bg-slate-50 border border-slate-200/60 rounded-2xl p-5 md:p-6 min-h-[220px]">
 <AnimatePresence mode="wait">
 {activeServiceTab === "decor" && (
 <motion.div
 key="decor-panel"
 initial={{ opacity: 0, y: 10 }}
 animate={{ opacity: 1, y: 0 }}
 exit={{ opacity: 0, y: -10 }}
 transition={{ duration: 0.2 }}
 className="grid grid-cols-1 md:grid-cols-2 gap-6"
 >
 {/* Theme Selector */}
 <div className="space-y-3">
 <h5 className="font-bold text-xs sm:text-sm text-slate-800 flex items-center gap-2">
 <span className="w-2 h-2 rounded-full bg-amber-500" />
 {isArabic ? "اختيار طراز الكوشة والمسرح الرئيسي:" : "Select Kousha & Stage Style Theme:"}
 </h5>
 <div className="grid grid-cols-3 gap-2">
 {[
 { id: "golden", labelAr: "الياقوت الذهبي", labelEn: "Golden Sapphire" },
 { id: "pink", labelAr: "الورد الربيعي", labelEn: "Spring Blossom" },
 { id: "royal", labelAr: "الأبيض الملكي", labelEn: "Royal White" }
 ].map((theme) => (
 <button
 key={theme.id}
 onClick={() => {
 setKoushaTheme(theme.id);
 toast.success(
 `Stage theme changed to: ${isArabic ? theme.labelAr : theme.labelEn}`,
 `تم تحويل طراز الكوشة إلى: ${isArabic ? theme.labelAr : theme.labelEn}`,
 "Theme Updated",
 "تعديل طراز الكوشة"
 );
 }}
 className={`p-2.5 rounded-xl border text-[11px] font-bold transition cursor-pointer text-center ${
 koushaTheme === theme.id
 ? "bg-amber-100/50 border-amber-500 text-amber-800"
 : "bg-white border-slate-200 text-slate-600 hover:bg-slate-100"
 }`}
 >
 {isArabic ? theme.labelAr : theme.labelEn}
 </button>
 ))}
 </div>
 <p className="text-[10px] text-slate-400 italic">
 {koushaTheme === "golden" && (isArabic ? " تصميم كلاسيكي فخم بالذهب والنباتات المعلقة" : " Classical elite style featuring gold frames & ivy hangers")}
 {koushaTheme === "pink" && (isArabic ? " تصميم ناعم مفعم بالزهور الطبيعية الوردية والبيضاء" : " Soft pastel design rich with real blossom roses")}
 {koushaTheme === "royal" && (isArabic ? " فخامة ملكية متكاملة باللون الأبيض والشمعدانات الفضية" : " Ultimate royal prestige themed in complete white & silver pillars")}
 </p>
 </div>

 {/* Backlight & Flowers */}
 <div className="space-y-4">
 <div className="space-y-2">
 <div className="flex justify-between items-center text-xs text-slate-700">
 <span className="font-semibold">{isArabic ? "شدة إضاءة خلفية المسرح (Dimmer):" : "Stage Backdrop Light Intensity:"}</span>
 <span className="font-mono font-bold text-amber-600">{backlightBrightness}%</span>
 </div>
 <input
 type="range"
 min="10"
 max="100"
 value={backlightBrightness}
 onChange={(e) => setBacklightBrightness(parseInt(e.target.value))}
 className="w-full accent-amber-500 bg-slate-200 h-1.5 rounded"
 />
 </div>

 <div className="space-y-2">
 <span className="text-xs font-semibold text-slate-700 block">{isArabic ? "نوع زهور طاولات الضيوف:" : "Table Flowers Selection:"}</span>
 <div className="flex gap-2">
 {[
 { id: "classic_white", nameAr: "جوري أبيض كلاسيك", nameEn: "Classic White" },
 { id: "lavender", nameAr: "خزامى لافندر هادئ", nameEn: "Lush Lavender" }
 ].map((fl) => (
 <button
 key={fl.id}
 onClick={() => setFlowerType(fl.id)}
 className={`flex-1 py-1.5 px-3 rounded-lg border text-[10px] font-bold transition cursor-pointer text-center ${
 flowerType === fl.id
 ? "bg-amber-500 text-white border-amber-500"
 : "bg-white border-slate-200 text-slate-600 hover:bg-slate-100"
 }`}
 >
 {isArabic ? fl.nameAr : fl.nameEn}
 </button>
 ))}
 </div>
 </div>
 </div>
 </motion.div>
 )}

 {activeServiceTab === "buffet" && (
 <motion.div
 key="buffet-panel"
 initial={{ opacity: 0, y: 10 }}
 animate={{ opacity: 1, y: 0 }}
 exit={{ opacity: 0, y: -10 }}
 transition={{ duration: 0.2 }}
 className="grid grid-cols-1 md:grid-cols-2 gap-6"
 >
 {/* Appetizers Checklist */}
 <div className="space-y-3">
 <h5 className="font-bold text-xs sm:text-sm text-slate-800 flex items-center gap-2">
 <span className="w-2 h-2 rounded-full bg-rose-500" />
 {isArabic ? "اختيار مقبلات البوفيه الباردة:" : "Customize Buffet Cold Appetizers Selection:"}
 </h5>
 <div className="grid grid-cols-2 gap-2 text-xs">
 {[
 { id: "grapeLeaves", labelAr: "ورق عنب بالرمان", labelEn: "Stuffed Grape Leaves" },
 { id: "hummus", labelAr: "حمص بيروتي ناعم", labelEn: "Smooth Hummus" },
 { id: "fattoush", labelAr: "فتوش مقرمش بدبس الرمان", labelEn: "Crispy Fattoush" },
 { id: "tabbouleh", labelAr: "تبولة شامية أصيلة", labelEn: "Classic Tabbouleh" },
 { id: "kibbeh", labelAr: "كبة شامية وسمبوسة", labelEn: "Kibbeh & Sambosah" }
 ].map((app) => (
 <label 
 key={app.id} 
 className="flex items-center gap-2.5 p-2 bg-white rounded-xl border border-slate-200/60 cursor-pointer hover:bg-rose-50/10 hover:border-rose-200 transition"
 >
 <input
 type="checkbox"
 checked={appetizers[app.id as keyof typeof appetizers]}
 onChange={(e) => {
 setAppetizers({
 ...appetizers,
 [app.id]: e.target.checked
 });
 }}
 className="accent-rose-500 w-3.5 h-3.5"
 />
 <span className="font-medium text-slate-700 text-[11px]">{isArabic ? app.labelAr : app.labelEn}</span>
 </label>
 ))}
 </div>
 </div>

 {/* Chocolate Fountain & Cake Flavor */}
 <div className="space-y-4">
 <div className="bg-white p-3.5 rounded-xl border border-slate-200/80 flex items-center justify-between">
 <div>
 <span className="font-bold text-xs text-slate-800 block">{isArabic ? "نافورة الشوكولاتة البلجيكية السائلة:" : "Liquid Belgian Chocolate Fountain:"}</span>
 <span className="text-[10px] text-slate-400 mt-0.5 block">{isArabic ? "مشمولة مجاناً مع الفواكه والمارشميلو" : "Included free with fruits & marshmallow"}</span>
 </div>
 <button
 type="button"
 onClick={() => {
 setFountainActive(!fountainActive);
 toast.success(
 fountainActive ? "Chocolate fountain disabled." : "Chocolate fountain enabled!",
 fountainActive ? "تم إيقاف تشغيل نافورة الشوكولاتة." : "تم تشغيل نافورة الشوكولاتة بنجاح!",
 "Fountain Toggled",
 "تحديث نافورة الشوكولاتة"
 );
 }}
 className={`text-xs font-bold px-3 py-1.5 rounded-xl transition cursor-pointer ${
 fountainActive 
 ? "bg-rose-600 text-white" 
 : "bg-slate-100 text-slate-500 border border-slate-200"
 }`}
 >
 {fountainActive ? (isArabic ? "نشطة" : "Active") : (isArabic ? "معطلة" : "Disabled")}
 </button>
 </div>

 <div className="space-y-1.5">
 <span className="text-xs font-semibold text-slate-700 block">{isArabic ? "نكهة كيك المناسبة:" : "Celebration Cake Flavor:"}</span>
 <select
 value={cakeFlavor}
 onChange={(e) => setCakeFlavor(e.target.value)}
 className="w-full bg-white border border-slate-200 text-slate-800 text-xs rounded-xl px-3 py-2 outline-none focus:border-rose-500 transition"
 >
 <option value="vanilla_fruits">{isArabic ? "فانيليا مشكل وفواكه موسمية" : "Vanilla sponge with fresh fruits"}</option>
 <option value="chocolate_fudge">{isArabic ? "فودج شوكولاتة بلجيكية غنية" : "Rich chocolate fudge cream"}</option>
 <option value="red_velvet">{isArabic ? "ريد فيلفيت كلاسيكي ناعم" : "Classic Red Velvet Cream Cheese"}</option>
 </select>
 </div>
 </div>
 </motion.div>
 )}

 {activeServiceTab === "audio" && (
 <motion.div
 key="audio-panel"
 initial={{ opacity: 0, y: 10 }}
 animate={{ opacity: 1, y: 0 }}
 exit={{ opacity: 0, y: -10 }}
 transition={{ duration: 0.2 }}
 className="grid grid-cols-1 md:grid-cols-2 gap-6"
 >
 {/* Playlist Selection */}
 <div className="space-y-3">
 <h5 className="font-bold text-xs sm:text-sm text-slate-800 flex items-center gap-2">
 <span className="w-2 h-2 rounded-full bg-blue-500" />
 {isArabic ? "تحديد طبيعة وجو الأغاني والدي جي:" : "Select DJ & Playlist Mood Theme:"}
 </h5>
 <div className="space-y-2">
 {[
 { id: "graduation_hype", nameAr: "حفل تخرج حماسي وإيقاعي صاخب", nameEn: "High-Energy Graduation Beats" },
 { id: "classic_zaffah", nameAr: "زفة هادئة وأناشيد دف كلاسيكية", nameEn: "Classical Def & Slow Bridal Entrance" },
 { id: "traditional_samri", nameAr: "مكس شعبي سعودي وأصيل (سامري وخبيتي)", nameEn: "Traditional Saudi Mix (Samri & Khabaiti)" }
 ].map((mood) => (
 <button
 key={mood.id}
 onClick={() => {
 setPlaylistMood(mood.id);
 toast.success(
 `DJ playlist adjusted to: ${isArabic ? mood.nameAr : mood.nameEn}`,
 `تم ضبط الدي جي على: ${isArabic ? mood.nameAr : mood.nameEn}`,
 "DJ Settings",
 "تعديل قائمة التشغيل"
 );
 }}
 className={`w-full p-2.5 rounded-xl border text-[11px] font-bold transition cursor-pointer text-right flex items-center justify-between ${
 playlistMood === mood.id
 ? "bg-blue-100/50 border-blue-500 text-blue-800"
 : "bg-white border-slate-200 text-slate-600 hover:bg-slate-100"
 }`}
 >
 <span>{isArabic ? mood.nameAr : mood.nameEn}</span>
 <Music className="w-3.5 h-3.5 text-blue-500 shrink-0" />
 </button>
 ))}
 </div>
 </div>

 {/* Volume & Interactive Simulator */}
 <div className="space-y-4">
 <div className="space-y-2">
 <div className="flex justify-between items-center text-xs text-slate-700">
 <span className="font-semibold">{isArabic ? "مستوى الصوت الأقصى بالدي جي (dB):" : "Maximum Sound Volume Floor:"}</span>
 <span className="font-mono font-bold text-blue-600">{volume}%</span>
 </div>
 <input
 type="range"
 min="50"
 max="100"
 value={volume}
 onChange={(e) => setVolume(parseInt(e.target.value))}
 className="w-full accent-blue-500 bg-slate-200 h-1.5 rounded"
 />
 </div>

 <div className="bg-white p-3.5 rounded-xl border border-slate-200/80 flex items-center justify-between">
 <div>
 <span className="font-bold text-xs text-slate-800 block">{isArabic ? "مشغل ومحاكي مؤشرات الصوت المرئي:" : "Virtual Visual Equalizer Simulator:"}</span>
 <span className="text-[10px] text-slate-400 mt-0.5 block">{isArabic ? "جرّب محاكاة تشغيل الإيقاعات في الصالة" : "Simulate live sound wave propagation"}</span>
 </div>
 <button
 type="button"
 onClick={() => setIsEqPlaying(!isEqPlaying)}
 className={`p-2 rounded-full transition cursor-pointer ${
 isEqPlaying ? "bg-red-500 text-white animate-pulse" : "bg-blue-600 text-white"
 }`}
 >
 {isEqPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-white" />}
 </button>
 </div>

 {isEqPlaying && (
 <div className="flex gap-1 justify-center items-end h-8 pt-1" dir="ltr">
 {[12, 28, 16, 32, 24, 18, 28, 14, 22, 10, 30, 16].map((h, i) => (
 <motion.div
 key={i}
 animate={{ height: [h/2, h, h/2] }}
 transition={{ duration: 0.6 + (i * 0.05), repeat: Infinity, ease: "easeInOut" }}
 className="w-1.5 bg-blue-500 rounded-full"
 style={{ height: `${h}px` }}
 />
 ))}
 </div>
 )}
 </div>
 </motion.div>
 )}

 {activeServiceTab === "special_fx" && (
 <motion.div
 key="fx-panel"
 initial={{ opacity: 0, y: 10 }}
 animate={{ opacity: 1, y: 0 }}
 exit={{ opacity: 0, y: -10 }}
 transition={{ duration: 0.2 }}
 className="grid grid-cols-1 md:grid-cols-2 gap-6"
 >
 {/* Smoke and Fog */}
 <div className="space-y-3">
 <h5 className="font-bold text-xs sm:text-sm text-slate-800 flex items-center gap-2">
 <span className="w-2 h-2 rounded-full bg-purple-500" />
 {isArabic ? "كثافة نظام البخار الكثيف عند الزفة:" : "Zaffah Heavy Fog Machine Settings:"}
 </h5>
 <div className="grid grid-cols-3 gap-2">
 {[
 { id: "low", labelAr: "هادئ خفيف", labelEn: "Low Density" },
 { id: "medium", labelAr: "متوسط متوازن", labelEn: "Medium Balanced" },
 { id: "high", labelAr: "كثيف ممتد", labelEn: "Ultra Dense" }
 ].map((fx) => (
 <button
 key={fx.id}
 onClick={() => setSmokeDensity(fx.id)}
 className={`p-2.5 rounded-xl border text-[10px] font-bold transition cursor-pointer text-center ${
 smokeDensity === fx.id
 ? "bg-purple-100/50 border-purple-500 text-purple-800"
 : "bg-white border-slate-200 text-slate-600 hover:bg-slate-100"
 }`}
 >
 {isArabic ? fx.labelAr : fx.labelEn}
 </button>
 ))}
 </div>
 <p className="text-[10px] text-slate-400 italic">
 {smokeDensity === "high" && (isArabic ? " يغطي ممر العروس بالكامل بمستوى ركبة لصور خيالية كالغيم" : " Sweeps the entire catwalk at knee level for high-end dreamy photos")}
 {smokeDensity !== "high" && (isArabic ? " تأثير البخار الكربوني يزول فوراً وبدون أي روائح أو مضايقات" : " Odorless carbon fog that dissipates instantly with no residue")}
 </p>
 </div>

 {/* Spotlight Color & Incense */}
 <div className="space-y-4">
 <div className="space-y-2">
 <span className="text-xs font-semibold text-slate-700 block">{isArabic ? "لون كشاف الزفة ومسار الممر المضيء:" : "Zaffah Spotlight Color Filter:"}</span>
 <div className="flex gap-2">
 {[
 { id: "gold", nameAr: "ذهبي دافئ", nameEn: "Warm Gold" },
 { id: "lavender", nameAr: "بنفسجي حالم", nameEn: "Soft Lavender" },
 { id: "white", nameAr: "أبيض كريستال", nameEn: "Ice White" }
 ].map((col) => (
 <button
 key={col.id}
 onClick={() => setSpotlightColor(col.id)}
 className={`flex-1 py-1.5 px-2 rounded-lg border text-[10px] font-bold transition cursor-pointer text-center ${
 spotlightColor === col.id
 ? "bg-purple-600 text-white border-purple-600"
 : "bg-white border-slate-200 text-slate-600 hover:bg-slate-100"
 }`}
 >
 {isArabic ? col.nameAr : col.nameEn}
 </button>
 ))}
 </div>
 </div>

 <div className="space-y-1.5">
 <span className="text-xs font-semibold text-slate-700 block">{isArabic ? "نوع العود المستخدم بالمباخر:" : "Traditional Incense (Oud) Blend:"}</span>
 <select
 value={incenseType}
 onChange={(e) => setIncenseType(e.target.value)}
 className="w-full bg-white border border-slate-200 text-slate-800 text-xs rounded-xl px-3 py-2 outline-none focus:border-purple-500 transition"
 >
 <option value="oud_royal">{isArabic ? "بخور عود ملكي هندي ثقيل الفواح" : "Royal Indian Oud (Rich Aroma)"}</option>
 <option value="oud_combodi">{isArabic ? "كمبودي فاخر ناعم برائحة زهرية" : "Combodi Sweet Floral Oud"}</option>
 </select>
 </div>
 </div>
 </motion.div>
 )}

 {activeServiceTab === "vip_suite" && (
 <motion.div
 key="suite-panel"
 initial={{ opacity: 0, y: 10 }}
 animate={{ opacity: 1, y: 0 }}
 exit={{ opacity: 0, y: -10 }}
 transition={{ duration: 0.2 }}
 className="grid grid-cols-1 md:grid-cols-2 gap-6"
 >
 {/* AC temperature controls */}
 <div className="space-y-3">
 <h5 className="font-bold text-xs sm:text-sm text-slate-800 flex items-center gap-2">
 <span className="w-2 h-2 rounded-full bg-emerald-500" />
 {isArabic ? "ضبط تكييف جناح الخريجين والعروس (VIP Suite):" : "Suite Central AC Temperature:"}
 </h5>
 <div className="bg-white p-4 rounded-xl border border-slate-200 flex items-center justify-between max-w-sm mx-auto shadow-sm">
 <button
 type="button"
 onClick={() => {
 setAcTemperature(Math.max(16, acTemperature - 1));
 }}
 className="p-2 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-lg transition"
 >
 <Minus className="w-4 h-4" />
 </button>
 <div className="text-center">
 <span className="font-mono text-2xl font-black text-emerald-600 block">{acTemperature}°C</span>
 <span className="text-[9px] text-slate-400 block uppercase font-bold mt-0.5">{isArabic ? "تكييف هواء مستقل" : "獨立 A/C control"}</span>
 </div>
 <button
 type="button"
 onClick={() => {
 setAcTemperature(Math.min(26, acTemperature + 1));
 }}
 className="p-2 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-lg transition"
 >
 <Plus className="w-4 h-4" />
 </button>
 </div>
 </div>

 {/* Lighting Preset selector */}
 <div className="space-y-3">
 <span className="text-xs font-semibold text-slate-700 block">{isArabic ? "تحديد نمط إضاءة الجناح:" : "Lounge Ambient Lighting Preset:"}</span>
 <div className="space-y-2">
 {[
 { id: "makeup", nameAr: "إضاءة المكياج البيضاء والساطعة", nameEn: "Bright Spotlight (Makeup & Outfit)" },
 { id: "cozy", nameAr: "استراحة دافئة وهادئة للاسترخاء", nameEn: "Warm Amber Glow (Cozy & Calm)" }
 ].map((light) => (
 <button
 key={light.id}
 onClick={() => setSuiteLighting(light.id)}
 className={`w-full p-2.5 rounded-xl border text-[11px] font-bold transition cursor-pointer text-right flex items-center justify-between ${
 suiteLighting === light.id
 ? "bg-emerald-50 border-emerald-500 text-emerald-800"
 : "bg-white border-slate-200 text-slate-600 hover:bg-slate-100"
 }`}
 >
 <span>{isArabic ? light.nameAr : light.nameEn}</span>
 <Zap className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
 </button>
 ))}
 </div>
 </div>
 </motion.div>
 )}

 {activeServiceTab === "hospitality" && (
 <motion.div
 key="hospitality-panel"
 initial={{ opacity: 0, y: 10 }}
 animate={{ opacity: 1, y: 0 }}
 exit={{ opacity: 0, y: -10 }}
 transition={{ duration: 0.2 }}
 className="grid grid-cols-1 md:grid-cols-2 gap-6"
 >
 {/* Coffee Blend Selection */}
 <div className="space-y-3">
 <h5 className="font-bold text-xs sm:text-sm text-slate-800 flex items-center gap-2">
 <span className="w-2 h-2 rounded-full bg-amber-600" />
 {isArabic ? "تحديد خلطة ونكهة القهوة العربية:" : "Traditional Arabic Coffee Blend:"}
 </h5>
 <div className="space-y-2">
 {[
 { id: "cardamom", nameAr: "خلطة هيل وزعفران غنية وداكنة", nameEn: "Rich Cardamom & Saffron Dark Blend" },
 { id: "royal_blonde", nameAr: "قهوة شيوخي شقراء مصفاة بماء الورد", nameEn: "Royal Blonde Coffee infused with Rosewater" }
 ].map((cof) => (
 <button
 key={cof.id}
 onClick={() => {
 setCoffeeBlend(cof.id);
 toast.success(
 `Coffee blend set to: ${isArabic ? cof.nameAr : cof.nameEn}`,
 `تم اختيار نكهة القهوة: ${isArabic ? cof.nameAr : cof.nameEn}`,
 "Coffee Selection",
 "تعديل الضيافة"
 );
 }}
 className={`w-full p-2.5 rounded-xl border text-[11px] font-bold transition cursor-pointer text-right flex items-center justify-between ${
 coffeeBlend === cof.id
 ? "bg-amber-100/50 border-amber-500 text-amber-800"
 : "bg-white border-slate-200 text-slate-600 hover:bg-slate-100"
 }`}
 >
 <span>{isArabic ? cof.nameAr : cof.nameEn}</span>
 <Coffee className="w-3.5 h-3.5 text-amber-600 shrink-0" />
 </button>
 ))}
 </div>
 </div>

 {/* Red Tea settings */}
 <div className="space-y-3">
 <span className="text-xs font-semibold text-slate-700 block">{isArabic ? "درجة سكر وإضافات الشاي الأحمر الساخن:" : "Hot Red Tea Customization:"}</span>
 <div className="space-y-2">
 {[
 { id: "mint_sugar", nameAr: "مضبوط بنعناع المدينة الطازج", nameEn: "Sweetened with Fresh Medina Mint" },
 { id: "low_sugar", nameAr: "سكر خفيف بحبق بري طازج", nameEn: "Low Sugar with Wild Organic Basil" }
 ].map((tea) => (
 <button
 key={tea.id}
 onClick={() => setTeaSweetness(tea.id)}
 className={`w-full p-2.5 rounded-xl border text-[11px] font-bold transition cursor-pointer text-right ${
 teaSweetness === tea.id
 ? "bg-amber-100/50 border-amber-500 text-amber-800"
 : "bg-white border-slate-200 text-slate-600 hover:bg-slate-100"
 }`}
 >
 {isArabic ? tea.nameAr : tea.nameEn}
 </button>
 ))}
 </div>
 <p className="text-[10px] text-slate-400 italic">
 {isArabic 
 ? " يتم تقديم الشاي والقهوة والمياه الباردة دون انقطاع طوال فترة الحفل بمجموع دلال وفناجيل فاخرة." 
 : " Fresh hospitality tea and cardamom coffee are poured continuously throughout the event."}
 </p>
 </div>
 </motion.div>
 )}
 </AnimatePresence>
 </div>

 {/* Action Bottom Section */}
 {activeBooking && (
 <div className="bg-blue-50/60 rounded-2xl p-4.5 border border-blue-100/80 flex flex-col sm:flex-row items-center justify-between gap-4">
 <div className="flex items-start gap-3">
 <CheckCircle2 className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
 <div className="space-y-1">
 <span className="font-bold text-xs text-blue-900 block">{isArabic ? "حفظ وإرسال خيارات التجهيزات المخصصة:" : "Lock & Send Customized Setup to Coordinator:"}</span>
 <p className="text-[11px] text-blue-700 leading-normal">
 {isArabic 
 ? "عند الانتهاء من ضبط وتخصيص خدمات صالة الياقوت، بإمكانك تصدير الخيارات كتقرير وحفظها فوراً لدى المشرفة المنسقة لحفلتك."
 : "When finished configuring, submit this customized design spec to lock it instantly in Al-Yaqout's operational schedule."}
 </p>
 </div>
 </div>
 <button
 id="db-save-specs-btn"
 onClick={() => {
 toast.success(
 "All customized specifications have been saved and sent to Sarah, your Al-Yaqout Event Coordinator!",
 "تم حفظ وإرسال كافة خيارات التجهيز بنجاح إلى أ. سارة منسقة حفلتك لتثبيتها في صالة الياقوت!",
 "Specs Saved",
 "تم حفظ الخيارات"
 );
 }}
 className="py-2.5 px-5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl transition shadow cursor-pointer whitespace-nowrap"
 >
 {isArabic ? "حفظ وإرسال خيارات التجهيز" : "Lock & Save Configuration"}
 </button>
 </div>
 )}
 </div>

 {/* General Policies Section */}
 <div className="bg-[#fafbfd] border border-slate-200/80 rounded-3xl p-6 md:p-8 space-y-6">
 <div className="flex items-center gap-3 border-b border-slate-200/60 pb-4">
 <div className="w-2.5 h-5 bg-blue-600 rounded-full"></div>
 <h4 className="font-bold text-base text-slate-900 font-sans">
 {isArabic ? "تعليمات استخدام لوحة التحكم وشروط الدعم" : "Dashboard Support Guidelines & Rules"}
 </h4>
 </div>
 
 <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-slate-500 leading-relaxed">
 <p>
 {isArabic 
 ? "١. نعتمد بشكل تام على خيارات التجهيزات المحفوظة في بوابة التحكم الرقمية هذه عند وضع خطة الديكور الداخلي والدي جي ومذاقات البوفيه. يمكنك التعديل وإرسال المواصفات قبل موعد حفلكم بـ ٧ أيام كحد أقصى." 
 : "1. All configurations chosen inside this interactive portal represent the official checklist of our interior designers, buffet cooks, and DJ operators. Re-submitting edits is allowed up to 7 days prior to your date."}
 </p>
 <p>
 {isArabic 
 ? "٢. في حال وجود رغبة في جلب كعكة تورتة خارجية أو الاستعانة بمصممي إضاءة خارجيين، يرجى التنسيق أولاً مع إدارة صالة الياقوت عبر رقم الدعم المباشر لتسجيل التصريح وضمان شروط السلامة الكهربائية." 
 : "2. If you intend to introduce external caterers or custom audio-visual lasers, please coordinate ahead of time with Al-Yaqout operations office to secure electrical safety permissions and clearance."}
 </p>
 </div>
 </div>
 </div>
 )}
 </div>
 );
}
