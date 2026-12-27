import React, { useState } from "react";
import { 
  HelpCircle, 
  ChevronDown, 
  Search, 
  Users, 
  CreditCard, 
  FileText, 
  Sparkles, 
  Phone, 
  ShieldCheck, 
  MessageSquare,
  CheckCircle2,
  Utensils,
  Clock,
  Music,
  MapPin
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface FAQSectionProps {
  isArabic: boolean;
  onNavigateToAI?: () => void;
  onNavigateToCalc?: () => void;
}

interface FAQItem {
  id: string;
  category: "booking" | "capacity" | "policies" | "services";
  questionAr: string;
  questionEn: string;
  answerAr: string;
  answerEn: string;
  icon?: any;
}

const FAQ_DATA: FAQItem[] = [
  {
    id: "capacity-1",
    category: "capacity",
    questionAr: "كم هي السعة الاستيعابية القصوى لقاعة الياقوت؟",
    questionEn: "What is the maximum capacity of Al-Yaqout Hall & Resort?",
    answerAr: "تتسع القاعة الرئيسية لما بين 60 إلى 150 شخصاً بشكل مريح جداً في الصالة الداخلية المجهزة بالطاولات والكراسي الملكية. كما تتوفر مساحات خارجية حديقة وجلسات استراحة إضافية مناسبة للتجمعات الكبيرة وحفلات العشاء.",
    answerEn: "The main hall comfortably accommodates 60 to 150 guests with royal tables and seating layouts. Additional outdoor garden and lounge spaces are also available for larger gatherings and outdoor dinners.",
    icon: Users
  },
  {
    id: "booking-1",
    category: "booking",
    questionAr: "ما هي طريقة حجز القاعة وتأكيد التاريخ؟",
    questionEn: "How do I book the venue and secure my date?",
    answerAr: "يمكنك معاينة التواريخ المتاحة عبر حاسبة الأسعار والتقويم التفاعلي بالموقع، ثم دفع مبلغ عربون حجز لتثبيت تاريخ مناسبتكم. يتم توثيق العقد رسمياً برقم حجز معتمد.",
    answerEn: "You can check date availability using our interactive Calendar & Pricing Calculator on the website, then pay a deposit to secure your date. A formal contract is issued with your booking reference.",
    icon: CreditCard
  },
  {
    id: "booking-2",
    category: "booking",
    questionAr: "ما الفرق بين أسعار وسط الأسبوع وعطلة نهاية الأسبوع؟",
    questionEn: "What is the difference between Mid-week and Weekend rates?",
    answerAr: "حجوزات وسط الأسبوع (من الأحد إلى الأربعاء) تحظى بتخفيض خاص يصل إلى 10% إلى 15% على إجمالي العرض مقارنة بحجوزات أيام الذروة (الخميس والجمعة والسبت).",
    answerEn: "Mid-week bookings (Sunday through Wednesday) receive an early bird discount of 10% to 15% compared to peak weekend slots (Thursday, Friday, and Saturday).",
    icon: Clock
  },
  {
    id: "services-1",
    category: "services",
    questionAr: "هل تشمل الباقات المشروبات والضيافة والصبابات؟",
    questionEn: "Do packages include beverages, hospitality, and female service staff?",
    answerAr: "نعم! تشمل باقاتنا الماسية صبابات ومباشرات بزي موحد أنيق مع تقديم الشاي والقهوة السعودية الفاخرة والعصائر الطازجة والماء والمشروبات الغازية طوال فترة الحفل.",
    answerEn: "Yes! Our royal packages include professional female service staff in elegant uniforms offering premium Saudi coffee, tea, fresh juices, water, and soft drinks throughout the event.",
    icon: Utensils
  },
  {
    id: "services-2",
    category: "services",
    questionAr: "هل يتوفر بوفيه مفتوح ومعتمد من مطاعم فاخرة؟",
    questionEn: "Is an open buffet included with verified catering partners?",
    answerAr: "بالتأكيد، باقاتنا المتميزة توفر بوفيه مفتوح طوله يصل إلى 5 أمتار يشتمل على المقبلات الشامية والشرقية، الأطباق الرئيسية الفاخرة، والحلويات والفاكهة الطازجة مع سخانات ستانلس ستيل راقية.",
    answerEn: "Absolutely! Our top packages feature an extended 5-meter open buffet with Levantine and Eastern appetizers, gourmet main courses, desserts, and fresh fruits presented in premium stainless steel chafing dishes.",
    icon: Utensils
  },
  {
    id: "policies-1",
    category: "policies",
    questionAr: "ما هي سياسة إلغاء الحجز أو تغيير التاريخ؟",
    questionEn: "What is the policy regarding booking cancellation or date modification?",
    answerAr: "يمكن تعديل تاريخ الحجز مجاناً قبل الموعد بـ 14 يوماً على الأقل بشرط توفر التاريخ الجديد. وفي حال الإلغاء، ينظم العقد الموحد الشروط والإعادة حسب المهلة الزمنية المتبقية.",
    answerEn: "Dates can be modified free of charge at least 14 days prior to the event subject to date availability. Cancellations are governed by standard terms outlined in your formal invoice.",
    icon: ShieldCheck
  },
  {
    id: "services-3",
    category: "services",
    questionAr: "هل تتوفر أجهزة ليزر ودخان ومؤثرات ضوئية للممر والمسرح؟",
    questionEn: "Are lighting, lasers, and fog machines available for the stage & runway?",
    answerAr: "نعم، القاعة مزودة بنظام إضاءات مسرح تفاعلي دي جي، جهاز بخار وضباب كشاف الزفة الخاص بالعروس، وممر مرايا مضيء ممتد يُضفي طابعاً أسطورياً على الزفة.",
    answerEn: "Yes, the hall is equipped with an interactive stage lighting setup, heavy fog machine, bridal procession spotlight, and an illuminated mirror walkway that elevates the grand entrance.",
    icon: Music
  },
  {
    id: "policies-2",
    category: "policies",
    questionAr: "ما هي ساعات العمل واستخدام القاعة في ليلة المناسبة؟",
    questionEn: "What are the standard hours of operation for event nights?",
    answerAr: "تبدأ فترة الحجز القياسية من الساعة 8:00 مساءً وحتى الساعة 3:00 صباحاً (7 ساعات كاملة). ويمكن طلب ساعات إضافية مسبقاً بالتنسيق مع إدارة القاعة.",
    answerEn: "Standard event access runs from 8:00 PM to 3:00 AM (7 full hours). Extra hours can be arranged in advance through management.",
    icon: Clock
  },
  {
    id: "capacity-2",
    category: "capacity",
    questionAr: "هل القاعة مجهزة بمواقف سيارات خاصة ومريحة للضيوف؟",
    questionEn: "Does the venue provide private, convenient guest parking?",
    answerAr: "نعم، تقع القاعة في موقع هادئ بشارع واسع بأبحر الشمالية وتتوفر مواقف خارجية مخصصة تتسع لعدد كبير من سيارات الضيوف بمرونة وسهولة وصول.",
    answerEn: "Yes, located on a quiet spacious street in North Obhur, the venue offers ample dedicated outdoor parking spaces with effortless access for all your guests.",
    icon: MapPin
  }
];

export default function FAQSection({ isArabic, onNavigateToAI, onNavigateToCalc }: FAQSectionProps) {
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [expandedId, setExpandedId] = useState<string | null>("capacity-1");

  const categories = [
    { id: "all", nameAr: "الكل", nameEn: "All Questions", icon: HelpCircle },
    { id: "booking", nameAr: "الحجز والأسعار", nameEn: "Booking & Pricing", icon: CreditCard },
    { id: "capacity", nameAr: "السعة والمساحات", nameEn: "Capacity & Layout", icon: Users },
    { id: "services", nameAr: "الضيافة والخدمات", nameEn: "Services & Catering", icon: Utensils },
    { id: "policies", nameAr: "الشروط والسياسات", nameEn: "Policies & Terms", icon: ShieldCheck }
  ];

  const filteredFAQs = FAQ_DATA.filter((faq) => {
    const matchesCategory = selectedCategory === "all" || faq.category === selectedCategory;
    const query = searchTerm.toLowerCase().trim();
    if (!query) return matchesCategory;

    const matchAr = faq.questionAr.toLowerCase().includes(query) || faq.answerAr.toLowerCase().includes(query);
    const matchEn = faq.questionEn.toLowerCase().includes(query) || faq.answerEn.toLowerCase().includes(query);

    return matchesCategory && (matchAr || matchEn);
  });

  const toggleExpand = (id: string) => {
    setExpandedId(prev => (prev === id ? null : id));
  };

  return (
    <section id="faq-section" className="py-8 bg-slate-50/50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center space-y-3 mb-8" style={{ direction: isArabic ? "rtl" : "ltr" }}>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100/80 border border-blue-200 text-blue-800 text-xs font-bold font-mono">
            <HelpCircle className="w-3.5 h-3.5 text-blue-600" />
            <span>{isArabic ? "الأسئلة الشائعة والإجابات الشاملة" : "FREQUENTLY ASKED QUESTIONS"}</span>
          </div>

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold font-serif text-slate-900 leading-tight">
            {isArabic ? "كل ما تود معرفته عن حجز القاعة والخدمات" : "Everything You Need to Know About Al-Yaqout"}
          </h2>

          <p className="text-xs sm:text-sm text-slate-600 max-w-2xl mx-auto leading-relaxed">
            {isArabic
              ? "إجابات شفافة ودقيقة حول سعة القاعة، بوفيهات الضيافة، تواريخ التوفر، سياسة العربون والتجهيزات الضوئية والصوتية."
              : "Transparent, accurate answers regarding venue capacity, catering options, booking policies, lighting FX, and event amenities."}
          </p>
        </div>

        {/* Search Input Bar */}
        <div className="max-w-xl mx-auto mb-6 relative">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder={isArabic ? "ابحث عن سؤالك هنا (مثال: العربون، سعة القاعة، البوفيه)..." : "Search questions (e.g., deposit, capacity, buffet)..."}
            className="w-full bg-white border border-slate-300 text-slate-800 text-xs sm:text-sm rounded-2xl p-3.5 pl-10 pr-10 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition shadow-sm"
            style={{ direction: isArabic ? "rtl" : "ltr" }}
          />
          <Search className={`w-4 h-4 text-slate-400 absolute top-1/2 -translate-y-1/2 ${isArabic ? "left-3.5" : "right-3.5"}`} />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm("")}
              className={`text-xs text-slate-400 hover:text-slate-600 absolute top-1/2 -translate-y-1/2 font-bold ${isArabic ? "right-3.5" : "left-3.5"}`}
            >
              ✕
            </button>
          )}
        </div>

        {/* Category Filters Pill Buttons */}
        <div className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto no-scrollbar py-1 px-1 touch-pan-x whitespace-nowrap w-full scroll-smooth mb-8">
          {categories.map((cat) => {
            const IconComp = cat.icon;
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`shrink-0 whitespace-nowrap px-3.5 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer shadow-2xs ${
                  isSelected
                    ? "bg-blue-600 text-white shadow-md shadow-blue-600/20"
                    : "bg-white hover:bg-slate-100 text-slate-700 border border-slate-200"
                }`}
              >
                <IconComp className={`w-3.5 h-3.5 ${isSelected ? "text-white" : "text-blue-600"}`} />
                <span>{isArabic ? cat.nameAr : cat.nameEn}</span>
              </button>
            );
          })}
        </div>

        {/* Accordion FAQ List */}
        <div className="space-y-3" style={{ direction: isArabic ? "rtl" : "ltr" }}>
          {filteredFAQs.length === 0 ? (
            <div className="p-8 text-center bg-white rounded-2xl border border-slate-200 space-y-3">
              <HelpCircle className="w-8 h-8 text-slate-300 mx-auto animate-bounce" />
              <p className="text-sm font-bold text-slate-700">
                {isArabic ? "لم نجد نتائج مطابقة لمصطلح البحث." : "No questions found matching your search term."}
              </p>
              <button
                onClick={() => setSearchTerm("")}
                className="px-4 py-2 bg-blue-50 text-blue-600 font-bold text-xs rounded-xl hover:bg-blue-100 transition"
              >
                {isArabic ? "إعادة إظهار كل الأسئلة" : "Reset Search Filter"}
              </button>
            </div>
          ) : (
            filteredFAQs.map((faq) => {
              const isExpanded = expandedId === faq.id;
              const IconComp = faq.icon || HelpCircle;

              return (
                <div
                  key={faq.id}
                  className={`border rounded-2xl transition-all duration-200 overflow-hidden ${
                    isExpanded
                      ? "bg-white border-blue-300 shadow-md ring-1 ring-blue-200"
                      : "bg-white hover:bg-slate-50/80 border-slate-200/80 shadow-2xs"
                  }`}
                >
                  {/* Accordion Header / Question Button */}
                  <button
                    onClick={() => toggleExpand(faq.id)}
                    className="w-full p-4 sm:p-5 flex items-center justify-between gap-4 text-right cursor-pointer select-none"
                    aria-expanded={isExpanded}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-xl shrink-0 transition-colors ${isExpanded ? "bg-blue-600 text-white" : "bg-blue-50 text-blue-600"}`}>
                        <IconComp className="w-4 h-4" />
                      </div>
                      <span className="text-xs sm:text-sm font-extrabold text-slate-900 leading-snug">
                        {isArabic ? faq.questionAr : faq.questionEn}
                      </span>
                    </div>

                    <div className={`p-1.5 rounded-full transition-transform duration-200 shrink-0 ${isExpanded ? "bg-blue-50 text-blue-600 rotate-180" : "text-slate-400"}`}>
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </button>

                  {/* Accordion Body / Answer Content */}
                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 bg-slate-50/50 flex items-start gap-3">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                          <p className="font-medium text-slate-700">
                            {isArabic ? faq.answerAr : faq.answerEn}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })
          )}
        </div>

        {/* Bottom CTA Card */}
        <div className="mt-10 bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 p-6 sm:p-8 rounded-3xl text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6" style={{ direction: isArabic ? "rtl" : "ltr" }}>
          <div className="space-y-2 text-center md:text-right">
            <span className="text-[10px] text-amber-300 font-mono font-bold uppercase tracking-wider flex items-center justify-center md:justify-start gap-1">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>{isArabic ? "هل لديك أسئلة أخرى خاصة بمناسبتك؟" : "STILL HAVE SPECIFIC QUESTIONS?"}</span>
            </span>
            <h3 className="text-lg sm:text-xl font-bold font-serif text-white">
              {isArabic ? "مساعدنا الذكي ياقوت متاح 24 ساعة للرد الفوري!" : "Ask Yaqout AI Assistant or Estimate Your Costs"}
            </h3>
            <p className="text-xs text-slate-300 max-w-lg">
              {isArabic
                ? "يمكنك الاستفسار فوراً عن المنيو المتاح، خطط أعداد الكراسي أو حساب تكلفة حفلكم الشاملة في ثوانٍ."
                : "Ask anything about menus, seat configurations, or generate a custom pricing breakdown instantly."}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
            {onNavigateToAI && (
              <button
                onClick={onNavigateToAI}
                className="py-3 px-5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 font-black text-xs rounded-xl shadow-lg transition active:scale-95 flex items-center gap-2 cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-slate-950 animate-pulse" />
                <span>{isArabic ? "تحدث مع المساعد الذكي" : "Ask AI Planner"}</span>
              </button>
            )}

            {onNavigateToCalc && (
              <button
                onClick={onNavigateToCalc}
                className="py-3 px-5 bg-white/10 hover:bg-white/20 text-white border border-white/20 font-extrabold text-xs rounded-xl transition active:scale-95 flex items-center gap-2 cursor-pointer"
              >
                <MessageSquare className="w-4 h-4 text-blue-300" />
                <span>{isArabic ? "احسب تكلفة حفلكم" : "Price Calculator"}</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
