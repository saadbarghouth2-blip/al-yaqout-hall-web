import React, { useState } from "react";
import { OFFERS, CONTACT_INFO, GALLERY_ITEMS } from "../data";
import { getImageSrcSet } from "../utils/imageUtils";
import { Calendar as CalendarIcon, CheckCircle2, MessageSquare, ShieldCheck, UserCheck, Phone, AlertCircle, Play, Eye, ExternalLink, Maximize2, Sparkles, X, Video, Laptop, Clock } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import InteractiveTextDetails from "./InteractiveTextDetails";
import { useToast } from "../context/ToastContext";

interface BookingCalendarProps {
 isArabic: boolean;
 selectedOfferId: number;
}

export default function BookingCalendar({ isArabic, selectedOfferId }: BookingCalendarProps) {
 const toast = useToast();
 
 // Dynamic configurations from admin console
 const [offers, setOffers] = useState<any[]>(() => {
 const saved = localStorage.getItem("alyoqut_offers");
 return saved ? JSON.parse(saved) : OFFERS;
 });

 const [contact, setContact] = useState<any>(() => {
 const saved = localStorage.getItem("alyoqut_contact");
 return saved ? JSON.parse(saved) : CONTACT_INFO;
 });

 // Navigation active tab
 const [activeTab, setActiveTab] = useState<"booking" | "virtual_tour">("booking");

 // In-person Booking states
 const [selectedDate, setSelectedDate] = useState<string>("");
 const [name, setName] = useState<string>("");
 const [phone, setPhone] = useState<string>("");
 const [guestsCount, setGuestsCount] = useState<number>(60);
 const [offerId, setOfferId] = useState<number>(selectedOfferId);
 const [isBooked, setIsBooked] = useState<boolean>(false);
 const [bookingRef, setBookingRef] = useState<string>("");

 // Virtual Tour states
 const [vtName, setVtName] = useState<string>("");
 const [vtPhone, setVtPhone] = useState<string>("");
 const [vtDate, setVtDate] = useState<string>("");
 const [vtTimeSlot, setVtTimeSlot] = useState<string>("17:00 - 18:00");
 const [vtPlatform, setVtPlatform] = useState<string>("WhatsApp");
 const [vtHost, setVtHost] = useState<string>("Sarah");
 const [vtNotes, setVtNotes] = useState<string>("");
 const [isVtBooked, setIsVtBooked] = useState<boolean>(false);
 const [vtRef, setVtRef] = useState<string>("");

 const [lightboxItem, setLightboxItem] = useState<any | null>(null);
 const [useIframe, setUseIframe] = useState<boolean>(true);

 const today = new Date();
 const currentYear = today.getFullYear();
 const currentMonth = today.getMonth(); // 0-indexed

 // Mock booked days
 const bookedDays = [4, 11, 17, 24]; 

 const getDaysInMonth = (year: number, month: number) => {
 return new Date(year, month + 1, 0).getDate();
 };

 const getFirstDayOfMonth = (year: number, month: number) => {
 return new Date(year, month, 1).getDay();
 };

 const daysCount = getDaysInMonth(currentYear, currentMonth);
 const firstDay = getFirstDayOfMonth(currentYear, currentMonth);

 const monthNamesAr = ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"];
 const monthNamesEn = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
 const currentMonthName = isArabic ? monthNamesAr[currentMonth] : monthNamesEn[currentMonth];

 const weekdayHeadersAr = ["أحد", "اثنين", "ثلاثاء", "أربعاء", "خميس", "جمعة", "سبت"];
 const weekdayHeadersEn = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

 const handleDateSelect = (dayNum: number) => {
 if (bookedDays.includes(dayNum)) {
 toast.error(
 "This date is fully booked. Please select another date.",
 "هذا التاريخ محجوز بالكامل. يرجى اختيار تاريخ آخر.",
 "Date Unavailable",
 "تاريخ غير متاح"
 );
 return;
 }
 
 const formattedMonth = String(currentMonth + 1).padStart(2, "0");
 const formattedDay = String(dayNum).padStart(2, "0");
 const dateStr = `${currentYear}-${formattedMonth}-${formattedDay}`;
 setSelectedDate(dateStr);
 
 toast.info(
 `You selected: ${dateStr}`,
 `تم تحديد تاريخ: ${dateStr}`,
 "Date Selected",
 "تم تحديد التاريخ"
 );
 };

 const handleFormSubmit = (e: React.FormEvent) => {
 e.preventDefault();
 if (!selectedDate || !name.trim() || !phone.trim()) {
 toast.warning(
 "Please fill in all required fields first.",
 "يرجى ملء جميع الحقول المطلوبة أولاً.",
 "Missing Details",
 "بيانات ناقصة"
 );
 return;
 }

 // Generate random reference
 const ref = "YAQ-" + Math.floor(100000 + Math.random() * 900000);
 setBookingRef(ref);
 setIsBooked(true);

 // Save to localStorage
 const savedBookings = JSON.parse(localStorage.getItem("alyoqut_bookings") || "[]");
 savedBookings.push({
 ref,
 name,
 phone,
 date: selectedDate,
 offerId,
 guestsCount,
 timestamp: new Date().toISOString()
 });
 localStorage.setItem("alyoqut_bookings", JSON.stringify(savedBookings));

 toast.success(
 "Your initial booking request has been submitted successfully!",
 "تم تقديم طلب الحجز المبدئي الخاص بك بنجاح!",
 "Booking Submitted",
 "تم تقديم الطلب"
 );
 };

 const chosenOffer = offers.find((o) => o.id === offerId) || offers[0];
 
 const isWeekendDay = (dateStr: string) => {
 if (!dateStr) return false;
 const d = new Date(dateStr);
 const day = d.getDay();
 return day === 4 || day === 5 || day === 6; // Thu, Fri, Sat
 };

 const isWeekend = isWeekendDay(selectedDate);
 const basePrice = isWeekend ? chosenOffer.priceWeekend : chosenOffer.priceMidWeek;
 const extraGuestCost = chosenOffer.id <= 1 ? 20 : chosenOffer.id === 2 ? 30 : 65;
 const extraGuests = Math.max(0, guestsCount - 60);
 const totalPrice = basePrice + (extraGuests * extraGuestCost);

 const getWhatsAppMessageLink = () => {
 const text = isArabic
 ? `مرحباً قاعة الياقوت، أرغب في تأكيد الحجز المبدئي للقاعة.\n\n` +
 `تفاصيل الحجز:\n` +
 `- المرجع: ${bookingRef}\n` +
 `- الاسم: ${name}\n` +
 `- الجوال: ${phone}\n` +
 `- التاريخ المطلوب: ${selectedDate}\n` +
 `- العرض: ${chosenOffer.nameAr}\n` +
 `- عدد الضيوف: ${guestsCount} شخص\n` +
 `- إجمالي التكلفة المتوقعة: ${totalPrice} ريال سعودي.\n\n` +
 `الرجاء إرسال تفاصيل دفع العربون لإتمام الحجز والتعاقد وشكراً لكم.`
 : `Hello Al-Yaqout, I'd like to confirm my initial hall booking.\n\n` +
 `Booking Details:\n` +
 `- Reference: ${bookingRef}\n` +
 `- Name: ${name}\n` +
 `- Phone: ${phone}\n` +
 `- Requested Date: ${selectedDate}\n` +
 `- Offer Package: ${chosenOffer.name}\n` +
 `- Guests: ${guestsCount} persons\n` +
 `- Estimated Cost: ${totalPrice} SAR.\n\n` +
 `Please guide me on deposit details to secure the date. Thank you.`;

 const waBase = contact && contact.whatsapp ? contact.whatsapp : "https://wa.me/966546565410";
 const cleanWaBase = waBase.split("?")[0];
 return `${cleanWaBase}?text=${encodeURIComponent(text)}`;
 };

 const handleVtSubmit = (e: React.FormEvent) => {
 e.preventDefault();
 if (!vtName.trim() || !vtPhone.trim() || !vtDate) {
 toast.warning(
 "Please fill in all required fields first.",
 "يرجى ملء جميع الحقول المطلوبة أولاً لجدولة الزيارة الافتراضية.",
 "Missing Details",
 "بيانات ناقصة"
 );
 return;
 }

 const ref = "VT-" + Math.floor(100000 + Math.random() * 900000);
 setVtRef(ref);
 setIsVtBooked(true);

 // Save to localStorage
 const savedTours = JSON.parse(localStorage.getItem("alyoqut_virtual_tours") || "[]");
 savedTours.push({
 ref,
 name: vtName,
 phone: vtPhone,
 date: vtDate,
 timeSlot: vtTimeSlot,
 platform: vtPlatform,
 host: vtHost,
 notes: vtNotes,
 timestamp: new Date().toISOString()
 });
 localStorage.setItem("alyoqut_virtual_tours", JSON.stringify(savedTours));

 toast.success(
 "Virtual Tour request has been scheduled successfully!",
 "تمت جدولة موعد الزيارة الافتراضية بنجاح!",
 "Tour Scheduled",
 "تمت الجدولة بنجاح"
 );
 };

 const getVtWhatsAppMessageLink = () => {
 const hostLabelAr = vtHost === "Sarah" ? "أ. سارة (منسقة المناسبات)" : "أ. محمد (مدير العمليات)";
 const hostLabelEn = vtHost === "Sarah" ? "Ms. Sarah (Events Coordinator)" : "Mr. Mohammed (Operations Manager)";
 
 const platformLabelAr = vtPlatform === "WhatsApp" ? "اتصال فيديو عبر واتساب" : vtPlatform === "GoogleMeet" ? "جوجل ميت (Google Meet)" : "برنامج زووم (Zoom)";
 const platformLabelEn = vtPlatform === "WhatsApp" ? "WhatsApp Video Call" : vtPlatform === "GoogleMeet" ? "Google Meet" : "Zoom Call";

 const text = isArabic
 ? `مرحباً قاعة الياقوت، أرغب في تأكيد موعد الزيارة الافتراضية لمشاهدة القاعة مباشرة بالفيديو.\n\n` +
 `تفاصيل طلب الزيارة:\n` +
 `- المرجع الموحد: ${vtRef}\n` +
 `- الاسم الكريم: ${vtName}\n` +
 `- رقم الجوال: ${vtPhone}\n` +
 `- تاريخ الزيارة المفضل: ${vtDate}\n` +
 `- التوقيت المحجوز: ${vtTimeSlot}\n` +
 `- طريقة الاتصال المفضلة: ${platformLabelAr}\n` +
 `- المسؤول المختار: ${hostLabelAr}\n` +
 (vtNotes.trim() ? `- ملاحظات خاصة: ${vtNotes}\n\n` : `\n`) +
 `الرجاء تأكيد استلام الطلب وتجهيز الاتصال بالفيديو في الموعد المختار. شكراً لكم.`
 : `Hello Al-Yaqout Hall, I'd like to confirm my scheduled live virtual video tour.\n\n` +
 `Tour Request Details:\n` +
 `- Reference Code: ${vtRef}\n` +
 `- Name: ${vtName}\n` +
 `- Phone: ${vtPhone}\n` +
 `- Tour Date: ${vtDate}\n` +
 `- Tour Time Slot: ${vtTimeSlot}\n` +
 `- Platform: ${platformLabelEn}\n` +
 `- Selected Host: ${hostLabelEn}\n` +
 (vtNotes.trim() ? `- Focus Notes: ${vtNotes}\n\n` : `\n`) +
 `Please confirm this virtual slot and notify me prior to the call. Thank you!`;

 const waBase = contact && contact.whatsapp ? contact.whatsapp : "https://wa.me/966546565410";
 const cleanWaBase = waBase.split("?")[0];
 return `${cleanWaBase}?text=${encodeURIComponent(text)}`;
 };

 // Filter exterior specific media items (Items 18 to 22)
 const exteriorMedia = GALLERY_ITEMS.filter(item => item.category === "exterior");

 return (
 <div id="booking-calendar-section" className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-8" style={{ direction: isArabic ? "rtl" : "ltr" }}>
 
 {/* Dynamic Header with Tab Switcher */}
 <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-5">
 <div className="flex items-center gap-3">
 <div className="p-3 bg-blue-50 text-blue-600 rounded-xl border border-blue-100">
 {activeTab === "booking" ? (
 <CalendarIcon className="w-6 h-6 animate-pulse" />
 ) : (
 <Video className="w-6 h-6 text-indigo-600 animate-pulse" />
 )}
 </div>
 <div>
 <h3 className="font-bold text-base md:text-lg text-slate-900 font-sans">
 {activeTab === "booking"
 ? (isArabic ? "حجز موعد مبدئي وتحقق من الشواغر" : "Request Booking & Availability Check")
 : (isArabic ? "جدولة جولة افتراضية مباشرة (فيديو)" : "Schedule a Live Virtual Tour (Video)")}
 </h3>
 <p className="text-xs text-slate-500">
 {activeTab === "booking"
 ? (isArabic ? "اختر موعداً مناسباً، عبي بياناتك، واحصل على وثيقة حجز تفاعلية للتواصل الفوري" : "Select an available date, fill in contact details, and finalize direct check-in")
 : (isArabic ? "اختر وقتاً مناسباً لتلقي اتصال فيديو مباشر من منسقي القاعة لتصفح المكان عن بُعد" : "Choose a preferred time slot to receive a live video call to explore our venue remotely")}
 </p>
 </div>
 </div>

 {/* Tab switcher */}
 <div className="flex items-center gap-2 bg-slate-50 border border-slate-200/80 p-1 rounded-2xl self-start md:self-auto">
 <button
 type="button"
 onClick={() => setActiveTab("booking")}
 className={`px-4 py-2 text-xs font-bold rounded-xl transition flex items-center gap-1.5 cursor-pointer ${
 activeTab === "booking"
 ? "bg-blue-600 text-white shadow"
 : "text-slate-600 hover:text-slate-900"
 }`}
 >
 <CalendarIcon className="w-3.5 h-3.5" />
 <span>{isArabic ? "حجز موعد مبدئي" : "In-Person Booking"}</span>
 </button>
 <button
 type="button"
 onClick={() => setActiveTab("virtual_tour")}
 className={`px-4 py-2 text-xs font-bold rounded-xl transition flex items-center gap-1.5 cursor-pointer relative ${
 activeTab === "virtual_tour"
 ? "bg-blue-600 text-white shadow"
 : "text-slate-600 hover:text-slate-900"
 }`}
 >
 <Video className="w-3.5 h-3.5" />
 <span>{isArabic ? "زيارة افتراضية" : "Virtual Tour"}</span>
 <span className="absolute -top-1.5 -right-1.5 bg-red-500 text-white text-[8px] font-bold px-1.5 py-0.5 rounded-full border border-white animate-pulse">
 {isArabic ? "جديد" : "New"}
 </span>
 </button>
 </div>
 </div>

 {/* Conditional Tab Rendering */}
 {activeTab === "booking" ? (
 /* ================= TAB 1: IN-PERSON BOOKING FLOW ================= */
 !isBooked ? (
 <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
 {/* Calendar Selector (5 cols) */}
 <div className="lg:col-span-5 space-y-4">
 <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
 <div className="text-center font-bold text-sm text-blue-600 font-sans mb-3 flex items-center justify-between px-2">
 <span>{currentMonthName} {currentYear}</span>
 <span className="text-[10px] text-slate-400 font-mono">Jeddah, Saudi Arabia</span>
 </div>

 {/* Week Headers */}
 <div className="grid grid-cols-7 gap-1 text-center text-[10px] text-slate-500 font-sans font-bold pb-2 border-b border-slate-200/60 mb-2">
 {(isArabic ? weekdayHeadersAr : weekdayHeadersEn).map((day, idx) => (
 <div key={idx}>{day}</div>
 ))}
 </div>

 {/* Days Grid */}
 <div className="grid grid-cols-7 gap-1">
 {/* Pad first days */}
 {Array.from({ length: firstDay }).map((_, idx) => (
 <div key={`pad-${idx}`} className="h-9"></div>
 ))}

 {/* Main Days */}
 {Array.from({ length: daysCount }).map((_, idx) => {
 const dayNum = idx + 1;
 const isBookedOut = bookedDays.includes(dayNum);
 
 const formattedMonth = String(currentMonth + 1).padStart(2, "0");
 const formattedDay = String(dayNum).padStart(2, "0");
 const targetDateStr = `${currentYear}-${formattedMonth}-${formattedDay}`;
 
 const isSelected = selectedDate === targetDateStr;

 // Styling
 let dayStyle = "bg-white hover:bg-slate-50 text-slate-700 border border-slate-100";
 if (isBookedOut) {
 dayStyle = "bg-red-50 text-red-400/50 cursor-not-allowed line-through border border-transparent";
 } else if (isSelected) {
 dayStyle = "bg-blue-600 text-white font-bold border border-blue-600 shadow-sm";
 }

 return (
 <button
 key={`day-${dayNum}`}
 id={`calendar-day-btn-${dayNum}`}
 type="button"
 disabled={isBookedOut}
 onClick={() => handleDateSelect(dayNum)}
 className={`h-9 rounded-lg flex flex-col items-center justify-center text-xs font-mono transition cursor-pointer relative ${dayStyle}`}
 >
 <span>{dayNum}</span>
 {isBookedOut && (
 <span className="absolute bottom-0.5 w-1 h-1 bg-red-400 rounded-full"></span>
 )}
 </button>
 );
 })}
 </div>
 </div>

 {/* Legend */}
 <div className="flex gap-4 justify-center text-[11px] font-mono text-slate-500">
 <span className="flex items-center gap-1.5">
 <span className="w-2.5 h-2.5 rounded bg-blue-600 inline-block"></span>
 {isArabic ? "محدد" : "Selected"}
 </span>
 <span className="flex items-center gap-1.5">
 <span className="w-2.5 h-2.5 rounded bg-red-50 border border-red-100 inline-block"></span>
 {isArabic ? "محجوز بالكامل" : "Fully Booked"}
 </span>
 <span className="flex items-center gap-1.5">
 <span className="w-2.5 h-2.5 rounded bg-white border border-slate-200 inline-block"></span>
 {isArabic ? "متاح" : "Available"}
 </span>
 </div>
 </div>

 {/* Booking Form (7 cols) */}
 <form onSubmit={handleFormSubmit} className="lg:col-span-7 space-y-4">
 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
 {/* Date Input */}
 <div className="space-y-1.5">
 <label className="text-xs font-semibold text-slate-700 block">{isArabic ? "التاريخ المحدد للحفل:" : "Selected Event Date:"}</label>
 <input
 id="booking-date-input"
 type="date"
 required
 value={selectedDate}
 onChange={(e) => setSelectedDate(e.target.value)}
 className="w-full bg-white border border-slate-200 text-slate-800 text-sm rounded-xl px-4 py-2.5 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition"
 />
 </div>

 {/* Offer Package Select */}
 <div className="space-y-1.5">
 <label className="text-xs font-semibold text-slate-700 block">{isArabic ? "الباقة المطلوبة:" : "Choose Package:"}</label>
 <select
 id="booking-package-select"
 value={offerId}
 onChange={(e) => setOfferId(parseInt(e.target.value))}
 className="w-full bg-white border border-slate-200 text-slate-800 text-sm rounded-xl px-4 py-2.5 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition"
 >
 {OFFERS.map((o) => (
 <option key={o.id} value={o.id}>
 {isArabic ? o.nameAr : o.name}
 </option>
 ))}
 </select>
 </div>
 </div>

 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
 {/* Customer Name */}
 <div className="space-y-1.5">
 <label className="text-xs font-semibold text-slate-700 block">{isArabic ? "اسم العميل / الخريج الثنائي:" : "Full Name:"}</label>
 <input
 id="booking-name-input"
 type="text"
 required
 placeholder={isArabic ? "مثال: سارة أحمد" : "e.g., Sarah Ahmed"}
 value={name}
 onChange={(e) => setName(e.target.value)}
 className="w-full bg-white border border-slate-200 text-slate-800 text-sm rounded-xl px-4 py-2.5 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition"
 />
 </div>

 {/* Phone number */}
 <div className="space-y-1.5">
 <label className="text-xs font-semibold text-slate-700 block">{isArabic ? "رقم الجوال للتواصل:" : "Mobile Phone Number:"}</label>
 <input
 id="booking-phone-input"
 type="tel"
 required
 placeholder={isArabic ? "مثال: 0546565410" : "e.g., 0546565410"}
 value={phone}
 onChange={(e) => setPhone(e.target.value)}
 className="w-full bg-white border border-slate-200 text-slate-800 text-sm rounded-xl px-4 py-2.5 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition text-left"
 />
 </div>
 </div>

 {/* Estimated Guests Count selector */}
 <div className="space-y-1.5 bg-slate-50 p-4 rounded-xl border border-slate-200">
 <div className="flex justify-between items-center text-xs text-slate-500 mb-1">
 <span>{isArabic ? "عدد الحضور المقدر:" : "Estimated Guest Count:"}</span>
 <span className="font-bold text-blue-600 font-mono">{guestsCount} {isArabic ? "شخص" : "guests"}</span>
 </div>
 <input
 id="booking-guests-slider"
 type="range"
 min="40"
 max="120"
 value={guestsCount}
 onChange={(e) => setGuestsCount(parseInt(e.target.value))}
 className="w-full accent-blue-600 bg-slate-200 h-1.5 rounded appearance-none cursor-pointer"
 />
 </div>

 {/* Price Estimator row */}
 {selectedDate && (
 <div className="bg-blue-50/60 border border-blue-100 rounded-xl p-4 flex items-center justify-between text-xs text-slate-700">
 <div>
 <span className="text-slate-500 block">{isArabic ? "سعر الباقة والتعديلات التعديرية:" : "Estimated Core Price:"}</span>
 <span className="text-[10px] text-slate-400 leading-none block mt-0.5">
 {isWeekend ? (isArabic ? "تطبيق أسعار الويكند (الخميس والجمعة)" : "Weekend rate applied") : (isArabic ? "تطبيق أسعار وسط الأسبوع" : "Midweek rate applied")}
 </span>
 </div>
 <div className="text-right">
 <span className="font-mono text-base font-bold text-blue-600">{totalPrice}</span>
 <span className="ml-1 text-xs text-blue-600">{isArabic ? "ريال" : "SAR"}</span>
 </div>
 </div>
 )}

 <button
 id="booking-submit-btn"
 type="submit"
 disabled={!selectedDate || !name.trim() || !phone.trim()}
 className="w-full py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-100 text-white disabled:text-slate-400 font-bold rounded-xl transition shadow cursor-pointer text-sm"
 >
 {isArabic ? "طلب تأكيد الحجز المبدئي للقاعة" : "Submit Initial Booking Reservation"}
 </button>
 </form>
 </div>
 ) : (
 /* Booking Confirmation Card visual */
 <div className="bg-white border border-blue-200 rounded-2xl p-6 md:p-8 text-center max-w-xl mx-auto space-y-6 relative overflow-hidden shadow-md">
 {/* subtle blue light watermarks */}
 <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full blur-2xl"></div>
 
 <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner border border-emerald-200">
 <CheckCircle2 className="w-8 h-8 animate-bounce" />
 </div>

 <div className="space-y-1.5">
 <h4 className="text-xl font-bold text-slate-900 font-sans tracking-tight">
 {isArabic ? "تم استلام طلب حجز قاعة الياقوت بنجاح!" : "Booking Request Received!"}
 </h4>
 <p className="text-xs text-slate-500 max-w-md mx-auto">
 {isArabic
 ? "لقد قمنا بحفظ طلب حجزك المبدئي محلياً في نظامنا. يرجى التواصل مع إدارة القاعة عبر الواتساب لتأكيد العربون وتثبيت الموعد."
 : "Your initial booking draft is stored. Please communicate with the Al-Yaqout office via WhatsApp with your code to verify deposit."}
 </p>
 </div>

 {/* Ticket Receipt Visual */}
 <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-5 text-right font-sans text-xs space-y-3 relative shadow-inner">
 <div className="flex justify-between items-center pb-2 border-b border-slate-200">
 <span className="text-slate-400 font-mono text-[10px] uppercase">{isArabic ? "رقم المرجع الموحد" : "Booking Ref"}</span>
 <span className="font-mono text-blue-600 font-bold text-sm tracking-widest">{bookingRef}</span>
 </div>

 <div className="grid grid-cols-2 gap-3 pt-1">
 <div>
 <span className="text-slate-400 block text-[10px]">{isArabic ? "اسم العميل" : "Customer Name"}</span>
 <span className="text-slate-800 font-semibold">{name}</span>
 </div>
 <div>
 <span className="text-slate-400 block text-[10px]">{isArabic ? "رقم الجوال" : "Phone"}</span>
 <span className="text-slate-800 font-mono font-medium">{phone}</span>
 </div>
 </div>

 <div className="grid grid-cols-2 gap-3 pt-2">
 <div>
 <span className="text-slate-400 block text-[10px]">{isArabic ? "التاريخ المطلوب" : "Requested Date"}</span>
 <span className="text-slate-800 font-mono font-semibold">{selectedDate}</span>
 </div>
 <div>
 <span className="text-slate-400 block text-[10px]">{isArabic ? "عدد الحضور" : "Guests Count"}</span>
 <span className="text-slate-800 font-semibold">{guestsCount} {isArabic ? "شخص" : "persons"}</span>
 </div>
 </div>

 <div className="border-t border-slate-200 pt-3 flex justify-between items-center">
 <div>
 <span className="text-slate-400 block text-[10px]">{isArabic ? "الباقة" : "Package"}</span>
 <span className="text-slate-700 font-medium">{isArabic ? chosenOffer.nameAr : chosenOffer.name}</span>
 </div>
 <div className="text-left">
 <span className="text-slate-400 block text-[10px]">{isArabic ? "التكلفة التقديرية" : "Total Price"}</span>
 <span className="text-blue-600 font-bold font-mono text-sm">{totalPrice} {isArabic ? "ريال" : "SAR"}</span>
 </div>
 </div>
 </div>

 <div className="flex flex-col sm:flex-row gap-3 pt-2">
 <button
 id="booking-reset-btn"
 onClick={() => setIsBooked(false)}
 className="flex-1 py-3 border border-slate-200 hover:border-blue-300 hover:text-blue-600 rounded-xl transition text-xs text-slate-600 bg-white hover:bg-slate-50 cursor-pointer shadow-sm"
 >
 {isArabic ? "تقديم طلب حجز آخر" : "Submit Another Request"}
 </button>
 <a
 id="booking-whatsapp-confirm"
 href={getWhatsAppMessageLink()}
 target="_blank"
 rel="noreferrer"
 className="flex-1 py-3 bg-emerald-600 hover:bg-emerald-700 transition text-white font-semibold rounded-xl text-xs flex items-center justify-center gap-2 shadow hover:shadow-emerald-600/10 cursor-pointer"
 >
 <MessageSquare className="w-4 h-4 fill-white text-white" />
 {isArabic ? "تأكيد فوري بالواتساب" : "Confirm via WhatsApp"}
 </a>
 </div>

 <p className="text-[10px] text-slate-400 italic max-w-sm mx-auto leading-relaxed">
 {isArabic
 ? " نحن نضمن خصوصيتكم الكاملة. لا يتم مشاركة بياناتكم لأي أطراف خارجية، ويتم تشفيرها محلياً في خادم متصفحكم."
 : " We secure your privacy. Your data is compiled locally inside your browser storage securely and never leaked."}
 </p>
 </div>
 )
 ) : (
 /* ================= TAB 2: VIRTUAL TOUR SCHEDULER FLOW ================= */
 !isVtBooked ? (
 <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
 {/* Left info column: Host details & benefits (5 cols) */}
 <div className="lg:col-span-5 space-y-6">
 {/* Virtual Benefits */}
 <div className="bg-indigo-50/50 border border-indigo-100 rounded-2xl p-5 space-y-4">
 <span className="text-[10px] font-mono text-indigo-600 font-extrabold uppercase tracking-widest block">
 {isArabic ? "مزايا المعاينة بالفيديو" : "VIDEO WALKTHROUGH ADVANTAGES"}
 </span>
 <h4 className="font-bold text-sm text-slate-800">
 {isArabic ? "وفر وقتك وشاهد كل شيء من منزلك" : "Explore Al-Yaqout Remotely & Securely"}
 </h4>
 <ul className="space-y-3 text-xs text-slate-600">
 <li className="flex items-start gap-2">
 <span className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5"></span>
 <span>{isArabic ? "تغطية مباشرة عالية الدقة (HD) لممر العرسان والمسرح والمسطحات الخارجية." : "Live High-Definition walkthrough of the mirrored catwalk, stage, and outdoor gardens."}</span>
 </li>
 <li className="flex items-start gap-2">
 <span className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5"></span>
 <span>{isArabic ? "استشارات تفصيلية وتنسيق مباشر لخيارات البوفيه والخدمات المكملة." : "Direct consultation and walkthrough for buffet formats, tables, and setup configurations."}</span>
 </li>
 <li className="flex items-start gap-2">
 <span className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5"></span>
 <span>{isArabic ? "إجابة فورية وحية لجميع الاستفسارات التقنية والصوتية دون عناء السفر." : "Immediate, real-time answers to spatial layout, sound design, and timing slots."}</span>
 </li>
 </ul>
 </div>

 {/* Coordinator Host Selection Show */}
 <div className="space-y-3">
 <span className="text-xs font-bold text-slate-700 block">
 {isArabic ? "فريق التنسيق المتوفر للاتصال بك:" : "Available Tour Coordinators:"}
 </span>

 <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
 {/* Coordinator 1: Sarah */}
 <div 
 onClick={() => setVtHost("Sarah")}
 className={`p-4 rounded-xl border transition cursor-pointer text-right flex items-center gap-3 ${
 vtHost === "Sarah"
 ? "border-blue-500 bg-blue-50/30 ring-1 ring-blue-500"
 : "border-slate-200 hover:border-slate-300 bg-white"
 }`}
 >
 <div className="w-10 h-10 rounded-full bg-rose-100 flex items-center justify-center text-rose-600 font-extrabold shrink-0 text-sm">
 S
 </div>
 <div>
 <h5 className="font-bold text-xs text-slate-900">{isArabic ? "أ. سارة" : "Ms. Sarah"}</h5>
 <p className="text-[10px] text-slate-500">{isArabic ? "منسقة المناسبات والديكور" : "Events & Decor Coordinator"}</p>
 <span className="inline-block text-[9px] bg-emerald-100 text-emerald-700 font-bold px-1.5 py-0.5 rounded mt-1">
 {isArabic ? "متاحة الآن" : "Available"}
 </span>
 </div>
 </div>

 {/* Coordinator 2: Mohammed */}
 <div 
 onClick={() => setVtHost("Mohammed")}
 className={`p-4 rounded-xl border transition cursor-pointer text-right flex items-center gap-3 ${
 vtHost === "Mohammed"
 ? "border-blue-500 bg-blue-50/30 ring-1 ring-blue-500"
 : "border-slate-200 hover:border-slate-300 bg-white"
 }`}
 >
 <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-extrabold shrink-0 text-sm">
 M
 </div>
 <div>
 <h5 className="font-bold text-xs text-slate-900">{isArabic ? "أ. محمد" : "Mr. Mohammed"}</h5>
 <p className="text-[10px] text-slate-500">{isArabic ? "مدير التشغيل والتجهيز" : "Operations & Catering Manager"}</p>
 <span className="inline-block text-[9px] bg-emerald-100 text-emerald-700 font-bold px-1.5 py-0.5 rounded mt-1">
 {isArabic ? "متاح الآن" : "Available"}
 </span>
 </div>
 </div>
 </div>
 </div>
 </div>

 {/* Right form column (7 cols) */}
 <form onSubmit={handleVtSubmit} className="lg:col-span-7 space-y-4">
 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
 {/* Full Name */}
 <div className="space-y-1.5">
 <label className="text-xs font-semibold text-slate-700 block">{isArabic ? "الاسم الكريم للاتصال به:" : "Your Full Name:"}</label>
 <input
 id="vt-name-input"
 type="text"
 required
 placeholder={isArabic ? "مثال: أميرة الحربي" : "e.g., Ameera Al-Harbi"}
 value={vtName}
 onChange={(e) => setVtName(e.target.value)}
 className="w-full bg-white border border-slate-200 text-slate-800 text-sm rounded-xl px-4 py-2.5 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition"
 />
 </div>

 {/* Phone number */}
 <div className="space-y-1.5">
 <label className="text-xs font-semibold text-slate-700 block">{isArabic ? "رقم الجوال لتلقي الاتصال:" : "Mobile Phone Number:"}</label>
 <input
 id="vt-phone-input"
 type="tel"
 required
 placeholder={isArabic ? "مثال: 0546565410" : "e.g., 0546565410"}
 value={vtPhone}
 onChange={(e) => setVtPhone(e.target.value)}
 className="w-full bg-white border border-slate-200 text-slate-800 text-sm rounded-xl px-4 py-2.5 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition text-left"
 />
 </div>
 </div>

 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
 {/* Tour Date */}
 <div className="space-y-1.5">
 <label className="text-xs font-semibold text-slate-700 block">{isArabic ? "تاريخ الزيارة المطلوبة:" : "Preferred Tour Date:"}</label>
 <input
 id="vt-date-input"
 type="date"
 required
 min={new Date().toISOString().split("T")[0]}
 value={vtDate}
 onChange={(e) => setVtDate(e.target.value)}
 className="w-full bg-white border border-slate-200 text-slate-800 text-sm rounded-xl px-4 py-2.5 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition"
 />
 </div>

 {/* Preferred Time Slot */}
 <div className="space-y-1.5">
 <label className="text-xs font-semibold text-slate-700 block">{isArabic ? "فترة الاتصال المفضلة:" : "Preferred Time Slot:"}</label>
 <select
 id="vt-timeslot-select"
 value={vtTimeSlot}
 onChange={(e) => setVtTimeSlot(e.target.value)}
 className="w-full bg-white border border-slate-200 text-slate-800 text-sm rounded-xl px-4 py-2.5 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition"
 >
 <option value="16:00 - 17:00">4:00 PM - 5:00 PM</option>
 <option value="17:00 - 18:00">5:00 PM - 6:00 PM</option>
 <option value="18:00 - 19:00">6:00 PM - 7:00 PM</option>
 <option value="19:00 - 20:00">7:00 PM - 8:00 PM</option>
 <option value="20:00 - 21:00">8:00 PM - 9:00 PM</option>
 </select>
 </div>
 </div>

 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
 {/* Video Platform */}
 <div className="space-y-1.5">
 <label className="text-xs font-semibold text-slate-700 block">{isArabic ? "تطبيق مكالمة الفيديو المفضل:" : "Preferred Video Application:"}</label>
 <div className="grid grid-cols-3 gap-2">
 {[
 { id: "WhatsApp", nameAr: "واتساب", nameEn: "WhatsApp" },
 { id: "GoogleMeet", nameAr: "جوجل ميت", nameEn: "Google Meet" },
 { id: "Zoom", nameAr: "زووم", nameEn: "Zoom" }
 ].map((p) => (
 <button
 key={p.id}
 type="button"
 onClick={() => setVtPlatform(p.id)}
 className={`py-2 px-1 text-center text-xs rounded-xl border transition cursor-pointer font-bold ${
 vtPlatform === p.id
 ? "bg-indigo-50 border-indigo-500 text-indigo-600 shadow-sm font-black"
 : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50"
 }`}
 >
 {isArabic ? p.nameAr : p.nameEn}
 </button>
 ))}
 </div>
 </div>

 {/* Virtual Host Selected (Hidden but bound to state) */}
 <div className="space-y-1.5">
 <label className="text-xs font-semibold text-slate-700 block">{isArabic ? "المسؤول المنسق:" : "Assigned Coordinator:"}</label>
 <div className="py-2.5 px-4 bg-slate-50 border border-slate-200 rounded-xl text-slate-700 text-xs font-bold flex items-center justify-between">
 <span>{vtHost === "Sarah" ? (isArabic ? "أ. سارة (منسقة المناسبات)" : "Ms. Sarah") : (isArabic ? "أ. محمد (مدير التشغيل)" : "Mr. Mohammed")}</span>
 <span className="text-[10px] text-emerald-600 font-extrabold font-mono">● {isArabic ? "متصل" : "Online"}</span>
 </div>
 </div>
 </div>

 {/* Special Request Focus Notes */}
 <div className="space-y-1.5">
 <label className="text-xs font-semibold text-slate-700 block">{isArabic ? "أمور تود التركيز عليها أثناء الجولة (اختياري):" : "Special notes / Areas to focus on (Optional):"}</label>
 <textarea
 id="vt-notes-textarea"
 rows={2}
 placeholder={isArabic ? "مثال: ممر العروس، كوشة العروس، تجهيزات المطبخ..." : "e.g., Catwalk lighting, buffet stage setup, dining chairs..."}
 value={vtNotes}
 onChange={(e) => setVtNotes(e.target.value)}
 className="w-full bg-white border border-slate-200 text-slate-800 text-sm rounded-xl px-4 py-2.5 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition resize-none text-right"
 />
 </div>

 {/* Submit Virtual Tour btn */}
 <button
 id="vt-submit-btn"
 type="submit"
 disabled={!vtName.trim() || !vtPhone.trim() || !vtDate}
 className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-100 text-white disabled:text-slate-400 font-bold rounded-xl transition shadow cursor-pointer text-sm flex items-center justify-center gap-2"
 >
 <Video className="w-4 h-4 text-white" />
 {isArabic ? "جدولة وتأكيد موعد الزيارة الافتراضية بالفيديو" : "Schedule Live Virtual Video Tour"}
 </button>
 </form>
 </div>
 ) : (
 /* Virtual Tour Confirmation Card visual */
 <div className="bg-white border border-indigo-200 rounded-2xl p-6 md:p-8 text-center max-w-xl mx-auto space-y-6 relative overflow-hidden shadow-md">
 {/* subtle indigo light watermarks */}
 <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 rounded-full blur-2xl"></div>
 
 <div className="w-14 h-14 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center mx-auto shadow-inner border border-indigo-200">
 <CheckCircle2 className="w-8 h-8 animate-bounce" />
 </div>

 <div className="space-y-1.5">
 <h4 className="text-xl font-bold text-slate-900 font-sans tracking-tight">
 {isArabic ? "تمت جدولة زيارتك الافتراضية بنجاح!" : "Virtual Tour Scheduled successfully!"}
 </h4>
 <p className="text-xs text-slate-500 max-w-md mx-auto">
 {isArabic
 ? "لقد قمنا بحفظ طلب جولتك المباشرة. يرجى تأكيد الموعد عبر الواتساب مع منسقك المختار للتأهب والاتصال بك في الوقت المحدد."
 : "Your walkthrough request has been saved. Please confirm via WhatsApp with your assigned coordinator to prepare for the live video call."}
 </p>
 </div>

 {/* Tour Ticket Receipt Visual */}
 <div className="bg-slate-50 border border-indigo-100 rounded-xl p-5 text-right font-sans text-xs space-y-3 relative shadow-inner">
 <div className="flex justify-between items-center pb-2 border-b border-indigo-100">
 <span className="text-slate-400 font-mono text-[10px] uppercase">{isArabic ? "رقم مرجع الزيارة الافتراضية" : "Virtual Tour Ref"}</span>
 <span className="font-mono text-indigo-600 font-bold text-sm tracking-widest">{vtRef}</span>
 </div>

 <div className="grid grid-cols-2 gap-3 pt-1">
 <div>
 <span className="text-slate-400 block text-[10px]">{isArabic ? "الاسم" : "Name"}</span>
 <span className="text-slate-800 font-semibold">{vtName}</span>
 </div>
 <div>
 <span className="text-slate-400 block text-[10px]">{isArabic ? "رقم الجوال" : "Phone"}</span>
 <span className="text-slate-800 font-mono font-medium">{vtPhone}</span>
 </div>
 </div>

 <div className="grid grid-cols-2 gap-3 pt-2">
 <div>
 <span className="text-slate-400 block text-[10px]">{isArabic ? "تاريخ الزيارة" : "Tour Date"}</span>
 <span className="text-slate-800 font-mono font-semibold">{vtDate}</span>
 </div>
 <div>
 <span className="text-slate-400 block text-[10px]">{isArabic ? "فترة الاتصال" : "Time Slot"}</span>
 <span className="text-slate-800 font-semibold">{vtTimeSlot}</span>
 </div>
 </div>

 <div className="grid grid-cols-2 gap-3 pt-2 border-t border-slate-200 pt-2.5">
 <div>
 <span className="text-slate-400 block text-[10px]">{isArabic ? "المنصة المفضلة" : "Preferred Platform"}</span>
 <span className="text-slate-800 font-semibold">{vtPlatform === "WhatsApp" ? (isArabic ? "واتساب فيديو" : "WhatsApp Video") : vtPlatform === "GoogleMeet" ? "Google Meet" : "Zoom"}</span>
 </div>
 <div>
 <span className="text-slate-400 block text-[10px]">{isArabic ? "منسق الجولة" : "Assigned Coordinator"}</span>
 <span className="text-indigo-600 font-bold">{vtHost === "Sarah" ? (isArabic ? "أ. سارة" : "Ms. Sarah") : (isArabic ? "أ. محمد" : "Mr. Mohammed")}</span>
 </div>
 </div>

 {vtNotes.trim() && (
 <div className="border-t border-slate-100 pt-2 text-right">
 <span className="text-slate-400 block text-[10px]">{isArabic ? "التركيز على" : "Focus on"}</span>
 <p className="text-slate-700 italic text-[11px] leading-relaxed mt-0.5">{vtNotes}</p>
 </div>
 )}
 </div>

 <div className="flex flex-col sm:flex-row gap-3 pt-2">
 <button
 id="vt-reset-btn"
 onClick={() => setIsVtBooked(false)}
 className="flex-1 py-3 border border-slate-200 hover:border-indigo-300 hover:text-indigo-600 rounded-xl transition text-xs text-slate-600 bg-white hover:bg-slate-50 cursor-pointer shadow-sm"
 >
 {isArabic ? "جدولة موعد آخر" : "Schedule Another Tour"}
 </button>
 <a
 id="vt-whatsapp-confirm"
 href={getVtWhatsAppMessageLink()}
 target="_blank"
 rel="noreferrer"
 className="flex-1 py-3 bg-emerald-600 hover:bg-emerald-700 transition text-white font-semibold rounded-xl text-xs flex items-center justify-center gap-2 shadow hover:shadow-emerald-600/10 cursor-pointer"
 >
 <MessageSquare className="w-4 h-4 fill-white text-white" />
 {isArabic ? "تأكيد موعد الزيارة بالواتساب" : "Confirm Tour via WhatsApp"}
 </a>
 </div>

 <p className="text-[10px] text-slate-400 italic max-w-sm mx-auto leading-relaxed">
 {isArabic
 ? " نلتزم بالخصوصية التامة. سيتم الاتصال بك حصراً في التوقيت الذي قمت بتحديده."
 : " We strictly secure your privacy. The coordinator will call you precisely within your requested slot."}
 </p>
 </div>
 )
 )}

 {/* Real Villa External View & Gardens Showcase (Items 18 to 22) */}
 <div className="border border-slate-200/80 rounded-2xl p-6 bg-slate-50 space-y-6">
 <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200/60 pb-4">
 <div className="space-y-1">
 <span className="text-[10px] font-mono text-blue-600 font-bold uppercase tracking-widest flex items-center gap-1">
 <Sparkles className="w-3.5 h-3.5 text-blue-600" />
 {isArabic ? "الواجهات والجلسات الخارجية" : "VILLA EXTERIOR & OUTDOOR LAWNS"}
 </span>
 <h4 className="text-lg font-bold text-slate-900">
 {isArabic ? "معاينة حقيقية لواجهة الفيلا والحدائق الخارجية" : "Real Visual Preview of Al-Yaqout Villa & Outdoors"}
 </h4>
 <p className="text-xs text-slate-500">
 {isArabic 
 ? "شاهد التصميم المعماري الحديث والحدائق والمسطحات الخضراء ومواقف السيارات المؤمنة لضيوفك." 
 : "Browse un-edited visual snapshots of our outer facades, green lawns, and secured guest parking fields."}
 </p>
 </div>
 <span className="text-[11px] font-semibold text-blue-600 bg-blue-50 border border-blue-100 px-3 py-1 rounded-full self-start sm:self-center">
 {isArabic ? "٥ أوساط تفاعلية" : "5 Interactive Media"}
 </span>
 </div>

 <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
 {exteriorMedia.map((item) => (
 <div
 key={item.id}
 onClick={() => {
 setLightboxItem(item);
 setUseIframe(true);
 }}
 className="group relative bg-slate-900 rounded-xl overflow-hidden aspect-[4/3] border border-slate-200 hover:border-blue-400 hover:shadow-lg hover:scale-[1.03] transition-all duration-300 cursor-pointer"
 >
 <img
 src={item.image}
 srcSet={getImageSrcSet(item.image)}
 sizes="(max-width: 640px) 100vw, (max-width: 1024px) 33vw, 400px"
 alt={isArabic ? item.title : item.titleEn}
 referrerPolicy="no-referrer"
 loading="lazy"
 decoding="async"
 className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition duration-500"
 />
 <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent p-2.5 flex flex-col justify-end">
 <span className="text-[8px] bg-blue-600 text-white font-bold px-1.5 py-0.5 rounded w-fit mb-1">
 {isArabic ? "المساحة الخارجية" : "External Space"}
 </span>
 <p className="text-[10px] font-bold text-white line-clamp-1 leading-snug">
 {isArabic ? item.title : item.titleEn}
 </p>
 </div>
 <div className="absolute top-2 right-2 p-1 bg-slate-950/60 rounded-full text-white opacity-0 group-hover:opacity-100 transition-opacity">
 <Maximize2 className="w-3 h-3" />
 </div>
 </div>
 ))}
 </div>
 </div>

 {/* Professional Booking Rules, Payment Escrow & FAQ */}
 <div className="bg-[#fafbfd] border border-slate-200/80 rounded-3xl p-6 md:p-8 space-y-8" style={{ direction: isArabic ? "rtl" : "ltr" }}>
 {/* Section Header */}
 <div className="flex items-center gap-3 border-b border-slate-200/60 pb-4">
 <div className="p-2 bg-blue-50 rounded-xl">
 <ShieldCheck className="w-5 h-5 text-blue-600" />
 </div>
 <div>
 <h4 className="font-bold text-base text-slate-900 font-sans">
 {isArabic ? "دليل وضوابط حجز وتثبيت قاعة الياقوت" : "Al-Yaqout Unified Booking & Policy Directive"}
 </h4>
 <p className="text-xs text-slate-500 mt-0.5">
 {isArabic 
 ? "بروتوكول السداد المعتمد، شروط الضمان المالي، والإجابات عن الأسئلة الشائعة للحفلات." 
 : "Official payment structure, security escrow terms, and answers to reservation inquiries."}
 </p>
 </div>
 </div>

 {/* 3-Column Policy Summary */}
 <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs leading-relaxed">
 {/* Policy Column 1 */}
 <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm space-y-3">
 <div className="flex items-center gap-2 text-blue-600">
 <Clock className="w-4 h-4" />
 <h5 className="font-bold text-slate-800 text-sm">
 {isArabic ? "صلاحية الحجز المبدئي" : "Draft Holding Hold (48 Hrs)"}
 </h5>
 </div>
 <p className="text-slate-500 font-medium">
 {isArabic
 ? "عند تقديم طلب حجز عبر الموقع، يتم تعليق التاريخ لـ 48 ساعة فقط كحجز مبدئي. يجب تحويل عربون تثبيت الموعد (1,000 ريال سعودي) قبل انتهاء هذه المدة، وإلا سيتم فتح شواغر التاريخ تلقائياً للمستخدمين الآخرين."
 : "When submitting a draft booking on this portal, your selected date is held for 48 hours. The initial booking deposit (1,000 SAR) must be paid before expiry to lock your reservation, otherwise, the date re-opens."}
 </p>
 </div>

 {/* Policy Column 2 */}
 <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm space-y-3">
 <div className="flex items-center gap-2 text-indigo-600">
 <Laptop className="w-4 h-4" />
 <h5 className="font-bold text-slate-800 text-sm">
 {isArabic ? "بروتوكول السداد والدفعات" : "Certified Escrow Milestones"}
 </h5>
 </div>
 <p className="text-slate-500 font-medium">
 {isArabic
 ? "يتم توزيع تكلفة الباقة المتبقية على دفعتين: الدفعة الثانية (50%) تُستحق قبل موعد المناسبة بـ 30 يوماً ويتم بموجبها اختيار قائمة الطعام وتفاصيل الديكور، والدفعة الأخيرة (50%) تُسدد بالكامل قبل 7 أيام من تاريخ الحفل."
 : "The remaining balance is split into two instalments: The second payment (50%) is due 30 days prior, triggering buffet selection and decor locking. The final 50% must be fully settled 7 days before the ceremony."}
 </p>
 </div>

 {/* Policy Column 3 */}
 <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm space-y-3">
 <div className="flex items-center gap-2 text-amber-600">
 <AlertCircle className="w-4 h-4" />
 <h5 className="font-bold text-slate-800 text-sm">
 {isArabic ? "ضمان الأضرار والتلفيات" : "Refundable Security Deposit"}
 </h5>
 </div>
 <p className="text-slate-500 font-medium">
 {isArabic
 ? "يتم دفع مبلغ تأمين مسترد بقيمة 1,500 ريال نقداً قبل الحفل، لضمان سلامة التجهيزات التقنية، أجهزة الصوت، وجدران الجبس الفاخرة. يُسترد التأمين بالكامل فور انتهاء الحفل والتأكد من خلو المكان من الأضرار."
 : "A refundable security deposit of 1,500 SAR is collected in cash on the event day to insure audio-visual fixtures, mirrored aisles, and furniture. This is refunded immediately post-event after successful inspection."}
 </p>
 </div>
 </div>

 {/* Detailed FAQ Section */}
 <div className="space-y-4">
 <h5 className="font-bold text-sm text-slate-800">
 {isArabic ? "الأسئلة الأكثر شيوعاً حول الحجوزات والتنسيق:" : "Frequently Asked Questions About Reservations:"}
 </h5>

 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
 {/* FAQ 1 */}
 <div className="bg-slate-50 p-4.5 rounded-xl border border-slate-200/60 space-y-1.5">
 <h6 className="font-bold text-slate-900 text-xs flex items-center gap-2">
 <span className="w-2 h-2 rounded-full bg-blue-600"></span>
 {isArabic ? "هل يمكنني تعديل تاريخ المناسبة بعد سداد العربون؟" : "Can I change the date of my event after paying the deposit?"}
 </h6>
 <p className="text-[11px] text-slate-500 font-medium leading-relaxed">
 {isArabic
 ? "نعم، يمكنك تأجيل المناسبة لمرة واحدة مجاناً بشرط إبلاغ إدارة القاعة بطلب رسمي قبل 30 يوماً على الأقل من التاريخ المحجوز سابقاً، ويكون ذلك رهناً بتوفر شواغر التواريخ المطلوبة في قاعة الياقوت."
 : "Yes, you can postpone your event once free of charge, provided you notify our office at least 30 days prior. Postponement is strictly subject to Al-Yaqout's scheduling availability."}
 </p>
 </div>

 {/* FAQ 2 */}
 <div className="bg-slate-50 p-4.5 rounded-xl border border-slate-200/60 space-y-1.5">
 <h6 className="font-bold text-slate-900 text-xs flex items-center gap-2">
 <span className="w-2 h-2 rounded-full bg-indigo-600"></span>
 {isArabic ? "هل تتوفر غرف خاصة لتجهيز العروس أو الخريجين؟" : "Are private suites provided for preparation?"}
 </h6>
 <p className="text-[11px] text-slate-500 font-medium leading-relaxed">
 {isArabic
 ? "نعم، تشتمل القاعة على جناح الخريجين والعروسة الفاخر (VIP Suite) المجهز بخصوصية تامة، ومرايا إضاءة كاملة، وتكييف هواء مركزي مستقل، وكنب وثير للاستراحة وتجهيز المكياج والملابس قبل بدء المناسبة."
 : "Absolutely! The hall features a luxurious, air-conditioned graduates/bridal VIP suite equipped with massive makeup mirrors, comfortable leather seating, and complete privacy for outfit preparations."}
 </p>
 </div>

 {/* FAQ 3 */}
 <div className="bg-slate-50 p-4.5 rounded-xl border border-slate-200/60 space-y-1.5">
 <h6 className="font-bold text-slate-900 text-xs flex items-center gap-2">
 <span className="w-2 h-2 rounded-full bg-amber-600"></span>
 {isArabic ? "هل يُسمح باستقطاب شركات ضيافة وبوفيه من الخارج؟" : "Am I allowed to bring external catering vendors?"}
 </h6>
 <p className="text-[11px] text-slate-500 font-medium leading-relaxed">
 {isArabic
 ? "باقاتنا الماسية والبلاتينية شاملة للبوفيه المفتوح الفاخر لضمان الجودة العالية والاشتراطات الصحية الصارمة. في حال رغبتكم في الاستعانة بجهة طهي خارجية، يُشترط الحصول على ترخيص صحي رسمي معتمد."
 : "Our Diamond and Platinum packages include our gourmet open buffet. If you wish to bring an external catering company, they must present a valid municipality health license and sign Al-Yaqout's food handling agreement."}
 </p>
 </div>

 {/* FAQ 4 */}
 <div className="bg-slate-50 p-4.5 rounded-xl border border-slate-200/60 space-y-1.5">
 <h6 className="font-bold text-slate-900 text-xs flex items-center gap-2">
 <span className="w-2 h-2 rounded-full bg-emerald-600"></span>
 {isArabic ? "هل توفر القاعة مواقف سيارات كافية وآمنة للحضور؟" : "Is there ample and secure parking on-site?"}
 </h6>
 <p className="text-[11px] text-slate-500 font-medium leading-relaxed">
 {isArabic
 ? "نعم، تضم الفيلا والساحة الخارجية مجمع مواقف سيارات آمن وواسع، ومراقب بالكاميرات الأمنية لسلامة ممتلكات الضيوف، ويتسع للتكامل السلس لجميع الحضور دون أي إزعاج أو ازدحام مروري."
 : "Yes, our external villa grounds host a spacious, camera-monitored private parking field. It is designed to accommodate guest vehicles easily, ensuring convenient entry and maximum security."}
 </p>
 </div>

 {/* FAQ 5 */}
 <div className="bg-slate-50 p-4.5 rounded-xl border border-slate-200/60 space-y-1.5">
 <h6 className="font-bold text-slate-900 text-xs flex items-center gap-2">
 <span className="w-2 h-2 rounded-full bg-rose-600"></span>
 {isArabic ? "ما هي ساعات الدخول المتاحة للبدء بتجهيز الحفلة؟" : "What are the allowed entry hours for early event setup?"}
 </h6>
 <p className="text-[11px] text-slate-500 font-medium leading-relaxed">
 {isArabic
 ? "يُتاح حجز القاعة والفيلا والجناح الملكي من الساعة 4:00 عصراً يوم المناسبة لتسهيل دخول كادر المكياج، المصورة، ومصممة الديكور للتجهيز المريح، وتستمر السهرة حتى الساعة 3:00 صباحاً."
 : "Clients and their prep crew can access the villa, bridal suite, and hall starting at 4:00 PM on the event day for relaxed setup. Events run up to 3:00 AM."}
 </p>
 </div>

 {/* FAQ 6 */}
 <div className="bg-slate-50 p-4.5 rounded-xl border border-slate-200/60 space-y-1.5">
 <h6 className="font-bold text-slate-900 text-xs flex items-center gap-2">
 <span className="w-2 h-2 rounded-full bg-sky-600"></span>
 {isArabic ? "هل تتوفر أجهزة دي جي وإضاءة مسرحية مع المشرفة الصوتية؟" : "Is a DJ sound system and lighting included with a sound technician?"}
 </h6>
 <p className="text-[11px] text-slate-500 font-medium leading-relaxed">
 {isArabic
 ? "نعم، القاعة مجهزة بسماعات سينمائية توزيع محيطي، إضاءات ليزر ومتحركة (Moving Heads)، كشاف العروس (Spotlight)، ومؤثرات البخار والشرر البارد مع مشرفة صوتية متخصصة."
 : "Yes, the hall features a cinematic sound system, moving head laser lights, bridal spotlight, and cold spark / fog smoke effects operated by a professional sound technician."}
 </p>
 </div>
 </div>
 </div>
 </div>

 {/* Internal Lightbox Modal */}
 <AnimatePresence>
 {lightboxItem && (
 <motion.div
 initial={{ opacity: 0 }}
 animate={{ opacity: 1 }}
 exit={{ opacity: 0 }}
 className="fixed inset-0 bg-slate-950/98 z-50 flex flex-col justify-between overflow-hidden"
 onClick={() => setLightboxItem(null)}
 >
 {/* Top Bar Controls */}
 <div 
 className="bg-slate-900/80 backdrop-blur-md border-b border-slate-800 py-3.5 px-6 flex items-center justify-between relative z-50"
 onClick={(e) => e.stopPropagation()}
 >
 <div>
 <h4 className="text-sm md:text-base font-bold text-white">
 {isArabic ? lightboxItem.title : lightboxItem.titleEn}
 </h4>
 <p className="text-[10px] text-blue-400 font-mono uppercase mt-0.5">
 {isArabic ? "معاينة حية للواجهة والحدائق" : "Al-Yaqout Live Exterior Preview"}
 </p>
 </div>

 <div className="flex items-center gap-2">
 {!lightboxItem.hasTextDetails && (
 <button
 onClick={() => setUseIframe(!useIframe)}
 className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-blue-600 text-white transition hover:bg-blue-700 cursor-pointer"
 >
 {useIframe ? <Play className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
 <span>{useIframe ? (isArabic ? "مشغل تفاعلي" : "Interactive Player") : (isArabic ? "عرض سريع" : "Static View")}</span>
 </button>
 )}

 {!lightboxItem.hasTextDetails && (
 <a
 href={lightboxItem.link}
 target="_blank"
 rel="noopener noreferrer"
 className="bg-slate-800 text-slate-200 hover:bg-slate-700 p-2 rounded-lg transition"
 onClick={(e) => e.stopPropagation()}
 >
 <ExternalLink className="w-4 h-4" />
 </a>
 )}

 <button
 onClick={() => setLightboxItem(null)}
 className="bg-slate-800 text-slate-300 hover:bg-blue-600 hover:text-white p-2 rounded-lg transition cursor-pointer"
 >
 <X className="w-4 h-4" />
 </button>
 </div>
 </div>

 {/* Main Stage */}
 <div className="flex-1 relative flex items-center justify-center p-4">
 <div 
 className={`w-full max-w-4xl h-[65vh] rounded-2xl overflow-hidden flex items-center justify-center relative shadow-2xl ${
 lightboxItem.hasTextDetails ? "bg-white p-2 sm:p-4" : "bg-slate-900 border border-slate-800"
 }`}
 onClick={(e) => e.stopPropagation()}
 >
 {lightboxItem.hasTextDetails ? (
 <div className="w-full h-full overflow-y-auto bg-white rounded-xl">
 <InteractiveTextDetails itemId={lightboxItem.id} isArabic={isArabic} />
 </div>
 ) : useIframe ? (
 <video
      src={`/api/video-stream/${lightboxItem.driveId}`}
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
 ) : (
 <img
 src={lightboxItem.image}
 srcSet={getImageSrcSet(lightboxItem.image)}
 sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 1200px"
 loading="lazy"
 decoding="async"
 alt={lightboxItem.title}
 referrerPolicy="no-referrer"
 className="max-w-full max-h-full object-contain"
 />
 )}
 </div>
 </div>

 {/* Bottom guide */}
 <div className="bg-slate-900/90 py-3 px-6 text-center text-xs text-slate-400">
 {lightboxItem.hasTextDetails ? (
 <span>
 {isArabic
 ? " تمت صياغة وعرض تفاصيل هذا المنشور المكتوب بشكل رقمي أنيق وتفاعلي بدلاً من عرض صورة رديئة."
 : " This flyer's details are formulated and presented in an elegant, interactive layout."}
 </span>
 ) : (
 <span>
 {isArabic 
 ? " يمكنك متابعة حجز موعدك والتنسيق المباشر بالدعم بمجرد ملء الحقول أعلاه."
 : " Secure your booking date using the live calendar above."}
 </span>
 )}
 </div>
 </motion.div>
 )}
 </AnimatePresence>
 </div>
 );
}
