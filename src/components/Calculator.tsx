import React, { useState, useEffect } from "react";
import { OFFERS, CONTACT_INFO } from "../data";
import { Calculator as CalcIcon, Calendar, Users, DollarSign, Gift, Check, ArrowLeft, Printer, MessageSquare, AlertCircle, BarChart3, TrendingUp, FileDown, Sparkles, Tag, Percent, Clock, CheckCircle2, ShieldCheck, ChevronRight, Camera, Video, Coffee, Utensils, Zap, Layers, SlidersHorizontal, Flower, Plus, X, Image as ImageIcon } from "lucide-react";
import { motion } from "motion/react";
import { useToast } from "../context/ToastContext";
import { jsPDF } from "jspdf";
import html2canvas from "html2canvas";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell
} from "recharts";

interface CalculatorProps {
  isArabic: boolean;
  selectedOfferId: number;
  onSelectOffer: (id: number) => void;
}

// Date helpers
const getInitialDateStr = () => {
  const d = new Date();
  d.setDate(d.getDate() + 10);
  return d.toISOString().split("T")[0];
};

const formatDateForDisplay = (dateStr: string, isArabic: boolean) => {
  if (!dateStr) return "";
  try {
    const d = new Date(dateStr + "T00:00:00");
    const options: Intl.DateTimeFormatOptions = {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    };
    return d.toLocaleDateString(isArabic ? "ar-SA-u-ca-gregory" : "en-US", options);
  } catch (e) {
    return dateStr;
  }
};

