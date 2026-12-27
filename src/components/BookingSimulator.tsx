import React, { useState, useMemo } from "react";
import { OFFERS, CONTACT_INFO } from "../data";
import { useToast } from "../context/ToastContext";
import { 
  Calendar, Users, Sparkles, CheckCircle2, ChevronRight, ChevronLeft, 
  Clock, DollarSign, Calculator, HelpCircle, Utensils, Music, ShieldCheck, 
  MessageSquare, Share2, Copy, FileText, Gift, Award, Flame, Zap, Plus, Minus,
  AlertCircle, Crown, ArrowRight, Printer
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface BookingSimulatorProps {
  isArabic: boolean;
  onSelectOffer?: (id: number) => void;
}

interface AddOnService {
  id: string;
  nameAr: string;
  nameEn: string;
  descAr: string;
  descEn: string;
  price: number;
  unitAr: string;
  unitEn: string;
  category: "catering" | "decor" | "entertainment" | "hospitality";
  icon: any;
}

const ADD_ON_SERVICES: AddOnService[] = [
  {
    id: "extra_buffet",
    nameAr: "متر بوفيه ماسي إضافي",
    nameEn: "Extra Diamond Buffet Meter",
    descAr: "إضافة متر إضافي من التشكيلة الماسية بالأصناف الساخنة والمشويات",
    descEn: "Add 1 extra meter of hot diamond dishes and grills",
    price: 500,
    unitAr: "لكل متر",
    unitEn: "per meter",
    category: "catering",
    icon: Utensils
  },
  {
    id: "fountain_fruits",
    nameAr: "نافورة الشوكولاتة وهرم الفواكه الاستوائية",
    nameEn: "Chocolate Fountain & Fruit Pyramid",
    descAr: "نافورة شوكولاتة بلجيكية مع مارشميلو وهرم فواكه موسمية طازجة",
    descEn: "Belgian chocolate fountain with marshmallows & fresh fruit pyramid",
    price: 600,
    unitAr: "باقة كاملة",
    unitEn: "full package",
    category: "catering",
    icon: Gift
  },
  {
    id: "photographer_suite",
    nameAr: "استوديو تصوير العروسين / الخريجين بالجناح الملكي",
    nameEn: "Graduates / Bride Photo Studio Suite",
    descAr: "تجهيز خلفيات إضاءة واحترافية بجناح VIP المخصص للتصوير",
    descEn: "Professional lighting & background setup in private VIP suite",
    price: 800,
    unitAr: "طوال الحفلة",
    unitEn: "full party duration",
    category: "decor",
    icon: Sparkles
  },
  {
    id: "custom_laser_fog",
    nameAr: "عرض المؤثرات الخاصة (مدافع ضباب + ليزر ديسكو إضافي)",
    nameEn: "Special Effects Show (Extra Lasers & Fog Cannons)",
    descAr: "مدافع ضباب كثيف للزفة مع ليزرات مسرحية بألوان متعددة",
    descEn: "Dense fog cannons for zaffah entrance + multi-color stage lasers",
    price: 400,
    unitAr: "خدمة كاملة",
    unitEn: "full service",
    category: "entertainment",
    icon: Flame
  },
  {
    id: "extra_hostess",
    nameAr: "عاملات ضيافة ومباشرة إضافيات",
    nameEn: "Additional Hospitality Hostesses",
    descAr: "عاملة مباشرة إضافية لزيادة سرعة التقديم والخدمة الفندقية",
    descEn: "Extra trained hostess for faster VIP table hospitality",
    price: 300,
    unitAr: "لكل عاملة",
    unitEn: "per hostess",
    category: "hospitality",
    icon: ShieldCheck
  }
];

export default function BookingSimulator({ isArabic }: BookingSimulatorProps) {
  const toast = useToast();

  // Wizard Step State (1: Date & Guests, 2: Package, 3: Add-ons, 4: Report & Schedule)
  const [currentStep, setCurrentStep] = useState<number>(1);

  // Simulation Form Inputs
  const [selectedDate, setSelectedDate] = useState<string>(() => {
    const nextWeek = new Date();
    nextWeek.setDate(nextWeek.getDate() + 15);
    return nextWeek.toISOString().split("T")[0];
  });

  const [guestCount, setGuestCount] = useState<number>(60);
  const [selectedOfferId, setSelectedOfferId] = useState<number>(3); // Default to offer 3 (Diamond Buffet 5m)
  const [selectedAddOns, setSelectedAddOns] = useState<Record<string, number>>({});

  // Timeline Schedule Customizer States
  const [eventStartTime, setEventStartTime] = useState<string>("20:00");

  // Determine if selected date is weekend (Thursday, Friday, Saturday)
  const isWeekend = useMemo(() => {
    if (!selectedDate) return false;
    const dateObj = new Date(selectedDate);
    const day = dateObj.getDay(); // 0: Sun, 1: Mon, ..., 4: Thu, 5: Fri, 6: Sat
    return day === 4 || day === 5 || day === 6;
  }, [selectedDate]);

  // Determine if eligible for 10% Early Booking Discount (> 14 days in advance)
  const isEarlyBooking = useMemo(() => {
    if (!selectedDate) return false;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const eventDate = new Date(selectedDate);
    const diffTime = eventDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays >= 14;
  }, [selectedDate]);

  // Find selected offer
  const currentOffer = useMemo(() => {
    return OFFERS.find(o => o.id === selectedOfferId) || OFFERS[2];
  }, [selectedOfferId]);

  // Pricing calculations
  const basePrice = isWeekend ? currentOffer.priceWeekend : currentOffer.priceMidWeek;

  // Add-ons total
  const addOnsTotal = useMemo(() => {
    return Object.entries(selectedAddOns).reduce((sum, [addOnId, qty]) => {
      const item = ADD_ON_SERVICES.find(s => s.id === addOnId);
      const numQty = Number(qty);
      return sum + (item ? item.price * numQty : 0);
    }, 0);
  }, [selectedAddOns]);

  const rawSubtotal = basePrice + addOnsTotal;

  // Discount amount (10% if early booking)
  const discountAmount = isEarlyBooking ? Math.round(rawSubtotal * 0.10) : 0;
  const finalTotal = rawSubtotal - discountAmount;
  const depositAmount = 1000; // 1000 SAR deposit to secure date
  const remainingAmount = finalTotal - depositAmount;

  // Toggle add-on count
  const handleAddOnToggle = (id: string, delta: number) => {
    setSelectedAddOns(prev => {
      const currentQty = prev[id] || 0;
      const newQty = Math.max(0, currentQty + delta);
      const next = { ...prev };
      if (newQty === 0) {
        delete next[id];
      } else {
        next[id] = newQty;
      }
      return next;
    });
  };

  // Generate timeline entries based on eventStartTime
  const eventTimeline = useMemo(() => {
    const [hours, minutes] = eventStartTime.split(":").map(Number);
    
    const formatTime = (addMinutes: number) => {
      let totalMins = hours * 60 + minutes + addMinutes;
      totalMins = (totalMins + 1440) % 1440; // Normalize 24h cycle
      const h = Math.floor(totalMins / 60);
      const m = totalMins % 60;
      const ampm = h >= 12 ? (isArabic ? "م" : "PM") : (isArabic ? "ص" : "AM");
      const displayH = h % 12 === 0 ? 12 : h % 12;
      return `${displayH}:${m.toString().padStart(2, "0")} ${ampm}`;
    };

    return [
      {
        time: formatTime(-120),
        titleAr: "فتح أبواب القاعة والتجهيز الفني",
        titleEn: "Hall Setup & Technical Preparation",
        descAr: "وصول فريق الضيافة والدي جي واختبار أجهزة الليزر والبخار والإضاءة",
        descEn: "Staff, DJ & lighting crew arrive for audio-visual tests",
        icon: Clock,
        highlight: false
      },
      {
        time: formatTime(-60),
        titleAr: "افتتاح الجناح الملكي الخاص (VIP)",
        titleEn: "Private VIP Suite Opening",
        descAr: "وصول الخريجين / العروسين واستقبال مصورة القاعة بجناح التصوير المجهز",
        descEn: "Graduates/Bride arrival & photography session in private suite",
        icon: Sparkles,
        highlight: false
      },
      {
        time: formatTime(0),
        titleAr: "بدء توافد الضيوف واستقبال القهوة العربية",
        titleEn: "Guest Arrival & Arabic Coffee Hospitality",
        descAr: "استقبال العاملات للعبايات وتقديم البخور والشاي والقهوة والحلا المنسق",
        descEn: "Abaya reception, continuous cardamom coffee & fresh mint tea pouring",
        icon: Users,
        highlight: true
      },
      {
        time: formatTime(90),
        titleAr: "مراسم الزفة والمسيرة الملكية (Marmar Walkway)",
        titleEn: "Grand Zaffah & Royal Walkway Entrance",
        descAr: "تشغيل كشاف الزفة التفاعلي وأجهزة البخار والدي جي مع إضاءات الديسكولايت",
        descEn: "Spoting procession lights, fog machines, lasers & custom DJ zaffah track",
        icon: Crown,
        highlight: true
      },
      {
        time: formatTime(135),
        titleAr: "افتتاح البوفيه الماسي الفاخر وتناول العشاء",
        titleEn: "Diamond Open Buffet Dinner Service",
        descAr: "تقديم المشويات والمقبلات الشامية والحلويات وهرم الفواكه الطازجة للضيوف",
        descEn: "Serving hot grills, gourmet appetizers, fruit pyramid & desserts",
        icon: Utensils,
        highlight: true
      },
      {
        time: formatTime(195),
        titleAr: "مراسم تقطيع تورتة المناسبة والتقاط الصور",
        titleEn: "Celebration Cake Cutting & Group Photos",
        descAr: "تقديم تورتة القاعة دورين/3 أدوار وتوزيع العصيرات الطبيعية الطازجة",
        descEn: "Cutting celebration cake and serving chilled fresh natural juices",
        icon: Gift,
        highlight: false
      },
      {
        time: formatTime(240),
        titleAr: "ختام الحفل وتوديع الضيوف الكرام",
        titleEn: "Event Conclusion & Guest Farewell",
        descAr: "توديع الضيوف بالبخور والعود الملكي وتسليم المقتنيات الخاصة بسلامة",
        descEn: "Final royal incense farewell & smooth conclusion",
        icon: CheckCircle2,
        highlight: false
      }
    ];
  }, [eventStartTime, isArabic]);

  // Action: Export/Send to WhatsApp
  const handleSendToWhatsApp = () => {
    const offerName = isArabic ? currentOffer.nameAr : currentOffer.name;
    const dayTypeText = isWeekend ? (isArabic ? "خميس/جمعة/سبت (نهاية الأسبوع)" : "Weekend") : (isArabic ? "وسط الأسبوع" : "Midweek");
    
    let text = `*محاكاة حجز - قاعة الياقوت الماسية* 💎\n\n`;
    text += `📅 *تاريخ الحفل:* ${selectedDate} (${dayTypeText})\n`;
    text += `👥 *عدد الضيوف:* ${guestCount} شخص (السعة القصوى 100)\n`;
    text += `🎁 *الباقة المختارة:* ${offerName}\n`;
    text += `💰 *السعر الأساسي:* ${basePrice} ريال\n`;
    
    if (Object.keys(selectedAddOns).length > 0) {
      text += `\n*الخدمات الإضافية المختارة:*\n`;
      Object.entries(selectedAddOns).forEach(([id, qty]) => {
        const addOn = ADD_ON_SERVICES.find(s => s.id === id);
        if (addOn) {
          const numQty = Number(qty);
          text += `• ${isArabic ? addOn.nameAr : addOn.nameEn} (عدد ${numQty}): ${addOn.price * numQty} ريال\n`;
        }
      });
    }

    if (isEarlyBooking) {
      text += `\n🎉 *خصم الحجز المبكر 10%:* -${discountAmount} ريال\n`;
    }

    text += `\n💵 *الإجمالي النهائي المتوقع:* ${finalTotal} ريال سعودي\n`;
    text += `🔒 *العربون المطلوب لتثبيت التاريخ:* ${depositAmount} ريال فقط\n\n`;
    text += `يرجى مراجعة محاكاة الحجز هذه وتأكيد الموعد المتاح بالقاعة. شكراً لكم!`;

    const encoded = encodeURIComponent(text);
    window.open(`${CONTACT_INFO.whatsapp}?text=${encoded}`, "_blank");
  };

  // Action: Save as Pending Simulation in LocalStorage
  const handleSaveSimulation = () => {
    const simRef = `YAQ-SIM-${Math.floor(100000 + Math.random() * 900000)}`;
    const simData = {
      ref: simRef,
      name: isArabic ? "تجربة محاكاة حجز" : "Booking Simulation Trial",
      phone: "0546565410",
      date: selectedDate,
      offerId: selectedOfferId,
      guestsCount: guestCount,
      timestamp: new Date().toISOString(),
      isConfirmed: false,
      finalTotal,
      addOns: selectedAddOns
    };

    const saved = localStorage.getItem("alyoqut_bookings");
    const list = saved ? JSON.parse(saved) : [];
    list.unshift(simData);
    localStorage.setItem("alyoqut_bookings", JSON.stringify(list));

    toast.success(
      `Simulation ${simRef} saved to your dashboard! You can review or convert it to a real booking anytime.`,
      `تم حفظ تقرير المحاكاة برقم (${simRef}) بنجاح في لوحة المتابعة الخاصة بك!`,
      "Simulation Saved",
      "تم حفظ التقرير"
    );
  };

  return (
    <div className="bg-slate-900 border border-amber-500/30 rounded-3xl overflow-hidden shadow-2xl text-slate-100 font-sans relative">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-950 via-blue-950 to-slate-950 border-b border-amber-500/20 p-5 sm:p-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <span className="p-2 rounded-2xl bg-gradient-to-br from-amber-400 to-amber-600 text-slate-950 shadow-md font-bold">
                <Calculator className="w-5 h-5" />
              </span>
              <h3 className="font-extrabold text-lg sm:text-xl text-white font-serif tracking-tight">
                {isArabic ? "محاكي الحجز والجدول الزمني التفاعلي" : "Interactive Event & Cost Simulator"}
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-slate-300">
              {isArabic 
                ? "جرّب تفاصيل حفلكم خطوة بخطوة، احسب التكلفة بدقة، واطلع على الجدول الزمني التلقائي لمجريات الحفلة"
                : "Simulate your event setup step-by-step, review exact costs, and explore the automated event timeline."}
            </p>
          </div>

          {/* Early booking discount callout */}
          <div className="bg-gradient-to-r from-amber-500/20 to-amber-600/20 border border-amber-500/40 rounded-2xl p-3 flex items-center gap-3 shrink-0">
            <Gift className="w-6 h-6 text-amber-400 shrink-0 animate-bounce" />
            <div className="text-xs">
              <span className="font-black text-amber-300 block">
                {isArabic ? "خصم الحجز المبكر 10%" : "10% Early Bird Discount"}
              </span>
              <span className="text-slate-300 text-[11px]">
                {isArabic ? "عند اختيار موعد قبل الحفل بـ 14 يوماً أو أكثر" : "When booking 14+ days in advance"}
              </span>
            </div>
          </div>
        </div>

        {/* Step Indicator Bar */}
        <div className="mt-6 pt-4 border-t border-slate-800/80 grid grid-cols-2 sm:grid-cols-4 gap-2">
          {[
            { step: 1, titleAr: "١. الموعد والضيوف", titleEn: "1. Date & Guests", icon: Calendar },
            { step: 2, titleAr: "٢. الباقة والبوفيه", titleEn: "2. Package & Buffet", icon: Utensils },
            { step: 3, titleAr: "٣. الإضافات والترقيات", titleEn: "3. Extra Services", icon: Sparkles },
            { step: 4, titleAr: "٤. التقرير والجدول الزمني", titleEn: "4. Cost & Timeline", icon: FileText }
          ].map((s) => {
            const isActive = currentStep === s.step;
            const isDone = currentStep > s.step;
            const Icon = s.icon;

            return (
              <button
                key={s.step}
                onClick={() => setCurrentStep(s.step)}
                className={`p-2.5 rounded-2xl border transition text-right sm:text-center flex items-center sm:justify-center gap-2 cursor-pointer ${
                  isActive
                    ? "bg-amber-500 border-amber-400 text-slate-950 font-black shadow-lg shadow-amber-500/20"
                    : isDone
                    ? "bg-slate-900 border-emerald-500/50 text-emerald-400 font-bold"
                    : "bg-slate-950/60 border-slate-800 text-slate-400 hover:text-slate-200"
                }`}
              >
                <Icon className={`w-4 h-4 shrink-0 ${isActive ? "text-slate-950" : isDone ? "text-emerald-400" : "text-slate-400"}`} />
                <span className="text-xs truncate">{isArabic ? s.titleAr : s.titleEn}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Step Body Container */}
      <div className="p-5 sm:p-7 min-h-[420px]">
        <AnimatePresence mode="wait">
          {/* STEP 1: Date & Guests */}
          {currentStep === 1 && (
            <motion.div
              key="step-1"
              initial={{ opacity: 0, x: -15 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 15 }}
              transition={{ duration: 0.2 }}
              className="space-y-6"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Date Selection Box */}
                <div className="bg-slate-950 border border-slate-800 rounded-3xl p-5 space-y-4">
                  <div className="flex items-center gap-2 text-amber-400 font-bold text-sm">
                    <Calendar className="w-4 h-4" />
                    <span>{isArabic ? "تاريخ ووقت المناسبة" : "Event Date Selection"}</span>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-slate-300 block">
                      {isArabic ? "اختر موعد الحفل المفترض:" : "Choose proposed date:"}
                    </label>
                    <input
                      type="date"
                      value={selectedDate}
                      onChange={(e) => setSelectedDate(e.target.value)}
                      className="w-full bg-slate-900 border border-slate-700 focus:border-amber-500 focus:ring-1 focus:ring-amber-500 text-white rounded-2xl px-4 py-3 text-sm outline-none font-mono"
                    />
                  </div>

                  {/* Day Type Badge & Early Discount Notification */}
                  <div className="space-y-2 pt-2">
                    <div className="p-3 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-between text-xs">
                      <span className="text-slate-400">{isArabic ? "تصنيف اليوم:" : "Day Type:"}</span>
                      <span className={`px-2.5 py-1 rounded-xl font-bold font-mono ${
                        isWeekend 
                          ? "bg-purple-950 text-purple-300 border border-purple-500/40" 
                          : "bg-blue-950 text-blue-300 border border-blue-500/40"
                      }`}>
                        {isWeekend 
                          ? (isArabic ? "خميس/جمعة/سبت (نهاية الأسبوع)" : "Weekend Rate")
                          : (isArabic ? "الأحد - الأربعاء (وسط الأسبوع)" : "Midweek Rate")}
                      </span>
                    </div>

                    <div className={`p-3 rounded-2xl border text-xs flex items-center gap-2.5 ${
                      isEarlyBooking
                        ? "bg-emerald-950/60 border-emerald-500/50 text-emerald-300"
                        : "bg-amber-950/40 border-amber-500/30 text-amber-200"
                    }`}>
                      <Gift className="w-4 h-4 shrink-0" />
                      <span>
                        {isEarlyBooking
                          ? (isArabic ? "ممتاز! الموعد يتجاوز 14 يوماً من الآن، تم تطبيق خصم الحجز المبكر 10% تلقائياً 🎉" : "Great! Date is 14+ days away. 10% Early Bird Discount applied automatically!")
                          : (isArabic ? "ملاحظة: اختر تاريخاً يبعد 14 يوماً أو أكثر للحصول على خصم 10% إضافي!" : "Note: Select a date 14+ days away to unlock 10% discount!")}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Guests Capacity Selection Box */}
                <div className="bg-slate-950 border border-slate-800 rounded-3xl p-5 space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-amber-400 font-bold text-sm">
                      <Users className="w-4 h-4" />
                      <span>{isArabic ? "عدد الضيوف المتوقع" : "Expected Guest Count"}</span>
                    </div>
                    <span className="text-xs bg-amber-500/20 text-amber-300 border border-amber-500/40 px-2.5 py-0.5 rounded-full font-mono font-bold">
                      {isArabic ? "السعة القصوى 100 ضيف" : "Max 100 Guests"}
                    </span>
                  </div>

                  <div className="space-y-3 pt-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-slate-400">{isArabic ? "عدد المدعوين:" : "Count:"}</span>
                      <span className="text-2xl font-black text-amber-400 font-mono">
                        {guestCount} {isArabic ? "ضيف" : "Guests"}
                      </span>
                    </div>

                    <input
                      type="range"
                      min="20"
                      max="100"
                      step="5"
                      value={guestCount}
                      onChange={(e) => setGuestCount(Number(e.target.value))}
                      className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-500"
                    />

                    {/* Quick Select Guest Count Chips */}
                    <div className="flex flex-wrap gap-2 pt-1">
                      {[30, 50, 65, 80, 100].map((count) => (
                        <button
                          key={count}
                          onClick={() => setGuestCount(count)}
                          className={`px-3 py-1.5 rounded-xl text-xs font-bold font-mono transition cursor-pointer border ${
                            guestCount === count
                              ? "bg-amber-500 text-slate-950 border-amber-400 font-black"
                              : "bg-slate-900 border-slate-800 text-slate-400 hover:text-white"
                          }`}
                        >
                          {count} {isArabic ? "شخص" : "Guests"}
                        </button>
                      ))}
                    </div>

                    <p className="text-[11px] text-slate-400 leading-normal pt-2">
                      {isArabic 
                        ? "تتسع صالة الياقوت ببراعة لـ 100 ضيف مع 12 طاولة دائرية فاخرة، كراسي نابليون المريحة، جناح ملكي خاص، وممر مضيء مرآة."
                        : "Al-Yaqout Hall comfortably accommodates up to 100 guests with 12 circular tables, Napoleon chairs, VIP suite, and mirror walkway."}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* STEP 2: Package Selection */}
          {currentStep === 2 && (
            <motion.div
              key="step-2"
              initial={{ opacity: 0, x: -15 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 15 }}
              transition={{ duration: 0.2 }}
              className="space-y-4"
            >
              <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                <h4 className="font-bold text-sm text-amber-400 flex items-center gap-2">
                  <Utensils className="w-4 h-4" />
                  <span>{isArabic ? "اختر إحدى الباقات الـ 5 الماسية:" : "Select 1 of 5 Diamond Packages:"}</span>
                </h4>
                <span className="text-xs text-slate-400">
                  {isArabic ? "الأسعار موضحة لليوم المختار" : "Prices dynamically updated for your date"}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {OFFERS.map((offer) => {
                  const offerPrice = isWeekend ? offer.priceWeekend : offer.priceMidWeek;
                  const isSelected = selectedOfferId === offer.id;

                  return (
                    <div
                      key={offer.id}
                      onClick={() => setSelectedOfferId(offer.id)}
                      className={`p-4 rounded-3xl border transition duration-200 cursor-pointer relative flex flex-col justify-between space-y-3 ${
                        isSelected
                          ? "bg-slate-950 border-amber-500 ring-2 ring-amber-500/50 shadow-xl"
                          : "bg-slate-950/60 border-slate-800 hover:border-slate-700 hover:bg-slate-950"
                      }`}
                    >
                      {/* Popular / Recommended Tag on Offer 3 */}
                      {offer.id === 3 && (
                        <span className="absolute -top-3 left-4 bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 text-[10px] font-black px-2.5 py-0.5 rounded-full shadow-md font-sans">
                          {isArabic ? "⭐ الأكثر طلباً" : "⭐ Most Popular"}
                        </span>
                      )}

                      <div className="space-y-2">
                        <div className="flex items-start justify-between gap-2">
                          <h5 className="font-extrabold text-sm text-white font-serif">
                            {isArabic ? offer.nameAr : offer.name}
                          </h5>
                          {isSelected && (
                            <CheckCircle2 className="w-5 h-5 text-amber-400 shrink-0" />
                          )}
                        </div>

                        <p className="text-xs text-slate-400 leading-snug">
                          {offer.tagline}
                        </p>

                        <div className="pt-2 border-t border-slate-800/80">
                          <div className="text-xl font-black text-amber-400 font-mono">
                            {offerPrice} <span className="text-xs text-slate-400 font-sans">{isArabic ? "ريال" : "SAR"}</span>
                          </div>
                          <span className="text-[10px] text-slate-500 block">
                            {isWeekend ? (isArabic ? "سعر نهاية الأسبوع" : "Weekend Rate") : (isArabic ? "سعر وسط الأسبوع" : "Midweek Rate")}
                          </span>
                        </div>
                      </div>

                      {/* Package highlights bullet preview */}
                      <ul className="space-y-1.5 pt-2 border-t border-slate-800/60 text-xs text-slate-300">
                        {(isArabic ? offer.featuresAr : offer.features).slice(0, 4).map((feat, fIdx) => (
                          <li key={fIdx} className="flex items-start gap-1.5 text-[11px]">
                            <span className="text-amber-400 font-bold">•</span>
                            <span className="line-clamp-1">{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}

          {/* STEP 3: Add-on Services */}
          {currentStep === 3 && (
            <motion.div
              key="step-3"
              initial={{ opacity: 0, x: -15 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 15 }}
              transition={{ duration: 0.2 }}
              className="space-y-4"
            >
              <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                <h4 className="font-bold text-sm text-amber-400 flex items-center gap-2">
                  <Sparkles className="w-4 h-4" />
                  <span>{isArabic ? "ترقيات وخدمات إضافية حسب رغبتكم:" : "Optional Add-on Enhancements:"}</span>
                </h4>
                <span className="text-xs text-slate-400">
                  {isArabic ? "تضاف قيمتها مباشرة إلى التقرير الإجمالي" : "Cost added directly to total simulation"}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {ADD_ON_SERVICES.map((item) => {
                  const qty = selectedAddOns[item.id] || 0;
                  const Icon = item.icon;

                  return (
                    <div
                      key={item.id}
                      className={`p-4 rounded-3xl border transition duration-150 flex items-center justify-between gap-4 ${
                        qty > 0
                          ? "bg-slate-950 border-amber-500/80 shadow-lg"
                          : "bg-slate-950/60 border-slate-800 hover:border-slate-700"
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <div className={`p-2.5 rounded-2xl shrink-0 ${qty > 0 ? "bg-amber-500 text-slate-950 font-bold" : "bg-slate-900 text-slate-400"}`}>
                          <Icon className="w-5 h-5" />
                        </div>
                        <div className="space-y-1">
                          <h5 className="font-bold text-xs sm:text-sm text-white">
                            {isArabic ? item.nameAr : item.nameEn}
                          </h5>
                          <p className="text-[11px] text-slate-400 leading-tight">
                            {isArabic ? item.descAr : item.descEn}
                          </p>
                          <div className="text-xs font-mono font-bold text-amber-400 pt-1">
                            +{item.price} {isArabic ? "ريال" : "SAR"} <span className="text-[10px] text-slate-500 font-sans">({isArabic ? item.unitAr : item.unitEn})</span>
                          </div>
                        </div>
                      </div>

                      {/* Quantity Incrementor */}
                      <div className="flex items-center gap-2 shrink-0 bg-slate-900 border border-slate-800 rounded-2xl p-1">
                        <button
                          onClick={() => handleAddOnToggle(item.id, -1)}
                          disabled={qty === 0}
                          className="w-7 h-7 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-30 text-white flex items-center justify-center cursor-pointer transition"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-6 text-center font-mono font-bold text-xs text-amber-300">
                          {qty}
                        </span>
                        <button
                          onClick={() => handleAddOnToggle(item.id, 1)}
                          className="w-7 h-7 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black flex items-center justify-center cursor-pointer transition"
                        >
                          <Plus className="w-3.5 h-3.5 stroke-[3]" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}

          {/* STEP 4: Interactive Report & Timeline Schedule */}
          {currentStep === 4 && (
            <motion.div
              key="step-4"
              initial={{ opacity: 0, x: -15 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 15 }}
              transition={{ duration: 0.2 }}
              className="space-y-8"
            >
              {/* Cost Report Summary Table */}
              <div className="bg-slate-950 border border-slate-800 rounded-3xl p-5 sm:p-6 space-y-5">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
                  <div>
                    <h4 className="font-extrabold text-base text-amber-400 font-serif flex items-center gap-2">
                      <FileText className="w-5 h-5 text-amber-400" />
                      <span>{isArabic ? "تقرير التكلفة التفصيلي والوفر المالي" : "Detailed Cost & Savings Breakdown Report"}</span>
                    </h4>
                    <p className="text-xs text-slate-400 mt-0.5">
                      {isArabic ? "تقرير محاكاة حفل قاعة الياقوت الماسية" : "Al-Yaqout Diamond Celebrations Simulation Specs"}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={handleSaveSimulation}
                      className="px-3.5 py-2 bg-slate-900 hover:bg-slate-800 border border-slate-700 text-amber-300 text-xs font-bold rounded-xl transition flex items-center gap-1.5 cursor-pointer"
                    >
                      <Copy className="w-3.5 h-3.5" />
                      <span>{isArabic ? "حفظ التقرير" : "Save Report"}</span>
                    </button>
                    <button
                      onClick={handleSendToWhatsApp}
                      className="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-xl transition flex items-center gap-1.5 shadow-md cursor-pointer"
                    >
                      <MessageSquare className="w-3.5 h-3.5" />
                      <span>{isArabic ? "إرسال بالواتساب" : "WhatsApp"}</span>
                    </button>
                  </div>
                </div>

                {/* Line Items Breakdown */}
                <div className="space-y-3 text-xs sm:text-sm">
                  {/* Base Package Line */}
                  <div className="flex items-center justify-between p-3 rounded-2xl bg-slate-900 border border-slate-800/80">
                    <span className="text-slate-300 font-medium">
                      {isArabic ? currentOffer.nameAr : currentOffer.name}
                      <span className="text-[11px] text-slate-500 block font-normal">
                        {isWeekend ? (isArabic ? "تعريفة نهاية الأسبوع" : "Weekend Rate") : (isArabic ? "تعريفة وسط الأسبوع" : "Midweek Rate")}
                      </span>
                    </span>
                    <span className="font-mono font-bold text-white">
                      {basePrice} {isArabic ? "ريال" : "SAR"}
                    </span>
                  </div>

                  {/* Add-ons line items */}
                  {Object.entries(selectedAddOns).map(([id, qty]) => {
                    const item = ADD_ON_SERVICES.find(s => s.id === id);
                    if (!item) return null;
                    const numQty = Number(qty);
                    return (
                      <div key={id} className="flex items-center justify-between p-3 rounded-2xl bg-slate-900 border border-slate-800/80">
                        <span className="text-slate-300">
                          {isArabic ? item.nameAr : item.nameEn} (x{numQty})
                        </span>
                        <span className="font-mono font-bold text-amber-300">
                          +{item.price * numQty} {isArabic ? "ريال" : "SAR"}
                        </span>
                      </div>
                    );
                  })}

                  {/* Early Booking Discount Line */}
                  {isEarlyBooking && (
                    <div className="flex items-center justify-between p-3 rounded-2xl bg-emerald-950/60 border border-emerald-500/50 text-emerald-300">
                      <span className="font-bold flex items-center gap-1.5">
                        <Gift className="w-4 h-4 text-emerald-400" />
                        <span>{isArabic ? "خصم الحجز المبكر (10% خصم حصري)" : "Early Bird Discount (10% OFF)"}</span>
                      </span>
                      <span className="font-mono font-bold text-emerald-400">
                        -{discountAmount} {isArabic ? "ريال" : "SAR"}
                      </span>
                    </div>
                  )}

                  {/* Final Total Big Card */}
                  <div className="p-5 rounded-3xl bg-gradient-to-r from-amber-500/20 via-blue-950/40 to-slate-900 border border-amber-500/40 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div>
                      <span className="text-xs text-amber-300 font-bold block">
                        {isArabic ? "التكلفة الإجمالية النهائية المتوقعة:" : "Estimated Final Net Total:"}
                      </span>
                      <div className="text-3xl font-black text-amber-400 font-mono mt-1">
                        {finalTotal} <span className="text-sm font-sans text-slate-300">{isArabic ? "ريال سعودي" : "SAR"}</span>
                      </div>
                    </div>

                    <div className="text-right text-xs space-y-1 bg-slate-950/80 border border-slate-800 p-3 rounded-2xl">
                      <div className="text-emerald-400 font-bold">
                        {isArabic ? `العربون المطلوب للتثبيت: ${depositAmount} ريال` : `Deposit to confirm: ${depositAmount} SAR`}
                      </div>
                      <div className="text-slate-400 font-mono">
                        {isArabic ? `المتبقي يوم المناسبة: ${remainingAmount} ريال` : `Remaining on event date: ${remainingAmount} SAR`}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Event Timeline / Schedule Section */}
              <div className="bg-slate-950 border border-slate-800 rounded-3xl p-5 sm:p-6 space-y-5">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
                  <div>
                    <h4 className="font-extrabold text-base text-amber-400 font-serif flex items-center gap-2">
                      <Clock className="w-5 h-5 text-amber-400" />
                      <span>{isArabic ? "الجدول الزمني التقديري لمجريات الحفلة" : "Automated Event Timeline Schedule"}</span>
                    </h4>
                    <p className="text-xs text-slate-400 mt-0.5">
                      {isArabic ? "جدول افتراضي ذكي لمواعيد الاستقبال والزفة والعشاء" : "Customizable schedule for reception, zaffah & dinner"}
                    </p>
                  </div>

                  {/* Time Customizer */}
                  <div className="flex items-center gap-2 bg-slate-900 border border-slate-800 p-2 rounded-2xl text-xs">
                    <span className="text-slate-400">{isArabic ? "وقت بدء استقبال الضيوف:" : "Reception Start:"}</span>
                    <input
                      type="time"
                      value={eventStartTime}
                      onChange={(e) => setEventStartTime(e.target.value)}
                      className="bg-slate-950 border border-slate-700 text-amber-300 font-mono font-bold px-2 py-1 rounded-xl outline-none"
                    />
                  </div>
                </div>

                {/* Timeline Visual Cards */}
                <div className="relative border-r-2 sm:border-r-0 border-amber-500/30 pr-4 sm:pr-0 space-y-4">
                  {eventTimeline.map((item, idx) => {
                    const Icon = item.icon;

                    return (
                      <div
                        key={idx}
                        className={`p-4 rounded-3xl border transition flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 ${
                          item.highlight
                            ? "bg-slate-900 border-amber-500/60 shadow-lg shadow-amber-500/10"
                            : "bg-slate-950/80 border-slate-800"
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <div className={`p-2.5 rounded-2xl shrink-0 ${
                            item.highlight ? "bg-amber-500 text-slate-950 font-bold" : "bg-slate-900 text-slate-400 border border-slate-800"
                          }`}>
                            <Icon className="w-5 h-5" />
                          </div>
                          <div>
                            <h5 className="font-bold text-xs sm:text-sm text-white flex items-center gap-2">
                              <span>{isArabic ? item.titleAr : item.titleEn}</span>
                              {item.highlight && (
                                <span className="bg-amber-500/20 text-amber-300 text-[10px] px-2 py-0.5 rounded-full font-mono">
                                  {isArabic ? "مرحلة رئيسية" : "Key Peak"}
                                </span>
                              )}
                            </h5>
                            <p className="text-[11px] text-slate-400 leading-normal mt-0.5">
                              {isArabic ? item.descAr : item.descEn}
                            </p>
                          </div>
                        </div>

                        <div className="shrink-0 font-mono text-xs font-black bg-slate-900 border border-slate-800 text-amber-400 px-3 py-1.5 rounded-xl self-end sm:self-center">
                          ⏰ {item.time}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Footer Navigation Bar */}
      <div className="bg-slate-950 border-t border-slate-800 p-4 sm:p-5 flex items-center justify-between">
        <button
          onClick={() => setCurrentStep((prev) => Math.max(1, prev - 1))}
          disabled={currentStep === 1}
          className="px-4 py-2.5 rounded-2xl bg-slate-900 hover:bg-slate-800 disabled:opacity-30 border border-slate-800 text-slate-300 text-xs font-bold transition flex items-center gap-1.5 cursor-pointer"
        >
          <ChevronRight className={`w-4 h-4 ${isArabic ? "" : "rotate-180"}`} />
          <span>{isArabic ? "السابق" : "Previous"}</span>
        </button>

        <div className="flex items-center gap-2">
          {currentStep < 4 ? (
            <button
              onClick={() => setCurrentStep((prev) => Math.min(4, prev + 1))}
              className="px-5 py-2.5 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-black text-xs transition flex items-center gap-1.5 shadow-md cursor-pointer"
            >
              <span>{isArabic ? "التالي: اختيار التقرير" : "Next Step"}</span>
              <ChevronLeft className={`w-4 h-4 ${isArabic ? "" : "rotate-180"}`} />
            </button>
          ) : (
            <button
              onClick={handleSendToWhatsApp}
              className="px-5 py-2.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-slate-950 font-black text-xs transition flex items-center gap-1.5 shadow-md cursor-pointer"
            >
              <MessageSquare className="w-4 h-4" />
              <span>{isArabic ? "تأكيد الحجز عبر الواتساب" : "Confirm Booking on WhatsApp"}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