export default function Calculator({ isArabic, selectedOfferId, onSelectOffer }: CalculatorProps) {
  const toast = useToast();
  const [dayType, setDayType] = useState<"midweek" | "weekend">("midweek");
  const [selectedDate, setSelectedDate] = useState<string>(getInitialDateStr());
  const [guests, setGuests] = useState<number>(60);
  const [isGeneratingPDF, setIsGeneratingPDF] = useState<boolean>(false);
  const [selectedAddOnCategory, setSelectedAddOnCategory] = useState<string>("all");
  const [addOns, setAddOns] = useState<{
    id: string;
    category: "decor" | "media" | "lighting" | "catering";
    name: string;
    nameAr: string;
    descEn: string;
    descAr: string;
    price: number;
    enabled: boolean;
  }[]>(() => {
    const defaultAddOns = [
      {
        id: "flowers",
        category: "decor" as const,
        name: "Fresh Floral Arrangements on Guest Tables",
        nameAr: "تنسيق ورد طبيعي فاخر لطاولات الضيوف",
        descEn: "Custom fresh flower centerpieces matching your event color theme.",
        descAr: "باقات ورد طبيعي فاخر بمنتصف الطاولات بألوان منسقة حسب اختياركم.",
        price: 500,
        enabled: false,
      },
      {
        id: "kosha_decor",
        category: "decor" as const,
        name: "VIP Kosha & Stage Floral Upgrade",
        nameAr: "ترقية خلفية الكوشة والمسرح بالورد الطبيعي VIP",
        descEn: "Elevated floral arches and backdrop styling for the bridal kosha.",
        descAr: "تنسيق ورد طبيعي كثيف ومكثف لخلفية الكوشة ومسرح الزفة بأسلوب ملكي.",
        price: 900,
        enabled: false,
      },
      {
        id: "mirror_runway",
        category: "decor" as const,
        name: "Illuminated Mirror Runway Decor",
        nameAr: "تنسيق ممر المرايا المضيء ومدخل العروس",
        descEn: "Extended glossy mirror runway with embedded warm floor LED lighting.",
        descAr: "ممر مرايا عاكس مع إضاءات أرضية خافتة لممشى زفة ساحر وأنيق.",
        price: 450,
        enabled: false,
      },
      {
        id: "photographer",
        category: "media" as const,
        name: "Professional Female Event Photographer",
        nameAr: "مصورة فوتوغرافية احترافية طوال الحفلة",
        descEn: "Full coverage with edited high-resolution digital album & prints.",
        descAr: "تغطية فوتوغرافية كاملة طوال الحفل مع تسليم ألبوم رقمي عالي الدقة وصور مطبوعة.",
        price: 800,
        enabled: false,
      },
      {
        id: "videographer",
        category: "media" as const,
        name: "Cinematic Video & Teaser Highlight Film",
        nameAr: "تصوير فيديو سينمائي ومونتاج هايلايت الزفة",
        descEn: "4K cinematic video recording with professionally edited 1-minute reel.",
        descAr: "تصوير فيديو بدقة 4K مع مونتاج سينمائي احترافي وفيديو سريع للمشاركة.",
        price: 1200,
        enabled: false,
      },
      {
        id: "photobooth",
        category: "media" as const,
        name: "Instant Print Selfie Photo Booth",
        nameAr: "كشك تصوير فوري مع طباعة استيكرات ومطبوعات للضيوف",
        descEn: "Touchscreen booth with custom frame template and instant printouts.",
        descAr: "جهاز سيلفي تفاعلي مع إطار يحمل اسم العروسين وطباعة فورية تذكارية.",
        price: 600,
        enabled: false,
      },
      {
        id: "stage_lighting",
        category: "lighting" as const,
        name: "Moving-Head Stage & Laser Show Package",
        nameAr: "باقة إضاءات المسرح والليزر والرباعيات الفائقة",
        descEn: "Interactive DMX moving heads, beam spots, and custom laser effects.",
        descAr: "أجهزة إضاءة متحركة DMX، كشافات بيم، ومؤثرات ليزر متفاعلة مع الموسيقى والزفة.",
        price: 500,
        enabled: false,
      },
      {
        id: "fog_sparks",
        category: "lighting" as const,
        name: "Heavy Fog Machine & Cold Sparklers for Entrance",
        nameAr: "جهاز البخار الثقيل (الدخان) مع الشرار البارد لزفة العروس",
        descEn: "Low-lying cloud fog effect with safe indoor cold spark fountains.",
        descAr: "مؤثرات الدخان الثقيل الملامس للأرض مع شلالات الشرار البارد للزفة الكبرى.",
        price: 350,
        enabled: false,
      },
      {
        id: "fountain",
        category: "catering" as const,
        name: "Belgian Chocolate Fountain with Fruits & Treats",
        nameAr: "نافورة الشوكولاتة البلجيكية الفاخرة مع الفواكه والكيك",
        descEn: "Flowing Belgian chocolate with fresh fruit skewers and marshmallows.",
        descAr: "نافورة شوكولاتة بلجيكية دافئة مع أسياخ الفواكه الفاخرة والمارشميلو والحلويات.",
        price: 350,
        enabled: false,
      },
      {
        id: "extrastaff",
        category: "catering" as const,
        name: "2 Extra Female Service Workers",
        nameAr: "عاملتين مباشرتين إضافيتين للمباشرة والخدمة",
        descEn: "Dedicated service staff ensuring continuous coffee & tea top-ups.",
        descAr: "عاملتان إضافيتان بزي موحد أنيق لمباشرة الضيوف وتقديم المشروبات باستمرار.",
        price: 300,
        enabled: false,
      },
      {
        id: "coffee_bar",
        category: "catering" as const,
        name: "Specialty Saudi Coffee & Karak Tea Corner",
        nameAr: "ركن القهوة السعودية المختصة وشاي الكرك والدلال الملكية",
        descEn: "Live station with traditional dallas, dates, cardamoms & specialty brews.",
        descAr: "ركن مباشر بدلال ذهبية ملكية، قهوة سعودية بالهيل والزعفران وشاي كرك طازج.",
        price: 250,
        enabled: false,
      },
    ];

    try {
      const saved = localStorage.getItem("alyoqut_selected_addons");
      if (saved) {
        const parsedIds: string[] = JSON.parse(saved);
        if (Array.isArray(parsedIds)) {
          return defaultAddOns.map((item) => ({
            ...item,
            enabled: parsedIds.includes(item.id),
          }));
        }
      }
    } catch (e) {
      console.error("Failed to parse saved add-ons from localStorage", e);
    }
    return defaultAddOns;
  });

  // Save selected add-on IDs to localStorage whenever addOns changes
  useEffect(() => {
    try {
      const enabledIds = addOns.filter((a) => a.enabled).map((a) => a.id);
      localStorage.setItem("alyoqut_selected_addons", JSON.stringify(enabledIds));
    } catch (e) {
      console.error("Failed to save add-ons state to localStorage", e);
    }
  }, [addOns]);

  const [offers, setOffers] = useState<any[]>(() => {
    const saved = localStorage.getItem("alyoqut_offers");
    return saved ? JSON.parse(saved) : OFFERS;
  });

  const [contact, setContact] = useState<any>(() => {
    const saved = localStorage.getItem("alyoqut_contact");
    return saved ? JSON.parse(saved) : CONTACT_INFO;
  });

  // Calculate Availability details based on selected date
  const getAvailabilityInfo = (dateStr: string) => {
    if (!dateStr) return null;
    const target = new Date(dateStr + "T00:00:00");
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const diffTime = target.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays < 0) {
      return {
        type: "past",
        statusAr: "تاريخ سابق - يرجى تحديد موعد مستقبلي",
        statusEn: "Past Date - Please select a future date",
        badgeClass: "bg-rose-100 text-rose-800 border-rose-300",
        available: false,
        noteAr: "يرجى اختيار موعد لم يحن بعد للاستعلام عن التوفر والحجز.",
        noteEn: "Please pick an upcoming date to verify availability."
      };
    } else if (diffDays <= 3) {
      return {
        type: "urgent",
        statusAr: "متاح للحجز العاجل الفوري ⚡ (طلب عالي جدًا)",
        statusEn: "Open for Urgent Immediate Booking ⚡ (High Demand)",
        badgeClass: "bg-amber-100 text-amber-900 border-amber-300",
        available: true,
        noteAr: "الموعد متاح حالياً! ينصح بدفع العربون فوراً لضمان تثبيت هذا التاريخ القريب.",
        noteEn: "Date slot currently open! Immediate deposit recommended to lock in."
      };
    } else if (diffDays <= 14) {
      return {
        type: "normal",
        statusAr: "متاح ومثالي للحجز المؤكد ✅",
        statusEn: "Available & Ready for Confirmed Booking ✅",
        badgeClass: "bg-emerald-100 text-emerald-800 border-emerald-300",
        available: true,
        noteAr: "التاريخ متاح بالكامل وجاهز لاستقبال تجهيزات حفلكم الأسطوري.",
        noteEn: "Date is completely available and open for your celebration."
      };
    } else {
      return {
        type: "earlybird",
        statusAr: "متاح مع استحقاق خصم الحجز المبكر (10%) 🎁",
        statusEn: "Available with 10% Early Bird Discount Eligibility 🎁",
        badgeClass: "bg-blue-100 text-blue-800 border-blue-300",
        available: true,
        noteAr: "تاريخ ممتاز في المستقبل! أنت مؤهل للحصول على خصم الحجز المبكر بنسبة 10%.",
        noteEn: "Great future date! You qualify for our 10% Early Bird savings."
      };
    }
  };

  const availabilityInfo = getAvailabilityInfo(selectedDate);

  // Handle Event Date Selection & Auto-detect Weekend/Midweek
  const handleDateChange = (newDateStr: string) => {
    setSelectedDate(newDateStr);
    if (!newDateStr) return;

    const d = new Date(newDateStr + "T00:00:00");
    const dayOfWeek = d.getDay(); // 0: Sun, 1: Mon, 2: Tue, 3: Wed, 4: Thu, 5: Fri, 6: Sat
    // Saudi Arabia / Gulf Weekend: Thu (4), Fri (5), Sat (6)
    const isWeekendDay = dayOfWeek === 4 || dayOfWeek === 5 || dayOfWeek === 6;
    const autoDayType = isWeekendDay ? "weekend" : "midweek";

    setDayType(autoDayType);

    const formatted = formatDateForDisplay(newDateStr, isArabic);
    toast.success(
      `Set Event Date: ${formatted} (${autoDayType === "midweek" ? "Mid-week" : "Weekend"})`,
      `تم تحديد موعد المناسبة: ${formatted} (${autoDayType === "midweek" ? "وسط الأسبوع - خصم مبكر" : "عطلة نهاية الأسبوع"})`,
      "Date & Availability Checked",
      "تم فحص توفر الموعد"
    );
  };

  // Quick shortcut helper for dates (e.g., next Thursday, next Friday)
  const setQuickShortcutDate = (targetDayOfWeek: number) => {
    const today = new Date();
    let result = new Date();
    result.setDate(today.getDate() + ((targetDayOfWeek + 7 - today.getDay()) % 7 || 7));
    const str = result.toISOString().split("T")[0];
    handleDateChange(str);
  };

 const selectedOffer = offers.find((o) => o.id === selectedOfferId) || offers[0];
 const basePrice = dayType === "midweek" ? selectedOffer.priceMidWeek : selectedOffer.priceWeekend;

 const baseGuestCover = 60;
 const extraGuestCost = selectedOffer.id <= 1 ? 20 : selectedOffer.id === 2 ? 30 : 65;
 const extraGuests = Math.max(0, guests - baseGuestCover);
 const extraGuestsPrice = extraGuests * extraGuestCost;

 // Add-ons total
 const addOnsPrice = addOns.filter((a) => a.enabled).reduce((sum, item) => sum + item.price, 0);

 // Special Offer / Early Bird criteria calculation
 const isMidweekEarlyBird = dayType === "midweek";
 const isBundleOffer = addOns.filter((a) => a.enabled).length >= 2;
 const isGrandOffer = guests >= 80 || (basePrice + extraGuestsPrice) >= 3500;

 const hasSpecialOffer = isMidweekEarlyBird || isBundleOffer || isGrandOffer;

 let discountAmount = 0;
 let offerBadgeTitleAr = "";
 let offerBadgeTitleEn = "";
 let offerDescAr = "";
 let offerDescEn = "";
 let badgeThemeClass = "";

 if (isMidweekEarlyBird) {
 discountAmount = Math.round(basePrice * 0.10); // 10% midweek early bird discount
 offerBadgeTitleAr = "خصم الحجز المبكر (وسط الأسبوع)";
 offerBadgeTitleEn = "Early Bird Mid-Week Special";
 offerDescAr = "خصم 10% تلقائي على سعر القاعة الأساسي عند حجز أيّام وسط الأسبوع!";
 offerDescEn = "Instant 10% discount applied on base package for midweek bookings!";
 badgeThemeClass = "bg-blue-600 text-white border-blue-400";
 } else if (isBundleOffer) {
 discountAmount = 200; // 200 SAR bundle savings
 offerBadgeTitleAr = "عرض الباقة المتكاملة";
 offerBadgeTitleEn = "Multi-Service Bundle Offer";
 offerDescAr = "خصم 200 ريال تشجيعي عند إضافة خدمتين إضافيتين أو أكثر!";
 offerDescEn = "200 SAR bundle discount applied for selecting 2+ extra services!";
 badgeThemeClass = "bg-emerald-500 text-white border-emerald-300";
 } else if (isGrandOffer) {
 discountAmount = 300; // 300 SAR grand celebration savings
 offerBadgeTitleAr = "عرض المناسبات الكبرى VIP";
 offerBadgeTitleEn = "Grand Celebration VIP Offer";
 offerDescAr = "خصم 300 ريال للمناسبات والحفلات الكبيرة (80 ضيف فما فوق)!";
 offerDescEn = "300 SAR VIP discount applied for large celebrations (80+ guests)!";
 badgeThemeClass = "bg-purple-600 text-white border-purple-300";
 }

 const subtotalPrice = basePrice + extraGuestsPrice + addOnsPrice;
 const totalPrice = Math.max(0, subtotalPrice - discountAmount);

 // Create chart data for comparing all 5 packages under current configuration
 const chartData = offers.map((o) => {
 const oBasePrice = dayType === "midweek" ? o.priceMidWeek : o.priceWeekend;
 
 // Extra guest calculation based on current guests slider
 const oExtraGuestCost = o.id <= 1 ? 20 : o.id === 2 ? 30 : 65;
 const oExtraGuests = Math.max(0, guests - baseGuestCover);
 const oExtraGuestsPrice = oExtraGuests * oExtraGuestCost;
 
 // Add-ons total
 const oAddOnsPrice = addOns.filter((a) => a.enabled).reduce((sum, item) => sum + item.price, 0);

 const oSubtotal = oBasePrice + oExtraGuestsPrice + oAddOnsPrice;
 let oDiscount = 0;
 if (dayType === "midweek") {
 oDiscount = Math.round(oBasePrice * 0.10);
 } else if (addOns.filter((a) => a.enabled).length >= 2) {
 oDiscount = 200;
 } else if (guests >= 80 || (oBasePrice + oExtraGuestsPrice) >= 3500) {
 oDiscount = 300;
 }
 const oTotalPrice = Math.max(0, oSubtotal - oDiscount);

 // Split name for visual simplicity in chart labels
 const labelAr = o.nameAr.split(":")[0].trim();
 const labelEn = o.name.split(":")[0].trim();

 return {
 id: o.id,
 name: labelEn,
 nameAr: labelAr,
 fullNameAr: o.nameAr,
 fullNameEn: o.name,
 basePrice: oBasePrice,
 extraGuestsPrice: oExtraGuestsPrice,
 addOnsPrice: oAddOnsPrice,
 discountAmount: oDiscount,
 totalPrice: oTotalPrice,
 isCurrent: o.id === selectedOfferId
 };
 });

 const handleChartClick = (state: any) => {
 if (state && state.activePayload && state.activePayload.length > 0) {
 const clickedId = state.activePayload[0].payload.id;
 const clickedOffer = offers.find(o => o.id === clickedId);
 if (clickedOffer) {
 handleSelectPackage(clickedOffer.id, clickedOffer.nameAr, clickedOffer.name);
 }
 }
 };

 const CustomTooltip = ({ active, payload }: any) => {
 if (active && payload && payload.length) {
 const data = payload[0].payload;
 return (
 <div className="bg-slate-900 text-white p-4 rounded-2xl shadow-xl border border-slate-800 text-right space-y-2 text-xs" style={{ direction: isArabic ? "rtl" : "ltr" }}>
 <p className="font-extrabold text-sm border-b border-slate-700 pb-1.5 text-blue-400">
 {isArabic ? data.fullNameAr : data.fullNameEn}
 </p>
 <div className="space-y-1.5 font-sans">
 <div className="flex justify-between gap-6">
 <span className="text-slate-400">{isArabic ? "سعر الباقة الأساسي:" : "Base Package:"}</span>
 <span className="font-mono font-bold text-slate-100">{data.basePrice} {isArabic ? "ريال" : "SAR"}</span>
 </div>
 {data.extraGuestsPrice > 0 && (
 <div className="flex justify-between gap-6 text-rose-400">
 <span>{isArabic ? "رسوم المدعوين الإضافيين:" : "Extra Guests Fee:"}</span>
 <span className="font-mono font-bold">+{data.extraGuestsPrice} {isArabic ? "ريال" : "SAR"}</span>
 </div>
 )}
 {data.addOnsPrice > 0 && (
 <div className="flex justify-between gap-6 text-amber-400">
 <span>{isArabic ? "الترقيات والإضافات:" : "Upgrades & Add-ons:"}</span>
 <span className="font-mono font-bold">+{data.addOnsPrice} {isArabic ? "ريال" : "SAR"}</span>
 </div>
 )}
 {data.discountAmount > 0 && (
 <div className="flex justify-between gap-6 text-emerald-400 font-bold">
 <span>{isArabic ? "خصم العرض المطبق:" : "Special Offer Discount:"}</span>
 <span className="font-mono font-bold">-{data.discountAmount} {isArabic ? "ريال" : "SAR"}</span>
 </div>
 )}
 <div className="flex justify-between gap-6 pt-1.5 border-t border-slate-700 font-bold text-sm">
 <span className="text-slate-200">{isArabic ? "إجمالي التكلفة المقدرة:" : "Total Estimated:"}</span>
 <span className="font-mono text-blue-300">{data.totalPrice} {isArabic ? "ريال" : "SAR"}</span>
 </div>
 </div>
 <p className="text-[10px] text-slate-400 text-center italic pt-1 border-t border-slate-800">
 {isArabic ? " اضغط على العمود لتحديد هذه الباقة" : " Click column to select this package"}
 </p>
 </div>
 );
 }
 return null;
 };

 const toggleAddOn = (id: string) => {
 setAddOns((prev) =>
 prev.map((a) => {
 if (a.id === id) {
 const nextVal = !a.enabled;
 toast.success(
 nextVal ? `Added upgrade: ${a.name}` : `Removed upgrade: ${a.name}`,
 nextVal ? `تمت إضافة خدمة: ${a.nameAr}` : `تمت إزالة خدمة: ${a.nameAr}`,
 nextVal ? "Upgrade Added" : "Upgrade Removed",
 nextVal ? "تمت إضافة خدمة إضافية" : "تمت إزالة خدمة إضافية"
 );
 return { ...a, enabled: nextVal };
 }
 return a;
 })
 );
 };

 const handleSelectPackage = (id: number, nameAr: string, nameEn: string) => {
 onSelectOffer(id);
 toast.info(
 `Switched package to: ${nameEn}`,
 `تم تغيير الباقة إلى: ${nameAr}`,
 "Package Changed",
 "تم اختيار باقة"
 );
 };

 const handleDayTypeChange = (type: "midweek" | "weekend") => {
 setDayType(type);
 toast.info(
 `Selected timing: ${type === "midweek" ? "Mid-week" : "Weekend"}`,
 `تم اختيار التوقيت: ${type === "midweek" ? "وسط الأسبوع" : "الخميس أو الجمعة"}`,
 "Timing Changed",
 "تم تغيير التوقيت"
 );
 };

 const getWhatsAppLink = () => {
 const selectedAddOnsList = addOns.filter((a) => a.enabled);
 const dateFormatted = formatDateForDisplay(selectedDate, isArabic);
 const text = isArabic
 ? `السلام عليكم، أرغب في حجز قاعة الياقوت للمناسبات.\n\n` +
 `تفاصيل حجز الموعد وعرض السعر:\n` +
 `- تاريخ المناسبة المطلوبة: ${dateFormatted} (${selectedDate})\n` +
 `- الباقة المختارة: ${selectedOffer.nameAr}\n` +
 `- توقيت الحجز: ${dayType === "midweek" ? "وسط الأسبوع (خصم مبكر)" : "عطلة نهاية الأسبوع (الخميس/الجمعة/السبت)"}\n` +
 `- عدد الضيوف المقدر: ${guests} شخص\n` +
 `- الإضافات المطلوبة:\n` +
 (selectedAddOnsList.length > 0 
 ? selectedAddOnsList.map((a) => ` * ${a.nameAr} (+${a.price} ريال)`).join("\n") + "\n"
 : " * لا توجد إضافات\n") +
 (discountAmount > 0 ? `- العرض الخاص المطبق: ${offerBadgeTitleAr} (-${discountAmount} ريال)\n` : "") +
 `\n- إجمالي التكلفة التقديرية النهائية: ${totalPrice} ريال شامل كل شيء.\n\n` +
 `الرجاء تأكيد توفر التاريخ المذكور وإكمال إجراءات الحجز والعربون. شكراً لكم.`
 : `Hello, I'd like to book Al-Yaqout Celebrations Hall.\n\n` +
 `Booking Date & Quotation Details:\n` +
 `- Requested Event Date: ${dateFormatted} (${selectedDate})\n` +
 `- Selected Package: ${selectedOffer.name}\n` +
 `- Timing: ${dayType === "midweek" ? "Mid-week (Early Bird Deal)" : "Weekend (Thursday/Friday/Saturday)"}\n` +
 `- Estimated Guests: ${guests} persons\n` +
 `- Selected Add-ons:\n` +
 (selectedAddOnsList.length > 0
 ? selectedAddOnsList.map((a) => ` * ${a.name} (+${a.price} SAR)`).join("\n") + "\n"
 : " * None\n") +
 (discountAmount > 0 ? `- Applied Special Offer: ${offerBadgeTitleEn} (-${discountAmount} SAR)\n` : "") +
 `\n- Total Estimated Price: ${totalPrice} SAR.\n\n` +
 `Please confirm date availability and assist me with the reservation process. Thank you.`;

 const waBase = contact && contact.whatsapp ? contact.whatsapp : "https://wa.me/966546565410";
 const cleanWaBase = waBase.split("?")[0];
 return `${cleanWaBase}?text=${encodeURIComponent(text)}`;
 };

 const handlePrint = () => {
 toast.info(
 "Preparing print layout...",
 "جاري تجهيز نسخة الطباعة...",
 "Print Quotation",
 "نسخة الطباعة"
 );
 window.print();
 };

 const handleDownloadPDF = async () => {
 const receiptElement = document.getElementById("quotation-receipt");
 if (!receiptElement) {
 toast.error(
 "Could not find receipt element",
 "تعذر العثور على وثيقة ملخص الحجز",
 "PDF Export Error",
 "خطأ في تصدير PDF"
 );
 return;
 }

 setIsGeneratingPDF(true);
 toast.info(
 "Generating professional PDF...",
 "جاري إنشاء ملف PDF احترافي للعرض...",
 "PDF Export",
 "تصدير عرض السعر"
 );

 try {
 const options = {
 scale: 2.5, // Ultra-sharp text resolution
 useCORS: true,
 allowTaint: true,
 backgroundColor: "#ffffff",
 logging: false,
 };

 const canvas = await html2canvas(receiptElement, options);
 const imgData = canvas.toDataURL("image/jpeg", 0.95);

 const pdf = new jsPDF({
 orientation: "portrait",
 unit: "mm",
 format: "a4"
 });

 const pdfWidth = pdf.internal.pageSize.getWidth();
 const pdfHeight = pdf.internal.pageSize.getHeight();
 
 const margin = 12; // 12mm margins
 const maxContentWidth = pdfWidth - (margin * 2);
 const maxContentHeight = pdfHeight - (margin * 2) - 12; // extra room for bottom footer

 let finalWidth = maxContentWidth;
 let finalHeight = (canvas.height * finalWidth) / canvas.width;

 if (finalHeight > maxContentHeight) {
 finalHeight = maxContentHeight;
 finalWidth = (canvas.width * finalHeight) / canvas.height;
 }

 // Center horizontally and vertically within content area
 const xOffset = (pdfWidth - finalWidth) / 2;
 const yOffset = margin + (maxContentHeight - finalHeight) / 2;

 // Draw premium brand frame around the PDF page
 pdf.setDrawColor(59, 130, 246); // Brand blue (#3b82f6)
 pdf.setLineWidth(0.6);
 pdf.rect(6, 6, pdfWidth - 12, pdfHeight - 12);

 pdf.setDrawColor(241, 245, 249); // Slate-100 accent line
 pdf.setLineWidth(0.3);
 pdf.rect(7.5, 7.5, pdfWidth - 15, pdfHeight - 15);

 // Add high-resolution snapshot of the styled invoice
 pdf.addImage(imgData, "JPEG", xOffset, yOffset, finalWidth, finalHeight, undefined, 'FAST');

 // Add elegant watermark-like professional footer
 pdf.setFont("Helvetica", "italic");
 pdf.setFontSize(7.5);
 pdf.setTextColor(148, 163, 184); // Slate-400
 
 const footerText = isArabic 
 ? "تنبيه: هذا عرض سعر مبدئي وتلقائي صالح لمدة 30 يوماً من تاريخ التصدير. للحجز النهائي تواصل معنا عبر الواتساب: 966546565410+"
 : "Disclaimer: This is an automated quotation valid for 30 days from download. To confirm date & booking, contact us via WhatsApp: +966546565410";
 
 pdf.text(footerText, pdfWidth / 2, pdfHeight - 8, { align: "center" });

 // Save document with clean filename
 const cleanOfferName = isArabic 
 ? selectedOffer.nameAr.split(":")[0].trim() 
 : selectedOffer.name.split(":")[0].trim();
 const fileName = isArabic 
 ? `عرض_سعر_الياقوت_${cleanOfferName}.pdf` 
 : `AlYaqout_Quote_${cleanOfferName}.pdf`;

 pdf.save(fileName);

 toast.success(
 "PDF downloaded successfully!",
 "تم تحميل ملف عرض السعر PDF بنجاح ووضعه بملفاتك!",
 "PDF Saved",
 "تم حفظ الملف بنجاح"
 );
 } catch (error) {
 console.error("PDF generation failed:", error);
 toast.error(
 "Failed to generate PDF document.",
 "عذراً، فشل تصدير ملف PDF الخاص بالعرض.",
 "Export Failed",
 "فشل تصدير الملف"
 );
 } finally {
 setIsGeneratingPDF(false);
 }
 };

 return (
 <div id="calculator-section" className="grid grid-cols-1 lg:grid-cols-12 gap-8">
 {/* Parameters Panel */}
 <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-6">
 <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
 <div className="p-3 bg-blue-50 text-blue-600 border border-blue-100 rounded-xl">
 <CalcIcon className="w-6 h-6" />
 </div>
 <div>
 <h3 className="font-bold text-lg text-slate-900 font-sans">
 {isArabic ? "حاسبة تكاليف حفل الياقوت التفاعلية" : "Interactive Event Cost Calculator"}
 </h3>
 <p className="text-xs text-slate-500">
 {isArabic ? "اختر باقتك، عدد الضيوف، والإضافات لمعرفة السعر النهائي فوراً" : "Customize package, guests, and add-ons to see instant pricing"}
 </p>
 </div>
 </div>

 {/* 1. Date Picker & Live Availability Check */}
 <div className="space-y-3 bg-gradient-to-br from-slate-50 via-blue-50/40 to-slate-50 p-4 rounded-2xl border border-blue-200/80 shadow-2xs">
 <div className="flex flex-wrap items-center justify-between gap-2">
 <label htmlFor="calc-event-date-input" className="text-sm font-bold text-slate-900 flex items-center gap-2">
 <Calendar className="w-4.5 h-4.5 text-blue-600" />
 <span>{isArabic ? "1. حدد تاريخ المناسبة وافحص التوفر:" : "1. Select Event Date & Check Availability:"}</span>
 </label>
 {availabilityInfo && (
 <span className={`text-[11px] font-extrabold px-3 py-1 rounded-full border shadow-2xs font-mono flex items-center gap-1.5 ${availabilityInfo.badgeClass}`}>
 <Clock className="w-3.5 h-3.5 animate-pulse shrink-0" />
 <span>{isArabic ? availabilityInfo.statusAr : availabilityInfo.statusEn}</span>
 </span>
 )}
 </div>

 <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center pt-1">
 {/* Input Box */}
 <div className="md:col-span-7 relative">
 <input
 id="calc-event-date-input"
 type="date"
 value={selectedDate}
 min={new Date().toISOString().split("T")[0]}
 onChange={(e) => handleDateChange(e.target.value)}
 className="w-full bg-white border border-slate-300 text-slate-800 text-sm font-semibold rounded-xl p-3 pr-10 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition shadow-xs cursor-pointer"
 />
 <Calendar className="w-5 h-5 text-blue-600 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
 </div>

 {/* Formatted Date Preview Card */}
 <div className="md:col-span-5 bg-white p-3 rounded-xl border border-blue-200 text-right shadow-2xs">
 <span className="text-[10px] text-slate-400 block font-mono uppercase tracking-wider">
 {isArabic ? "الموعد المحدد:" : "Target Date:"}
 </span>
 <span className="text-xs font-black text-blue-700 block mt-0.5 font-sans leading-tight">
 {formatDateForDisplay(selectedDate, isArabic)}
 </span>
 <span className="text-[10px] text-slate-500 font-mono block mt-0.5">
 {dayType === "midweek" 
 ? (isArabic ? "🗓️ وسط الأسبوع (خصم 10%)" : "🗓️ Mid-Week (10% Off)")
 : (isArabic ? "🎉 عطلة نهاية الأسبوع (الذروة)" : "🎉 Weekend Peak")}
 </span>
 </div>
 </div>

 {/* Quick Date Shortcuts */}
 <div className="pt-2 border-t border-slate-200/60 flex flex-wrap items-center gap-1.5">
 <span className="text-[11px] font-bold text-slate-500 ml-1">
 {isArabic ? "اختصارات حجز سريعة:" : "Quick Date Shortcuts:"}
 </span>
 <button
 onClick={() => setQuickShortcutDate(4)}
 className="px-2.5 py-1 text-[11px] font-bold bg-white hover:bg-blue-50 text-slate-700 hover:text-blue-600 border border-slate-200 hover:border-blue-300 rounded-lg transition shadow-2xs cursor-pointer"
 >
 {isArabic ? "الخميس القادم 🌙" : "Next Thursday 🌙"}
 </button>
 <button
 onClick={() => setQuickShortcutDate(5)}
 className="px-2.5 py-1 text-[11px] font-bold bg-white hover:bg-blue-50 text-slate-700 hover:text-blue-600 border border-slate-200 hover:border-blue-300 rounded-lg transition shadow-2xs cursor-pointer"
 >
 {isArabic ? "الجمعة القادمة ✨" : "Next Friday ✨"}
 </button>
 <button
 onClick={() => setQuickShortcutDate(1)}
 className="px-2.5 py-1 text-[11px] font-bold bg-white hover:bg-blue-50 text-slate-700 hover:text-blue-600 border border-slate-200 hover:border-blue-300 rounded-lg transition shadow-2xs cursor-pointer"
 >
 {isArabic ? "الإثنين (خصم 10%) 💎" : "Next Monday (10% Off) 💎"}
 </button>
 </div>

 {/* Live Availability Status Card */}
 {availabilityInfo && (
 <div className="p-3 rounded-xl bg-white/90 border border-slate-200 flex items-start justify-between gap-3 text-xs mt-1">
 <div className="flex items-start gap-2">
 <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
 <div>
 <span className="font-bold text-slate-800 block">
 {isArabic ? "حالة توفر القاعة والمرفق:" : "Venue Availability Status:"}
 </span>
 <span className="text-slate-600 text-[11px] block mt-0.5">
 {isArabic ? availabilityInfo.noteAr : availabilityInfo.noteEn}
 </span>
 <span className="text-[10px] text-blue-600 font-bold block mt-1">
 {isArabic ? "⏰ فترة الحجز المتاحة: المساء والزفات (8:00 مساءً - 3:00 صباحاً)" : "⏰ Standard Booking Slot: Evening (8:00 PM - 3:00 AM)"}
 </span>
 </div>
 </div>
 <a
 href={getWhatsAppLink()}
 target="_blank"
 rel="noreferrer"
 className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[11px] rounded-lg transition shrink-0 flex items-center gap-1 shadow-2xs"
 >
 <span>{isArabic ? "حجز التاريخ" : "Lock Date"}</span>
 <ChevronRight className="w-3 h-3 rtl:rotate-180" />
 </a>
 </div>
 )}
 </div>

 {/* 2. Package Select */}
 <div className="space-y-3">
 <label className="text-sm font-semibold text-slate-700 block">
 {isArabic ? "2. اختر الباقة أو العرض:" : "2. Select Offer Package:"}
 </label>
 <div className="grid grid-cols-1 gap-2.5">
 {OFFERS.map((o) => (
 <button
 key={o.id}
 id={`calc-package-btn-${o.id}`}
 onClick={() => handleSelectPackage(o.id, o.nameAr, o.name)}
 className={`w-full text-right p-3.5 rounded-xl border flex items-center justify-between transition cursor-pointer ${
 selectedOfferId === o.id
 ? "bg-blue-50 border-blue-500 text-slate-900 shadow-sm"
 : "bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-slate-700"
 }`}
 >
 <div className="flex items-center gap-3">
 <div className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 ${
 selectedOfferId === o.id ? "border-blue-600 bg-blue-600 text-white font-black" : "border-slate-200"
 }`}>
 {selectedOfferId === o.id && <Check className="w-3.5 h-3.5 stroke-[3]" />}
 </div>
 <div>
 <span className="font-semibold text-sm block text-slate-800">
 {isArabic ? o.nameAr : o.name}
 </span>
 <span className="text-[11px] text-slate-400 line-clamp-1">
 {isArabic ? o.tagline : o.tagline}
 </span>
 </div>
 </div>
 <div className="text-left shrink-0 ml-4">
 <span className="text-xs text-slate-400 block font-mono">
 {isArabic ? "يبدأ من" : "Starts from"}
 </span>
 <span className="font-bold text-sm font-mono text-blue-600">
 {isArabic ? `${o.priceMidWeek} ريال` : `${o.priceMidWeek} SAR`}
 </span>
 </div>
 </button>
 ))}
 </div>
 </div>

 {/* 3. Timing / Day of Week */}
 <div className="space-y-3">
 <label className="text-sm font-semibold text-slate-700 block">
 {isArabic ? "3. توقيت الحفلة ونوع اليوم:" : "3. Event Timing & Day Category:"}
 </label>
 <div className="grid grid-cols-2 gap-3">
 <button
 id="calc-timing-midweek"
 onClick={() => handleDayTypeChange("midweek")}
 className={`p-3.5 rounded-xl border text-center transition font-semibold text-sm cursor-pointer relative overflow-hidden ${
 dayType === "midweek"
 ? "bg-blue-600 text-white font-bold border-blue-500 shadow-md"
 : "bg-white border-slate-200 hover:border-slate-300 text-slate-500 hover:text-slate-800 hover:bg-slate-50"
 }`}
 >
 <span className={`absolute top-1 left-1 font-black text-[9px] px-1.5 py-0.5 rounded uppercase tracking-wider shadow-xs flex items-center gap-0.5 ${
 dayType === "midweek" ? "bg-white text-blue-700" : "bg-blue-100 text-blue-700"
 }`}>
 <Sparkles className="w-2.5 h-2.5 text-blue-600" />
 {isArabic ? "خصم 10% مبكر" : "10% Early Bird"}
 </span>
 <div className="pt-2">
 <Calendar className="w-4 h-4 inline-block mr-2 mb-0.5" />
 {isArabic ? "وسط الأسبوع (الأحد - الأربعاء)" : "Mid-week (Sun - Wed)"}
 </div>
 </button>
 <button
 id="calc-timing-weekend"
 onClick={() => handleDayTypeChange("weekend")}
 className={`p-3.5 rounded-xl border text-center transition font-semibold text-sm cursor-pointer ${
 dayType === "weekend"
 ? "bg-slate-900 text-blue-300 border-slate-900 shadow-md"
 : "bg-white border-slate-200 hover:border-slate-300 text-slate-500 hover:text-slate-800 hover:bg-slate-50"
 }`}
 >
 <Calendar className="w-4 h-4 inline-block mr-2 mb-0.5" />
 {isArabic ? "الخميس والجمعة والسبت" : "Weekend (Thu - Sat)"}
 </button>
 </div>
 </div>

 {/* 4. Guest Count Slider */}
 <div className="space-y-3 bg-slate-50 border border-slate-200 p-4 rounded-xl">
 <div className="flex items-center justify-between">
 <label className="text-sm font-semibold text-slate-700 flex items-center gap-2">
 <Users className="w-4 h-4 text-blue-600" />
 {isArabic ? "4. عدد المدعوين المتوقع:" : "4. Expected Guest Count:"}
 </label>
 <span className="bg-blue-50 text-blue-700 border border-blue-200 px-3 py-1 rounded-full text-sm font-bold font-mono">
 {guests} {isArabic ? "شخص" : "guests"}
 </span>
 </div>
 
 <input
 id="calc-guests-slider"
 type="range"
 min="30"
 max="150"
 value={guests}
 onChange={(e) => setGuests(parseInt(e.target.value))}
 className="w-full accent-blue-600 bg-slate-200 h-2 rounded-lg appearance-none cursor-pointer"
 />
 
 <div className="flex justify-between text-[11px] text-slate-400 font-mono">
 <span>30 {isArabic ? "شخص" : "guests"}</span>
 <span>60 {isArabic ? "مشمول في العرض" : "covered base"}</span>
 <span>150 {isArabic ? "شخص" : "guests"}</span>
 </div>

 {extraGuests > 0 && (
 <div className="mt-2 text-xs text-blue-900 flex items-start gap-1.5 bg-blue-50/80 p-2.5 rounded-lg border border-blue-200">
 <AlertCircle className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
 <div>
 <span>
 {isArabic
 ? `يتجاوز عدد الضيوف حد الباقة المشمول (60 شخصاً). سيتم احتساب ${extraGuests} كراسي/أطباق إضافية بقيمة ${extraGuestCost} ريال لكل ضيف إضافي.`
 : `Guests exceed package cover (60 base). Extra ${extraGuests} seats/meals will be computed at ${extraGuestCost} SAR per additional guest.`}
 </span>
 <span className="block font-bold mt-1 text-sm font-mono text-blue-600">
 +{extraGuestsPrice} {isArabic ? "ريال" : "SAR"}
 </span>
 </div>
 </div>
 )}
 </div>

 {/* 5. Enhanced Add-on Services Select */}
 <div className="space-y-4 bg-slate-50/70 border border-slate-200/90 p-4 sm:p-5 rounded-2xl shadow-2xs">
 <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
 <div>
 <label className="text-sm font-bold text-slate-900 flex items-center gap-2">
 <Sparkles className="w-4 h-4 text-amber-500 fill-amber-500/20" />
 <span>{isArabic ? "5. خدمات وترقيات إضافية حصرية (اختياري):" : "5. Exclusive Add-on Services & Upgrades:"}</span>
 </label>
 <p className="text-[11px] text-slate-500 mt-0.5">
 {isArabic 
 ? "اختر الخدمات التكميلية لتجهيز القاعة بالكامل مع تحديث فوري لإجمالي التكلفة وعرض السعر." 
 : "Toggle optional extra services to customize your package with real-time price updates."}
 </p>
 </div>

 <div className="flex items-center gap-2">
 {addOns.filter((a) => a.enabled).length > 0 && (
 <span className="text-xs font-bold font-mono px-3 py-1 rounded-full bg-blue-100 text-blue-800 border border-blue-200 flex items-center gap-1">
 <CheckCircle2 className="w-3.5 h-3.5 text-blue-600" />
 <span>
 {isArabic 
 ? `${addOns.filter((a) => a.enabled).length} خدمات (+${addOnsPrice} ريال)` 
 : `${addOns.filter((a) => a.enabled).length} Selected (+${addOnsPrice} SAR)`}
 </span>
 </span>
 )}

 {addOns.filter((a) => a.enabled).length > 0 && (
 <button
 type="button"
 onClick={() => {
 setAddOns((prev) => prev.map((a) => ({ ...a, enabled: false })));
 toast.info("Cleared all add-on services", "تمت إزالة كافة الخدمات الإضافية");
 }}
 className="text-[11px] font-bold text-slate-500 hover:text-rose-600 px-2.5 py-1 rounded-lg hover:bg-rose-50 border border-slate-200 hover:border-rose-200 transition cursor-pointer flex items-center gap-1"
 >
 <X className="w-3 h-3" />
 <span>{isArabic ? "إلغاء الكل" : "Clear All"}</span>
 </button>
 )}
 </div>
 </div>

 {/* Category Filter Pills */}
 <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
 {[
 { id: "all", nameAr: "الكل", nameEn: "All Services", icon: Layers },
 { id: "decor", nameAr: "ورد وديكور", nameEn: "Floral & Decor", icon: Flower },
 { id: "media", nameAr: "تصوير وتوثيق", nameEn: "Photography & Video", icon: Camera },
 { id: "lighting", nameAr: "إضاءة ومؤثرات", nameEn: "Lighting & FX", icon: Zap },
 { id: "catering", nameAr: "ضيافة وحلويات", nameEn: "Hospitality & Catering", icon: Utensils },
 ].map((cat) => {
 const IconComp = cat.icon;
 const isSelected = selectedAddOnCategory === cat.id;
 const countInCat = addOns.filter((a) => cat.id === "all" || a.category === cat.id).length;

 return (
 <button
 key={cat.id}
 type="button"
 onClick={() => setSelectedAddOnCategory(cat.id)}
 className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 shrink-0 cursor-pointer ${
 isSelected
 ? "bg-slate-900 text-white shadow-xs"
 : "bg-white hover:bg-slate-100 text-slate-700 border border-slate-200"
 }`}
 >
 <IconComp className={`w-3.5 h-3.5 ${isSelected ? "text-amber-400" : "text-slate-500"}`} />
 <span>{isArabic ? cat.nameAr : cat.nameEn}</span>
 <span className={`text-[10px] font-mono px-1.5 py-0.2 rounded-md ${
 isSelected ? "bg-slate-800 text-amber-300" : "bg-slate-100 text-slate-500"
 }`}>
 {countInCat}
 </span>
 </button>
 );
 })}
 </div>

 {/* Add-ons Cards Grid */}
 <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
 {addOns
 .filter((a) => selectedAddOnCategory === "all" || a.category === selectedAddOnCategory)
 .map((a) => {
 const getCategoryLabel = (cat: string) => {
 switch (cat) {
 case "decor": return { ar: "ورد وديكور", en: "Floral & Decor", icon: Flower, color: "bg-pink-50 text-pink-700 border-pink-200" };
 case "media": return { ar: "تصوير وتوثيق", en: "Media Coverage", icon: Camera, color: "bg-purple-50 text-purple-700 border-purple-200" };
 case "lighting": return { ar: "إضاءة ومؤثرات", en: "Lighting & FX", icon: Zap, color: "bg-amber-50 text-amber-800 border-amber-200" };
 case "catering": return { ar: "ضيافة وحلويات", en: "Catering", icon: Utensils, color: "bg-emerald-50 text-emerald-800 border-emerald-200" };
 default: return { ar: "خدمة إضافية", en: "Service", icon: Layers, color: "bg-slate-100 text-slate-700 border-slate-200" };
 }
 };

 const catBadge = getCategoryLabel(a.category);
 const CatIcon = catBadge.icon;

 return (
 <button
 key={a.id}
 id={`calc-addon-btn-${a.id}`}
 type="button"
 onClick={() => toggleAddOn(a.id)}
 className={`p-4 rounded-2xl border text-right flex flex-col justify-between transition-all duration-200 cursor-pointer text-start relative overflow-hidden group ${
 a.enabled
 ? "bg-blue-50/90 border-blue-500 ring-2 ring-blue-400/20 shadow-md"
 : "bg-white border-slate-200/90 hover:border-blue-300 hover:bg-slate-50/80 shadow-2xs"
 }`}
 >
 <div>
 <div className="flex items-start justify-between gap-2 mb-2">
 <div className="flex items-center gap-2">
 <div className={`w-5 h-5 rounded-lg border flex items-center justify-center shrink-0 transition-colors ${
 a.enabled ? "bg-blue-600 border-blue-600 text-white shadow-xs" : "border-slate-300 bg-white"
 }`}>
 {a.enabled && <Check className="w-3.5 h-3.5 stroke-[3]" />}
 </div>
 <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border flex items-center gap-1 ${catBadge.color}`}>
 <CatIcon className="w-3 h-3" />
 <span>{isArabic ? catBadge.ar : catBadge.en}</span>
 </span>
 </div>

 <span className="font-mono text-xs font-black text-blue-600 bg-blue-50 px-2.5 py-1 rounded-lg border border-blue-100 shrink-0">
 +{a.price} {isArabic ? "ريال" : "SAR"}
 </span>
 </div>

 <h4 className="text-xs font-extrabold text-slate-900 leading-snug group-hover:text-blue-700 transition-colors">
 {isArabic ? a.nameAr : a.name}
 </h4>

 <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">
 {isArabic ? a.descAr : a.descEn}
 </p>
 </div>

 <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between text-[10px] text-slate-400 font-mono">
 <span>{a.enabled ? (isArabic ? "مدرج في الفاتورة ✅" : "Included in quote ✅") : (isArabic ? "انقر للإضافة ➕" : "Click to add ➕")}</span>
 <span className="text-blue-600 font-bold group-hover:underline">
 {a.enabled ? (isArabic ? "إزالة" : "Remove") : (isArabic ? "تضمين" : "Add")}
 </span>
 </div>
 </button>
 );
 })}
 </div>
 </div>
 </div>

 {/* Invoice Receipt Panel */}
 <div className="lg:col-span-5 flex flex-col justify-between">
 <div id="quotation-receipt" className="bg-white border border-dashed border-blue-300 rounded-2xl p-6 shadow-sm relative overflow-hidden flex-1 flex flex-col justify-between">
 {/* Subtle blue watermarks */}
 <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full blur-2xl -mr-16 -mt-16 print:hidden"></div>
 <div className="absolute bottom-0 left-0 w-32 h-32 bg-blue-500/5 rounded-full blur-2xl -ml-16 -mb-16 print:hidden"></div>

 <div>
 {/* Print-Only Official Letterhead Header */}
 <div className="hidden print:block border-b-2 border-slate-800 pb-4 mb-4">
 <div className="flex justify-between items-start">
 <div>
 <h2 className="text-xl font-black text-slate-900 font-sans">
 {isArabic ? "قاعة الياقوت الفاخرة للمناسبات" : "Al-Yaqout Luxury Hall & Villa"}
 </h2>
 <p className="text-xs text-slate-600 font-medium">
 {isArabic ? "جدة - حي أبحر الشمالية - طريق الملك سعود" : "Jeddah - North Obhur - King Saud Road"}
 </p>
 <p className="text-[11px] text-slate-500 font-mono">
 {isArabic ? "هاتف / واتساب: 0546565410 (+966)" : "Phone / WhatsApp: +966 54 656 5410"}
 </p>
 </div>
 <div className="text-right">
 <span className="inline-block px-3 py-1 bg-slate-900 text-white font-bold text-xs rounded-lg uppercase tracking-wider font-mono">
 {isArabic ? "عرض سعر رسمي" : "OFFICIAL QUOTE"}
 </span>
 <p className="text-[11px] text-slate-600 font-mono mt-1">
 {isArabic ? "رقم المرجع:" : "Ref #:"} YQT-{selectedOfferId}-{guests}-{dayType === "midweek" ? "MW" : "WE"}
 </p>
 <p className="text-[11px] text-slate-600 font-mono">
 {isArabic ? "تاريخ الإصدار:" : "Date:"} {new Date().toLocaleDateString(isArabic ? 'ar-SA' : 'en-US')}
 </p>
 </div>
 </div>
 </div>

 {/* Screen Stamp/Title */}
 <div className="text-center border-b border-slate-100 pb-5 mb-5 relative print:hidden">
 <span className="inline-block text-[10px] bg-blue-50 text-blue-700 border border-blue-200 font-mono tracking-widest px-3 py-1 rounded-full uppercase mb-2 font-bold">
 {isArabic ? "وثيقة عرض سعر مبدئية" : "Initial Cost Estimate"}
 </span>
 <h4 className="text-xl font-bold font-sans text-slate-900 tracking-wide">
 {isArabic ? "قاعة الياقوت الماسية" : "Al-Yaqout Diamond Hall"}
 </h4>
 <p className="text-[11px] text-slate-400 mt-1 font-mono">
 {isArabic ? "تاريخ العرض:" : "Issued On:"} {new Date().toLocaleDateString(isArabic ? 'ar-SA' : 'en-US')}
 </p>
 </div>

 {/* Bill Details */}
 <div className="space-y-4">
 {/* Row 0: Target Event Date */}
 <div className="flex justify-between items-start text-sm border-b border-blue-100 pb-3 bg-blue-50/50 p-2.5 rounded-xl">
 <div>
 <span className="text-blue-600 block text-xs font-bold">
 {isArabic ? "تاريخ المناسبة المستهدف" : "Target Event Date"}
 </span>
 <span className="font-extrabold text-slate-900 flex items-center gap-1.5 mt-0.5">
 <Calendar className="w-3.5 h-3.5 text-blue-600 shrink-0" />
 {formatDateForDisplay(selectedDate, isArabic)}
 </span>
 </div>
 {availabilityInfo && (
 <span className={`text-[10px] font-extrabold px-2.5 py-1 rounded-full border ${availabilityInfo.badgeClass}`}>
 {availabilityInfo.available ? (isArabic ? "متاح للحجز ✅" : "Available ✅") : (isArabic ? "غير متاح ❌" : "Unavailable ❌")}
 </span>
 )}
 </div>

 {/* Row 1: Selected Package */}
 <div className="flex justify-between items-start text-sm">
 <div>
 <span className="text-slate-400 block text-xs">
 {isArabic ? "الباقة الأساسية المختارة" : "Selected Core Package"}
 </span>
 <span className="font-semibold text-slate-800">
 {isArabic ? selectedOffer.nameAr : selectedOffer.name}
 </span>
 </div>
 <span className="font-mono font-bold text-slate-800">
 {basePrice} {isArabic ? "ريال" : "SAR"}
 </span>
 </div>

 {/* Row 2: Day Premium */}
 <div className="flex justify-between items-center text-sm">
 <div>
 <span className="text-slate-400 block text-xs">{isArabic ? "توقيت الحجز" : "Reservation Timing"}</span>
 <span className="font-medium text-slate-700">
 {dayType === "midweek"
 ? (isArabic ? "وسط الأسبوع (خصم اقتصادي)" : "Mid-week (Discounted)")
 : (isArabic ? "نهاية الأسبوع (الخميس/الجمعة)" : "Weekend Peak (Thu/Fri)")}
 </span>
 </div>
 <span className="text-xs text-slate-400 italic">
 {isArabic ? "مشمول بالباقة" : "Included in Base"}
 </span>
 </div>

 {/* Row 3: Guests count */}
 <div className="flex justify-between items-start text-sm">
 <div>
 <span className="text-slate-400 block text-xs">{isArabic ? "عدد المدعوين والزيادة" : "Guests Count & Extras"}</span>
 <span className="font-medium text-slate-700">
 {guests} {isArabic ? "شخص" : "guests"} 
 {extraGuests > 0 && ` (+${extraGuests} ${isArabic ? "إضافي" : "extra"})`}
 </span>
 </div>
 <span className="font-mono font-bold text-slate-800">
 {extraGuestsPrice > 0 ? `+${extraGuestsPrice}` : "0"} {isArabic ? "ريال" : "SAR"}
 </span>
 </div>

 {/* Row 4: Add-ons list */}
 {addOns.filter((a) => a.enabled).length > 0 && (
 <div className="border-t border-slate-100 pt-3 space-y-2">
 <span className="text-[11px] text-blue-600 font-bold block uppercase tracking-wider">
 {isArabic ? "الخدمات الإضافية المدرجة:" : "Included Extra Upgrades:"}
 </span>
 {addOns.filter((a) => a.enabled).map((a) => (
 <div key={a.id} className="flex justify-between items-center text-xs">
 <span className="text-slate-600">• {isArabic ? a.nameAr : a.name}</span>
 <span className="font-mono text-slate-700">+{a.price} {isArabic ? "ريال" : "SAR"}</span>
 </div>
 ))}
 </div>
 )}

 {/* Row 5: Special Offer / Early Bird Discount Line Item */}
 {discountAmount > 0 && (
 <div className="border-t border-blue-200/80 pt-3 flex justify-between items-center text-xs text-emerald-700 font-bold bg-emerald-50/50 p-2 rounded-lg border border-emerald-100">
 <div className="flex items-center gap-1.5">
 <Sparkles className="w-3.5 h-3.5 text-blue-600 animate-pulse shrink-0" />
 <span>{isArabic ? offerBadgeTitleAr : offerBadgeTitleEn}</span>
 </div>
 <span className="font-mono font-extrabold text-emerald-700 text-sm">
 -{discountAmount} {isArabic ? "ريال" : "SAR"}
 </span>
 </div>
 )}
 </div>
 </div>

 <div className="mt-6 space-y-4">
 {/* Animated Special Offer / Early Bird Badge Banner */}
 {hasSpecialOffer && (
 <motion.div
 initial={{ opacity: 0, scale: 0.95 }}
 animate={{ opacity: 1, scale: 1 }}
 key={`${selectedOfferId}-${dayType}-${guests}-${addOns.filter(a => a.enabled).length}`}
 className="bg-gradient-to-r from-blue-500/10 via-sky-400/20 to-blue-500/10 border border-blue-300 rounded-xl p-3 relative overflow-hidden shadow-xs"
 >
 <div className="flex items-center justify-between gap-2.5">
 <div className="flex items-center gap-2">
 <div className={`p-1.5 rounded-lg font-bold shadow-xs shrink-0 border ${badgeThemeClass} flex items-center gap-1`}>
 <Gift className="w-3.5 h-3.5" />
 <span className="text-[9px] uppercase font-black tracking-wider">
 {isArabic ? "عرض خاص" : "SPECIAL"}
 </span>
 </div>
 <div>
 <span className="text-xs font-extrabold text-slate-900 block leading-tight">
 {isArabic ? offerBadgeTitleAr : offerBadgeTitleEn}
 </span>
 <span className="text-[10px] text-slate-600 block mt-0.5 leading-tight">
 {isArabic ? offerDescAr : offerDescEn}
 </span>
 </div>
 </div>
 <div className="text-left shrink-0">
 <span className="inline-block bg-blue-600 text-white font-black text-xs px-2.5 py-1 rounded-full shadow-xs font-mono">
 -{discountAmount} {isArabic ? "ريال" : "SAR"}
 </span>
 </div>
 </div>
 </motion.div>
 )}

 {/* Total */}
 <div className="bg-slate-50 border border-slate-200/80 p-4 rounded-xl flex items-center justify-between">
 <div>
 <span className="text-xs text-blue-600 font-bold tracking-wider uppercase block">
 {isArabic ? "المبلغ الإجمالي التقريبي" : "Total Estimated Invoice"}
 </span>
 <span className="text-[10px] text-slate-400 block">
 {isArabic ? "شامل جميع الخدمات والتجهيزات المذكورة" : "All services and equipment included"}
 </span>
 </div>
 <div className="text-right">
 {discountAmount > 0 && (
 <span className="text-xs font-mono text-slate-400 line-through block -mb-0.5">
 {subtotalPrice} {isArabic ? "ريال" : "SAR"}
 </span>
 )}
 <span className="text-2xl font-black font-mono text-blue-600">
 {totalPrice}
 </span>
 <span className="text-xs text-blue-600 font-bold ml-1">
 {isArabic ? "ريال سعودي" : "SAR"}
 </span>
 </div>
 </div>

 {/* Note */}
 <p className="text-[11px] text-slate-400 text-center leading-relaxed mb-4 print:hidden">
 {isArabic
 ? " يرجى العلم أن هذا السعر تقديري بناءً على التفاصيل المحددة. الحجز النهائي يعتمد على توفر التاريخ وتأكيد العربون."
 : " Please note that this is an estimation. Final bookings depend on date availability and deposit confirmation."}
 </p>

 {/* Print-Only Terms & Signature Section */}
 <div className="hidden print:block pt-4 border-t border-slate-200 mt-6 space-y-4">
 <div className="bg-slate-50 p-3 rounded-lg border border-slate-200">
 <h5 className="font-bold text-xs text-slate-900 mb-1">
 {isArabic ? "شروط وملاحظات العرض:" : "Quotation Terms & Conditions:"}
 </h5>
 <ul className="text-[10px] text-slate-600 space-y-0.5 list-disc list-inside">
 <li>{isArabic ? "عرض السعر هذا صالح لمدة 30 يوماً من تاريخ الإصدار." : "This quotation is valid for 30 days from issue date."}</li>
 <li>{isArabic ? "يتطلب تأكيد الحجز النهائي توقيع العقد وسداد العربون المالي." : "Final booking requires signing contract and paying deposit."}</li>
 <li>{isArabic ? "شامل الاستخدام الكامل لمرافق القاعة، أجهزة الضوء والصوت، وخدمة المباشرة." : "Includes full hall access, lighting/sound gear, and staff service."}</li>
 </ul>
 </div>

 <div className="grid grid-cols-2 gap-8 pt-4">
 <div className="text-center border-t border-dashed border-slate-400 pt-2">
 <p className="text-xs font-bold text-slate-800">{isArabic ? "توقيع العميل / المستفيد" : "Client Signature"}</p>
 <p className="text-[10px] text-slate-400 mt-6">_______________________</p>
 </div>
 <div className="text-center border-t border-dashed border-slate-400 pt-2">
 <p className="text-xs font-bold text-slate-800">{isArabic ? "اعتماد إدارة القاعة والختم" : "Management Approval & Seal"}</p>
 <p className="text-[10px] text-slate-400 mt-6">_______________________</p>
 </div>
 </div>
 </div>

 {/* Action Buttons */}
 <div className="space-y-3 print:hidden">
 <a
 id="calc-whatsapp-book"
 href={getWhatsAppLink()}
 target="_blank"
 rel="noreferrer"
 className="w-full py-3.5 px-4 rounded-xl text-center text-xs font-black text-white bg-emerald-600 hover:bg-emerald-700 transition flex items-center justify-center gap-2 shadow hover:shadow-emerald-600/15 cursor-pointer transform active:scale-[0.98]"
 >
 <MessageSquare className="w-4 h-4 fill-white text-white" />
 {isArabic ? "تأكيد الحجز والتواصل عبر واتساب" : "Confirm Booking via WhatsApp"}
 </a>

 <div className="grid grid-cols-2 gap-3">
 <button
 id="calc-pdf-invoice"
 onClick={handleDownloadPDF}
 disabled={isGeneratingPDF}
 className={`py-3 px-3 border border-slate-200 hover:border-blue-300 rounded-xl text-center text-xs font-bold text-slate-700 hover:text-blue-600 bg-white hover:bg-slate-50 transition flex items-center justify-center gap-2 cursor-pointer shadow-sm ${isGeneratingPDF ? "opacity-60 cursor-not-allowed" : ""}`}
 >
 <FileDown className={`w-4 h-4 ${isGeneratingPDF ? "animate-bounce" : ""}`} />
 {isGeneratingPDF 
 ? (isArabic ? "جاري التصدير..." : "Exporting...") 
 : (isArabic ? "تحميل ملخص الحجز" : "Download Booking Summary")}
 </button>

 <button
 id="calc-print-official-quote"
 onClick={handlePrint}
 className="py-3 px-3 border border-slate-200 hover:border-blue-400 rounded-xl text-center text-xs font-bold text-slate-700 hover:text-blue-600 bg-white hover:bg-blue-50/50 transition flex items-center justify-center gap-2 cursor-pointer shadow-sm active:scale-[0.98]"
 title={isArabic ? "طباعة عرض سعر رسمي وتجهيز نسخة العقد" : "Print Official Quote Document"}
 >
 <Printer className="w-4 h-4 text-blue-600" />
 <span>{isArabic ? "طباعة عرض سعر رسمي" : "Print Official Quote"}</span>
 </button>
 </div>
 </div>
 </div>
 </div>
 </div>

 {/* 5-Package Cost Comparison Interactive Chart */}
 <div className="lg:col-span-12 bg-white border border-slate-200 rounded-3xl p-6 md:p-8 shadow-sm space-y-6">
 <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-5" style={{ direction: isArabic ? "rtl" : "ltr" }}>
 <div className="flex items-center gap-3">
 <div className="p-3 bg-blue-50 text-blue-600 border border-blue-100 rounded-2xl">
 <BarChart3 className="w-6 h-6" />
 </div>
 <div>
 <h3 className="font-bold text-base md:text-lg text-slate-900 font-sans flex items-center gap-2">
 {isArabic ? "مقارنة الأسعار التفاعلية للباقات الخمس" : "Interactive Five-Package Cost Comparison"}
 <span className="hidden md:inline-flex bg-blue-50 text-blue-600 text-[10px] font-bold px-2 py-0.5 rounded-full border border-blue-100">
 {isArabic ? "مباشر وتفاعلي" : "Live & Interactive"}
 </span>
 </h3>
 <p className="text-xs text-slate-500 mt-1">
 {isArabic 
 ? "مقارنة بصرية واضحة توضح مكونات السعر (الباقة الأساسية، رسوم المدعوين، والخدمات الإضافية) لكل باقة للتسهيل عليك"
 : "Compare total prices including base package, excess guests fees, and selected upgrades in real-time"}
 </p>
 </div>
 </div>

 {/* Prompt indicating that columns are clickable */}
 <div className="flex items-center gap-1.5 text-[11px] text-blue-600 font-bold bg-blue-50/70 border border-blue-100 p-2.5 rounded-xl self-start md:self-auto leading-none">
 <TrendingUp className="w-4 h-4 animate-bounce" />
 <span>{isArabic ? "اضغط على أي عمود لاختيار الباقة فوراً" : "Click any column to instantly select package"}</span>
 </div>
 </div>

 {/* Custom Legend */}
 <div className="flex flex-wrap items-center justify-center gap-4 md:gap-6 text-[11px] pt-1" style={{ direction: isArabic ? "rtl" : "ltr" }}>
 <div className="flex items-center gap-1.5">
 <div className="w-3.5 h-3.5 rounded bg-blue-500"></div>
 <span className="text-slate-600 font-semibold">{isArabic ? "سعر الباقة الأساسي" : "Base Package"}</span>
 </div>
 <div className="flex items-center gap-1.5">
 <div className="w-3.5 h-3.5 rounded bg-rose-500"></div>
 <span className="text-slate-600 font-semibold">{isArabic ? "رسوم المدعوين الإضافية" : "Extra Guests Surcharge"}</span>
 </div>
 <div className="flex items-center gap-1.5">
 <div className="w-3.5 h-3.5 rounded bg-amber-500"></div>
 <span className="text-slate-600 font-semibold">{isArabic ? "ترقيات وخدمات مضافة" : "Upgrades & Add-ons"}</span>
 </div>
 <div className="flex items-center gap-1.5 md:border-l md:border-slate-200 md:pl-5">
 <div className="w-2.5 h-2.5 rounded-full bg-blue-600 animate-ping"></div>
 <span className="text-blue-600 font-extrabold">{isArabic ? "الباقة المختارة حالياً" : "Your Selected Package"}</span>
 </div>
 </div>

 {/* Recharts Chart */}
 <div className="w-full overflow-x-auto select-none pt-2">
 <div className="min-w-[640px] md:min-w-0 h-[350px]">
 <ResponsiveContainer width="100%" height="100%">
 <BarChart
 data={chartData}
 margin={{ top: 20, right: 10, left: 10, bottom: 5 }}
 onClick={handleChartClick}
 className="cursor-pointer"
 >
 <CartesianGrid strokeDasharray="4 4" stroke="#f1f5f9" vertical={false} />
 <XAxis 
 dataKey={isArabic ? "nameAr" : "name"} 
 tickLine={false} 
 axisLine={{ stroke: '#e2e8f0' }}
 tick={{ fill: '#475569', fontSize: 11, fontWeight: 'bold' }}
 />
 <YAxis 
 tickLine={false} 
 axisLine={{ stroke: '#e2e8f0' }}
 tick={{ fill: '#94a3b8', fontSize: 10, fontFamily: 'monospace' }}
 tickFormatter={(val) => `${val}`}
 />
 <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(59, 130, 246, 0.03)' }} />
 
 {/* Stacked Bars */}
 <Bar dataKey="basePrice" stackId="a" fill="#3b82f6" radius={[0, 0, 0, 0]} maxBarSize={55}>
 {chartData.map((entry, index) => (
 <Cell 
 key={`cell-base-${index}`} 
 fill={entry.isCurrent ? "#2563eb" : "#93c5fd"} 
 opacity={entry.isCurrent ? 1 : 0.7}
 />
 ))}
 </Bar>
 <Bar dataKey="extraGuestsPrice" stackId="a" fill="#f43f5e" radius={[0, 0, 0, 0]} maxBarSize={55}>
 {chartData.map((entry, index) => (
 <Cell 
 key={`cell-extra-${index}`} 
 fill={entry.isCurrent ? "#e11d48" : "#fecdd3"} 
 opacity={entry.isCurrent ? 1 : 0.7}
 />
 ))}
 </Bar>
 <Bar dataKey="addOnsPrice" stackId="a" fill="#f59e0b" radius={[8, 8, 0, 0]} maxBarSize={55}>
 {chartData.map((entry, index) => (
 <Cell 
 key={`cell-addon-${index}`} 
 fill={entry.isCurrent ? "#d97706" : "#fde68a"} 
 opacity={entry.isCurrent ? 1 : 0.7}
 />
 ))}
 </Bar>
 </BarChart>
 </ResponsiveContainer>
 </div>
 </div>

 {/* Small explainer footnote */}
 <p className="text-[10px] text-slate-400 text-center leading-relaxed" style={{ direction: isArabic ? "rtl" : "ltr" }}>
 * {isArabic 
 ? "يتم تحديث جميع القيم والرسوم تلقائياً عند قيامك بسحب منزلق المدعوين، أو تغيير التوقيت (وسط الأسبوع / نهاية الأسبوع)، أو تفعيل الإضافات الاختيارية."
 : "All calculations update dynamically as you adjust the guest count slider, select weekend/midweek timing, or toggle optional add-ons."}
 </p>
 </div>

 {/* Professional Payment Policies & Terms */}
 <div className="lg:col-span-12 bg-[#fafbfd] border border-slate-200/80 rounded-3xl p-6 md:p-8 space-y-6" style={{ direction: isArabic ? "rtl" : "ltr" }}>
 <div className="flex items-center gap-3 border-b border-slate-200/60 pb-4">
 <div className="w-2.5 h-5 bg-blue-600 rounded-full"></div>
 <h4 className="font-bold text-base text-slate-900 font-sans">
 {isArabic ? "اللائحة المالية والسياسات الرسمية لقاعة الياقوت" : "Al-Yaqout Financial Regulations & Official Policies"}
 </h4>
 </div>

 <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs leading-relaxed">
 {/* Policy 1 */}
 <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm space-y-2.5">
 <span className="text-blue-600 font-extrabold text-[10px] uppercase font-mono tracking-wider block">
 {isArabic ? "آلية الدفع وجدولة الأقساط" : "Payment Schedule & Installments"}
 </span>
 <h5 className="font-bold text-slate-800 text-sm">
 {isArabic ? "تأكيد الحجز وضمان الموعد" : "Booking Confirmation & Deposit"}
 </h5>
 <p className="text-slate-500 font-medium">
 {isArabic
 ? "يلزم دفع عربون مسترد جزئياً بنسبة 50% من القيمة الإجمالية لتأكيد تاريخ حجز القاعة بشكل رسمي. يتم تسوية الـ 50% المتبقية كاملة قبل موعد المناسبة بـ 14 يوماً كحد أقصى."
 : "A 50% partially-refundable deposit is required to lock in your desired event date. The remaining 50% balance must be settled in full no later than 14 days prior to your scheduled event."}
 </p>
 </div>

 {/* Policy 2 */}
 <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm space-y-2.5">
 <span className="text-rose-600 font-extrabold text-[10px] uppercase font-mono tracking-wider block">
 {isArabic ? "سياسة الإلغاء وتعديل التاريخ" : "Cancellation & Date Alteration"}
 </span>
 <h5 className="font-bold text-slate-800 text-sm">
 {isArabic ? "تعديل المواعيد وطلب استرداد الأموال" : "Refund Eligibility & Postponement"}
 </h5>
 <p className="text-slate-500 font-medium">
 {isArabic
 ? "يحق للعميل استرداد العربون كاملاً عند طلب الإلغاء قبل المناسبة بـ 30 يوماً أو أكثر. يُخصم 50% من العربون في حال الإلغاء بين 15 إلى 30 يوماً، ولا يُسترد العربون نهائياً إذا قلّت المدة عن 15 يوماً. يُسمح بتعديل مجاني واحد للتاريخ قبل المناسبة بـ 21 يوماً."
 : "Full deposit refund is granted if cancellation is requested 30+ days before the event. A 50% fee is deducted if cancelled within 15-30 days; no refunds are possible within 15 days. One complimentary date change is permitted up to 21 days prior."}
 </p>
 </div>

 {/* Policy 3 */}
 <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm space-y-2.5">
 <span className="text-emerald-600 font-extrabold text-[10px] uppercase font-mono tracking-wider block">
 {isArabic ? "رسوم القيمة المضافة والشروط العامة" : "VAT & General Service Terms"}
 </span>
 <h5 className="font-bold text-slate-800 text-sm">
 {isArabic ? "الالتزامات الضريبية والضيافة المفتوحة" : "Tax Liabilities & Buffet Standards"}
 </h5>
 <p className="text-slate-500 font-medium">
 {isArabic
 ? "تخضع جميع الأسعار الموضحة لضريبة القيمة المضافة الرسمية (15%) عند التوقيع النهائي للعقد. تضمن القاعة سلامة الغذاء المقدم وصلاحيته وفقاً للضوابط البلدية الصارمة، ولا يُسمح بجلب أطعمة خارجية مجهولة المصدر دون موافقة الإدارة حفاظاً على سلامة الحضور."
 : "All listed estimates are subject to the standard 15% VAT upon signing the final official contract. The hall guarantees food safety compliance under strict municipal guidelines. Bringing external catering without prior management clearance is prohibited for security."}
 </p>
 </div>
 </div>

 {/* Technical compliance declaration */}
 <div className="bg-blue-50/60 rounded-2xl p-4 border border-blue-100 text-[11px] text-blue-800 flex items-start gap-3">
 <AlertCircle className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />
 <div className="space-y-1 font-medium">
 <span className="font-bold block">{isArabic ? "تعهد الجودة والالتزام التشغيلي:" : "Service Quality Pledge & SLA:"}</span>
 <p className="text-blue-700/90">
 {isArabic
 ? "تتعهد إدارة قاعة الياقوت بتوفير المشرفات ومقدمي الخدمات بزيّ رسمي موحد ونظيف، ومراقبة جودة الصوت والمؤثرات الضوئية طوال المناسبة، بالإضافة إلى الالتزام التام بتشغيل نظام التكييف المركزي والمولد الاحتياطي فوراً وبدون انقطاع لضمان نجاح الحفل بشكل مثالي يليق بضيوفكم."
 : "Al-Yaqout Management pledges to provide highly-trained, uniformed servers and hospitality coordinators. We guarantee nonstop operation of our heavy-duty central A/C systems, pristine sound system stability, and immediate automatic failover to our backup generators for an exquisite experience."}
 </p>
 </div>
 </div>
 </div>

 {/* Sticky live mobile cost bar */}
 <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-md border-t border-slate-200/80 p-3 z-40 flex items-center justify-between shadow-[0_-8px_30px_rgb(0,0,0,0.06)] px-4" style={{ direction: isArabic ? "rtl" : "ltr" }}>
 <div>
 <span className="text-[10px] text-slate-400 block font-bold leading-none mb-1">
 {isArabic ? "الإجمالي التقريبي المعاين:" : "Live Total Estimate:"}
 </span>
 <span className="text-base font-black text-blue-600 font-mono leading-none">
 {totalPrice} <span className="text-[11px] font-bold">{isArabic ? "ريال" : "SAR"}</span>
 </span>
 </div>
 <a
 href={getWhatsAppLink()}
 target="_blank"
 rel="noreferrer"
 className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold rounded-xl flex items-center gap-1.5 shadow-sm active:scale-95 transition"
 >
 <MessageSquare className="w-3.5 h-3.5 fill-white text-white" />
 <span>{isArabic ? "احجز بالواتساب" : "WhatsApp Book"}</span>
 </a>
 </div>
 </div>
 );
}
