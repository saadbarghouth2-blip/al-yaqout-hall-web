import React, { useState, useEffect } from "react";
import { 
 Search, 
 Sparkles, 
 ChevronDown, 
 HelpCircle, 
 Send, 
 MapPin, 
 Calendar, 
 ShieldCheck, 
 Clock, 
 Utensils, 
 Coffee, 
 User, 
 MessageSquare,
 CheckCircle,
 X
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface FAQItem {
 id: string;
 category: "parking" | "policies" | "amenities";
 qAr: string;
 qEn: string;
 aAr: string;
 aEn: string;
 icon: any;
}

export default function SmartFAQ({ isArabic }: { isArabic: boolean }) {
 const defaultFaqs: FAQItem[] = [
 {
 id: "capacity",
 category: "amenities",
 icon: User,
 qAr: "كم تبلغ الطاقة الاستيعابية القصوى لقاعة الياقوت؟",
 qEn: "What is the maximum guest capacity of Al-Yaqout Hall?",
 aAr: "تتسع القاعة بشكل مالي ومريح جداً من 50 إلى 80 شخصاً كحد أقصى، وهي مصممة خصيصاً للمناسبات الراقية والمتوسطة مثل حفلات التخرج، ملكة، خطوبة، ومناسبات عائلية حميمة.",
 aEn: "The hall accommodates between 50 to 80 guests comfortably. It is custom-designed for premium boutique events such as graduations, engagements, and private family celebrations."
 },
 {
 id: "parking-spaces",
 category: "parking",
 icon: MapPin,
 qAr: "هل تتوفر مواقف سيارات خاصة ومحمية لضيوف القاعة؟",
 qEn: "Are there private and secure parking spaces for guests?",
 aAr: "نعم بكل تأكيد. توفر القاعة مواقف سيارات خاصة واسعة وآمنة تتسع لأكثر من 40 سيارة مباشرة أمام الفيلا والقاعة مع حراسة أمنية مستمرة طوال فترة المناسبة لضمان راحة وتسهيل دخول ضيوفكم الكرام.",
 aEn: "Yes, absolutely. The venue features a spacious, secure, and private parking zone accommodating over 40 vehicles directly in front of the villa and hall, monitored by security personnel throughout your event."
 },
 {
 id: "access-route",
 category: "parking",
 icon: MapPin,
 qAr: "كيف يمكن للضيوف الوصول للقاعة؟ وهل هي قريبة من شارع الملك سعود؟",
 qEn: "How do guests access the venue, and is it close to King Saud Road?",
 aAr: "تقع القاعة في موقع استراتيجي ممتاز في أبحر الشمالية بجدة، مباشرة خلف محطة بترومين على طريق الملك سعود الشهير. يسهل الوصول إليها للغاية عبر الطرق الرئيسية بجدة، ويمكنكم الضغط على زر 'افتح في خرائط جوجل' في قسم الموقع للحصول على توجيهات دقيقة للغاية.",
 aEn: "The venue is strategically located in North Obhur, Jeddah, right behind the Petromin station on King Saud Road. It is highly accessible via major avenues, and you can instantly get turn-by-turn driving directions by clicking the 'Open Google Maps' button in our location section."
 },
 {
 id: "cancellation",
 category: "policies",
 icon: ShieldCheck,
 qAr: "ما هي سياسة الإلغاء واسترداد العربون؟",
 qEn: "What is the cancellation and deposit refund policy?",
 aAr: "نحرص على المرونة الكاملة لعملائنا؛ في حال إلغاء الحجز قبل تاريخ المناسبة بـ 30 يوماً على الأقل، يتم استرداد العربون كاملاً. وفي حال الإلغاء بين 14 و 29 يوماً، يتم الاحتفاظ بـ 50% من العربون، أما الإلغاء في أقل من 14 يوماً فيتعذر استرداد العربون نظراً لحجز وتجهيز المستلزمات الطازجة والكوادر الخاصة بمناسبتكم.",
 aEn: "We value flexibility. If you cancel your reservation at least 30 days prior to the event date, you will receive a 100% full deposit refund. Cancellations made between 14 and 29 days ahead retain 50% of the deposit, while cancellations within less than 14 days are non-refundable as fresh supplies, catering orders, and staff are already booked and locked in for you."
 },
 {
 id: "modify-date",
 category: "policies",
 icon: Calendar,
 qAr: "هل يمكنني تعديل تاريخ المناسبة بعد تأكيده؟ وما هي الشروط؟",
 qEn: "Can I modify my event date after confirmation? What are the conditions?",
 aAr: "نعم، نتيح لك تعديل تاريخ المناسبة مجاناً وبكل مرونة لمرة واحدة، بشرط إبلاغنا وتأكيد الموعد الجديد قبل التاريخ القديم بـ 14 يوماً على الأقل، شريطة توفر التاريخ الجديد في جدول الحجوزات المتاح في صفحة التقويم.",
 aEn: "Yes, we offer the flexibility to change your event date free of charge once, provided you notify us at least 14 days before your original scheduled date, and subject to the availability of the newly requested date in our booking calendar."
 },
 {
 id: "deposit-amount",
 category: "policies",
 icon: Clock,
 qAr: "كم يبلغ مبلغ العربون المطلوب لتأكيد حجز ليلتي الكبرى؟",
 qEn: "How much deposit is required to lock in and confirm my date?",
 aAr: "لتثبيت حجز التاريخ المطلوب بصفة نهائية في نظامنا، يُطلب دفع عربون تأكيدي بنسبة 30% من إجمالي قيمة الباقة المختارة، ويتم سداد المبلغ المتبقي بالكامل قبل موعد المناسبة بـ 7 أيام كحد أقصى لتمكين فريق المطبخ والخدمة من التجهيز المكتمل.",
 aEn: "To officially secure your desired date in our booking system, a confirmation deposit of 30% of the total package value is required. The remaining balance must be fully cleared at least 7 days prior to your scheduled event day."
 },
 {
 id: "cooling-ac",
 category: "amenities",
 icon: ShieldCheck,
 qAr: "هل تتوفر مكيفات هواء ممتازة وتغطي كامل القاعة بكفاءة في الصيف؟",
 qEn: "Are the air conditioning systems high-performing and efficient for hot days?",
 aAr: "نعم، القاعة مجهزة بنظام تكييف مركزي متكامل عالي الكفاءة ومصمم خصيصاً ليناسب الأجواء الصيفية بجدة، مما يضمن تبريداً مستقراً ومثالياً لجميع المدعوين وفي جميع أركان القاعة والممشى والمدخل.",
 aEn: "Yes, the hall is fully equipped with an advanced high-capacity central air conditioning system customized to handle Jeddah's peak summer climate, ensuring comfortable, refreshing, and evenly distributed cooling across all corners of the venue."
 },
 {
 id: "bridal-suite",
 category: "amenities",
 icon: Sparkles,
 qAr: "هل يتوفر جناح خاص ومنفصل للعروس أو صاحبة المناسبة للتجهيز؟",
 qEn: "Is there a private, dedicated suite for the bride or host to prepare?",
 aAr: "بكل تأكيد. تتوفر في الفيلا الملاصقة للقاعة غرفة ملكية فاخرة وخاصة بالعروس أو صاحبة المناسبة، مجهزة بمرآة إضاءة كاملة، تكييف مستقل، ومقاعد مريحة لتستعد بكل هدوء وخصوصية تامة مع كادر التجميل الخاص بها قبل بدء الزفة.",
 aEn: "Absolutely. The adjacent villa features a luxurious, private royal bridal suite equipped with professional makeup vanities, full-length mirrors, independent cooling controls, and plush seating, allowing the bride or host to prepare in peace and ultimate comfort."
 },
 {
 id: "backup-generator",
 category: "amenities",
 icon: ShieldCheck,
 qAr: "هل توجد مولدات كهربائية احتياطية لضمان عدم انقطاع التيار والدي جي؟",
 qEn: "Are there backup power generators to ensure uninterrupted electricity?",
 aAr: "نعم، قاعة الياقوت مجهزة بمولدات طاقة كهربائية احتياطية ذات قدرة عالية تعمل تلقائياً وخلال ثوانٍ معدودة في حال حدوث أي انقطاع طارئ في الشبكة العامة، لضمان استمرار الإضاءة، الدي جي، والتكييف دون أي مقاطعة لليلتكم السعيدة.",
 aEn: "Yes, Al-Yaqout Hall is equipped with heavy-duty backup industrial power generators that trigger automatically within seconds in the event of any public grid failure, guaranteeing that your lighting, DJ audio, and air conditioning continue seamlessly."
 },
 {
 id: "buffet-fresh",
 category: "amenities",
 icon: Utensils,
 qAr: "هل بوفيه الياقوت الماسي يتم طهيه في نفس اليوم؟ وما هي الأصناف الأساسية؟",
 qEn: "Is the Diamond Buffet prepared fresh on the event day and what are the main options?",
 aAr: "نعم بكل تأكيد! بوفيه الياقوت الماسي يُعد طازجاً يوم المناسبة بأيدي طهاة محترفين، ويشمل مشويات ساخنة على الفحم، مقبلات شامية متميزة، أطباقاً رئيسية فخمة، تورتة مخصصة من عدة أدوار، ونافورة الشوكولاتة البلجيكية الفاخرة.",
 aEn: "Absolutely! Our open buffet is prepared fresh on the event day by master chefs. It features hot grills, premium Levantine appetizers, majestic main dishes, a custom multi-tier cake, and a Belgian chocolate fountain."
 },
 {
 id: "provided-staff",
 category: "amenities",
 icon: Coffee,
 qAr: "ما هي الكوادر والخدمات التنظيمية المشمولة في الباقات؟",
 qEn: "What service staff and coordination services are included in the packages?",
 aAr: "تشمل جميع باقاتنا كادراً متكاملاً من المحترفين: مشرفة عامة لإدارة الحفلة وتوجيه الفقرات، مباشرات لتقديم القهوة والشاي والضيافة طوال الليل، حارسة أمن لحفظ الخصوصية عند البوابة النسائية، ومسؤولة عبايات مخصصة، لتقديم تجربة خدمة فندقية تليق بضيوفكم.",
 aEn: "Every package includes a comprehensive team of professionals: a female coordinator/supervisor to manage the timeline, professional female servers for non-stop tea & coffee hospitality, a female gate security guard to maintain strict privacy, and a dedicated cloakroom assistant."
 },
 {
 id: "midweek-pricing",
 category: "policies",
 icon: Clock,
 qAr: "هل تختلف أسعار الحجز بين أيام الأسبوع وعطلة نهاية الأسبوع (الويك إند)؟",
 qEn: "Do prices differ between weekdays and weekend dates?",
 aAr: "نعم، نوفر أسعاراً مخفضة وعروضاً خاصة استثنائية لحجوزات منتصف الأسبوع (من الأحد إلى الأربعاء) مع الحفاظ على كامل جودة الخدمات والبوفيه الماسي، بينما تخضع حجوزات الخميس والجمعة والسبت والأسعار الموسمية للباقات الأساسية.",
 aEn: "Yes, we offer special discounted rates and promotional packages for mid-week bookings (Sunday through Wednesday) while maintaining full service quality and Diamond buffet standards, whereas weekends and peak seasons follow standard package tiers."
 },
 {
 id: "photography-studio",
 category: "amenities",
 icon: Sparkles,
 qAr: "هل يُسمح بإدخال مصورة خارجية أو استوديو تصوير خاص بنا؟",
 qEn: "Can we bring our own external female photographer or video studio?",
 aAr: "نعم بالتأكيد، يُسمح بإدخال فريق التصوير الخاص بكم. كما توفر القاعة إضاءات مسرحية خاصة، خلفيات تصوير أنيقة، وممر الكريستال المضيء لتسهيل مهمة فريق التصوير والتقاط أرقى اللقطات التذكارية لليلتكم.",
 aEn: "Yes absolutely, you are fully welcome to bring your preferred photography and video crew. We also provide professional stage lighting, elegant photo backdrops, and an illuminated crystal runway to help capture stunning memory shots."
 },
 {
 id: "dj-sound-lighting",
 category: "amenities",
 icon: Sparkles,
 qAr: "ما هي تجهيزات الصوت والدي جي والإضاءة المسرحية المتوفرة للقاعة؟",
 qEn: "What sound, DJ system, and theatrical lighting equipment are provided?",
 aAr: "القاعة مجهزة بنظام صوتي سينمائي عالي النقاوة، سماعات محيطية موزعة، أجهزة إضاءة ليزر ومتحركة (Moving Heads)، كشاف العروس (Spotlight)، ومؤثرات البخار والشرر البارد مع مشرفة صوت متخصصة لتشغيل زفتكم بانتظام.",
 aEn: "The hall features a high-fidelity cinematic sound system, distributed ambient speakers, moving head laser lights, a dedicated bridal spotlight, and cold spark / fog smoke effects controlled by a professional sound technician."
 },
 {
 id: "outside-catering-sweets",
 category: "amenities",
 icon: Utensils,
 qAr: "هل يمكننا جلب حلى خارجي أو تقديمات وموالح خاصة بنا من الخارج؟",
 qEn: "Can we bring our own external sweets, chocolates, or savory pastries?",
 aAr: "نعم بالتأكيد! نرحب بجميع تقديماتكم الخاصة، حلى القهوة، والموالح الخارجية. ويتولى فريق المباشرات النسائي بالياقوت ترتيبها في أواني صوانٍ فاخرة وتقديمها لضيوفكم الكرام طوال السهرة بأسلوب راقٍ.",
 aEn: "Yes of course! You are welcome to bring external sweets, coffee treats, and savory items. Our female service staff will gracefully present them on luxury hospitality trays to your guests throughout the night."
 },
 {
 id: "mens-section-villa",
 category: "amenities",
 icon: User,
 qAr: "هل توفر القاعة مجلساً مخصصاً للرجال مستقل عن القسم النسائي؟",
 qEn: "Is there a dedicated men's lounge separate from the women's hall?",
 aAr: "نعم، تضم استراحة وفيلا الياقوت مجلساً فاخراً ومستقلاً تماماً للرجال مجهزاً بالكامل بالتكييف الشديد، الشاشات، ودورة مياه خاصة مع مدخل خارجي منفصل لضمان الخصوصية التامة للطرفين.",
 aEn: "Yes, the adjacent Al-Yaqout villa features an independent, VIP men's lounge equipped with powerful cooling, digital screens, and private restrooms, complete with its own dedicated exterior entrance for total privacy."
 },
 {
 id: "checkin-setup-time",
 category: "policies",
 icon: Clock,
 qAr: "متى يحق لنا دخول الفيلا والقاعة للبدء بالتجهيز قبل موعد الحفل؟",
 qEn: "When can we access the villa and hall for early setup before the event?",
 aAr: "يُتاح للمستأجر وفريق التجهيز (المصممة، المصورة، وكادر التجميل) دخول الفيلا والجناح الملكي والقاعة من الساعة 4:00 عصراً يوم المناسبة للتجهيز المبكر والراحة، وتستمر المناسبة حتى الساعة 3:00 صباحاً.",
 aEn: "Clients and their preparation crew (makeup artists, photographers, decorators) can access the villa, bridal suite, and hall starting from 4:00 PM on the event day for comfortable setup. Events run up to 3:00 AM."
 },
 {
 id: "beverages-hospitality",
 category: "amenities",
 icon: Coffee,
 qAr: "ما هي المشروبات والضيافة الساخنة والباردة المشمولة في الباقات؟",
 qEn: "What beverages and hot/cold drinks are included in the hospitality packages?",
 aAr: "تشمل جميع الباقات ضيافة مفتوحة وغير محدودة طوال الليل: القهوة العربية الأصيلة بالهيل والزعفران، الشاي الأحمر والشاي بالنعناع والميرمية، والمياه المعدنية الباردة، ويتم تقديمها عبر مباشرات بزي موحد أنيق.",
 aEn: "All packages include unlimited hot & cold drinks all night: authentic Arabic coffee with cardamom & saffron, red & mint tea, herbal infusions, and chilled bottled mineral water, served continuously by uniformed staff."
 },
 {
 id: "led-screens",
 category: "amenities",
 icon: Sparkles,
 qAr: "هل تتوفر شاشات عرض ذكية لعرض زفة العروس أو الذكريات المصورة؟",
 qEn: "Are there smart displays or projector screens for bridal slide shows?",
 aAr: "نعم، القاعة مجهزة بشاشة عرض سمارت كبيرة عالية الدقة (Full HD LED) مزودة بمنافذ HDMI وتوصيل لاسلكي لعرض الفيديوهات التذكارية، صور العروسين، أو العروض التقديمية بكل يسر وسهولة.",
 aEn: "Yes, the hall is equipped with a large high-definition smart LED display featuring HDMI and wireless connections for slideshows, memory clips, or custom video entrances."
 },
 {
 id: "kosha-decor-flexibility",
 category: "amenities",
 icon: Sparkles,
 qAr: "هل الباقات تشمل الكوشة الملكية والممر أم يمكننا إحضار مصمم ديكور خاص؟",
 qEn: "Do packages include the Kosha stage decor or can we hire an outside designer?",
 aAr: "تشمل الباقات كوشة ملكية فاخرة وممر الكريستال المضيء وتنسيق ورد الطاولات جاهزاً. وإذا رغبتم بإحضار مصمم ديكور خارجي لتنفيذ تصميم خاص، نرحب به ونسهل دخوله للتنفيذ قبل الحفل بوقت كافٍ.",
 aEn: "Packages include a majestic Kosha stage, illuminated crystal runway, and table flower arrangements. If you prefer your own external decor designer, we facilitate their early access for custom installation."
 }
 ];

 const [faqsList, setFaqsList] = useState<FAQItem[]>(() => {
 const saved = localStorage.getItem("alyoqut_faqs");
 return saved ? JSON.parse(saved) : defaultFaqs;
 });

 useEffect(() => {
 const handleStorageChange = () => {
 const saved = localStorage.getItem("alyoqut_faqs");
 if (saved) setFaqsList(JSON.parse(saved));
 };
 window.addEventListener("storage", handleStorageChange);
 return () => window.removeEventListener("storage", handleStorageChange);
 }, []);

 const [searchQuery, setSearchQuery] = useState("");
 const [selectedCategory, setSelectedCategory] = useState<"all" | "parking" | "policies" | "amenities">("all");
 const [activeFaq, setActiveFaq] = useState<string | null>(null);
 
 // Smart Guest Assistant Console State
 const [customQuestion, setCustomQuestion] = useState("");
 const [assistantResponse, setAssistantResponse] = useState<{ textAr: string; textEn: string; sourceFaq?: string } | null>(null);
 const [isTyping, setIsTyping] = useState(false);

 const faqs = faqsList;

 // Filter FAQs based on query and category
 const filteredFaqs = faqs.filter(item => {
 const matchesCategory = selectedCategory === "all" || item.category === selectedCategory;
 const textToSearch = `${item.qAr} ${item.qEn} ${item.aAr} ${item.aEn}`.toLowerCase();
 const matchesSearch = textToSearch.includes(searchQuery.toLowerCase());
 return matchesCategory && matchesSearch;
 });

 // Dynamic Auto-Answer Query Resolver
 const handleAskAssistant = (questionText: string) => {
 if (!questionText.trim()) return;
 setIsTyping(true);
 setAssistantResponse(null);

 // Analyze query keywords
 const lowerQuery = questionText.toLowerCase();
 
 setTimeout(() => {
 let matchedFaq: FAQItem | undefined;

 // 1. Check for explicit keyword triggers
 if (lowerQuery.includes("مواقف") || lowerQuery.includes("سيار") || lowerQuery.includes("موقف") || lowerQuery.includes("parking") || lowerQuery.includes("car") || lowerQuery.includes("valet") || lowerQuery.includes("ركن")) {
 matchedFaq = faqs.find(f => f.id === "parking-spaces");
 } else if (lowerQuery.includes("الغاء") || lowerQuery.includes("إلغاء") || lowerQuery.includes("عربون") || lowerQuery.includes("refund") || lowerQuery.includes("cancel") || lowerQuery.includes("فلوس") || lowerQuery.includes("استرداد") || lowerQuery.includes("مالية")) {
 matchedFaq = faqs.find(f => f.id === "cancellation");
 } else if (lowerQuery.includes("ويكند") || lowerQuery.includes("ويك إند") || lowerQuery.includes("منتصف") || lowerQuery.includes("أسبوع") || lowerQuery.includes("اسبوع") || lowerQuery.includes("أسعار") || lowerQuery.includes("اسعار") || lowerQuery.includes("خصم") || lowerQuery.includes("خصومات") || lowerQuery.includes("weekday") || lowerQuery.includes("weekend") || lowerQuery.includes("discount")) {
 matchedFaq = faqs.find(f => f.id === "midweek-pricing");
 } else if (lowerQuery.includes("تعديل") || lowerQuery.includes("تغيير") || lowerQuery.includes("تاريخ") || lowerQuery.includes("موعد") || lowerQuery.includes("change") || lowerQuery.includes("date") || lowerQuery.includes("modify") || lowerQuery.includes("schedule")) {
 matchedFaq = faqs.find(f => f.id === "modify-date");
 } else if (lowerQuery.includes("مكيف") || lowerQuery.includes("تكييف") || lowerQuery.includes("حر") || lowerQuery.includes("ac") || lowerQuery.includes("cooling") || lowerQuery.includes("air")) {
 matchedFaq = faqs.find(f => f.id === "cooling-ac");
 } else if (lowerQuery.includes("تصوير") || lowerQuery.includes("مصورة") || lowerQuery.includes("ستوديو") || lowerQuery.includes("استوديو") || lowerQuery.includes("كاميرا") || lowerQuery.includes("photo") || lowerQuery.includes("studio") || lowerQuery.includes("camera")) {
 matchedFaq = faqs.find(f => f.id === "photography-studio");
 } else if (lowerQuery.includes("ديجي") || lowerQuery.includes("دي جي") || lowerQuery.includes("صوت") || lowerQuery.includes("سماعات") || lowerQuery.includes("إضاءة") || lowerQuery.includes("اضاءة") || lowerQuery.includes("ليزر") || lowerQuery.includes("زفة") || lowerQuery.includes("dj") || lowerQuery.includes("sound") || lowerQuery.includes("lighting")) {
 matchedFaq = faqs.find(f => f.id === "dj-sound-lighting");
 } else if (lowerQuery.includes("حلى") || lowerQuery.includes("خارجي") || lowerQuery.includes("تقديمات") || lowerQuery.includes("موالح") || lowerQuery.includes("شوكولاته") || lowerQuery.includes("sweets") || lowerQuery.includes("outside") || lowerQuery.includes("pastries")) {
 matchedFaq = faqs.find(f => f.id === "outside-catering-sweets");
 } else if (lowerQuery.includes("رجال") || lowerQuery.includes("مجلس") || lowerQuery.includes("استراحة") || lowerQuery.includes("men") || lowerQuery.includes("lounge") || lowerQuery.includes("male")) {
 matchedFaq = faqs.find(f => f.id === "mens-section-villa");
 } else if (lowerQuery.includes("دخول") || lowerQuery.includes("وقت") || lowerQuery.includes("ساعة") || lowerQuery.includes("تجهيز") || lowerQuery.includes("بدء") || lowerQuery.includes("checkin") || lowerQuery.includes("setup") || lowerQuery.includes("time") || lowerQuery.includes("early")) {
 matchedFaq = faqs.find(f => f.id === "checkin-setup-time");
 } else if (lowerQuery.includes("مشروبات") || lowerQuery.includes("قهوة") || lowerQuery.includes("شاي") || lowerQuery.includes("ضيوف") || lowerQuery.includes("ضيافة") || lowerQuery.includes("coffee") || lowerQuery.includes("tea") || lowerQuery.includes("drinks")) {
 matchedFaq = faqs.find(f => f.id === "beverages-hospitality");
 } else if (lowerQuery.includes("شاشة") || lowerQuery.includes("شاشات") || lowerQuery.includes("فيديو") || lowerQuery.includes("عرض") || lowerQuery.includes("screen") || lowerQuery.includes("display") || lowerQuery.includes("led")) {
 matchedFaq = faqs.find(f => f.id === "led-screens");
 } else if (lowerQuery.includes("كوشة") || lowerQuery.includes("ممر") || lowerQuery.includes("ديكور") || lowerQuery.includes("مصمم") || lowerQuery.includes("kosha") || lowerQuery.includes("decor") || lowerQuery.includes("stage")) {
 matchedFaq = faqs.find(f => f.id === "kosha-decor-flexibility");
 } else if (lowerQuery.includes("عروس") || lowerQuery.includes("جناح") || lowerQuery.includes("غرفة") || lowerQuery.includes("bride") || lowerQuery.includes("suite") || lowerQuery.includes("room")) {
 matchedFaq = faqs.find(f => f.id === "bridal-suite");
 } else if (lowerQuery.includes("كهرباء") || lowerQuery.includes("انقطاع") || lowerQuery.includes("مولد") || lowerQuery.includes("power") || lowerQuery.includes("generator") || lowerQuery.includes("electricity") || lowerQuery.includes("طفى")) {
 matchedFaq = faqs.find(f => f.id === "backup-generator");
 } else if (lowerQuery.includes("طعام") || lowerQuery.includes("بوفيه") || lowerQuery.includes("اكل") || lowerQuery.includes("buffet") || lowerQuery.includes("food") || lowerQuery.includes("catering") || lowerQuery.includes("مشويات")) {
 matchedFaq = faqs.find(f => f.id === "buffet-fresh");
 } else if (lowerQuery.includes("سعة") || lowerQuery.includes("شخص") || lowerQuery.includes("ناس") || lowerQuery.includes("عدد") || lowerQuery.includes("capacity") || lowerQuery.includes("guests") || lowerQuery.includes("limit") || lowerQuery.includes("كم واحد") || lowerQuery.includes("تشيل")) {
 matchedFaq = faqs.find(f => f.id === "capacity");
 } else if (lowerQuery.includes("خدمة") || lowerQuery.includes("عاملات") || lowerQuery.includes("مشرفة") || lowerQuery.includes("staff") || lowerQuery.includes("security") || lowerQuery.includes("servers") || lowerQuery.includes("مباشرات") || lowerQuery.includes("قهوجية")) {
 matchedFaq = faqs.find(f => f.id === "provided-staff");
 } else if (lowerQuery.includes("موقع") || lowerQuery.includes("طريق") || lowerQuery.includes("أبحر") || lowerQuery.includes("فين") || lowerQuery.includes("location") || lowerQuery.includes("landmark") || lowerQuery.includes("address")) {
 matchedFaq = faqs.find(f => f.id === "access-route");
 }

 if (matchedFaq) {
 setAssistantResponse({
 textAr: `سؤال ذكي جداً! بخصوص استفسارك عن "${matchedFaq.qAr}": \n\n${matchedFaq.aAr}`,
 textEn: `Great question! Regarding your inquiry about "${matchedFaq.qEn}": \n\n${matchedFaq.aEn}`,
 sourceFaq: matchedFaq.id
 });
 } else {
 // Fallback response with beautiful general info
 setAssistantResponse({
 textAr: `أهلاً بك يا ضيفنا الكريم في قاعة الياقوت بأبحر الشمالية! سؤالك جميل ومهم جداً. قاعتنا مجهزة بأحدث المرافق الفندقية الفاخرة، وأنظمة الأمان، والخدمة النسائية المكتملة. يرجى الضغط على زر "تواصل مباشر واتساب" في الأسفل للتحدث مع مسؤول الحجوزات والحصول على إجابة تفصيلية مخصصة فوراً `,
 textEn: `Welcome to Al-Yaqout Hall in North Obhur! Your question is highly appreciated. Our boutique venue is fully equipped with advanced hotel-grade amenities, comprehensive private female services, and robust security. Please press the WhatsApp Chat button below to directly consult our booking agent for tailored information! `
 });
 }
 setIsTyping(false);
 }, 1000);
 };

 // Preset question suggestions
 const presetPrompts = [
 { 
 titleAr: " مواقف السيارات ودخول الضيوف", 
 titleEn: " Guest Parking & Entrance Access", 
 query: "مواقف السيارات والوصول للقاعة" 
 },
 { 
 titleAr: " سياسة الإلغاء وتعديل التواريخ", 
 titleEn: " Cancellation & Date Modification", 
 query: "الإلغاء وتعديل الموعد والتواريخ والعربون" 
 },
 { 
 titleAr: " التكييف والمولدات والمرافق للعروس", 
 titleEn: " A/C, Power Backup & Bridal Room", 
 query: "المكيفات وجناح العروس والمولد الاحتياطي" 
 },
 { 
 titleAr: " المصورة والاستوديو الخارجي", 
 titleEn: " External Photographer & Studio", 
 query: "المصورة والاستوديو الخارجي" 
 },
 { 
 titleAr: " الصوت والدي جي والإضاءة والشرر", 
 titleEn: " Sound System, DJ & Stage Lighting", 
 query: "تجهيزات الصوت والديجي والإضاءة" 
 },
 { 
 titleAr: " جلب الحلى المشروبات الخارجية", 
 titleEn: " Bringing Outside Sweets & Beverages", 
 query: "جلب الحلى والتقديمات الخارجية" 
 }
 ];

 return (
 <div id="smart-faq-root" className="space-y-10" style={{ direction: isArabic ? "rtl" : "ltr" }}>
 
 {/* Search and Category Filter Row */}
 <div className="bg-white border border-slate-200/80 rounded-2xl p-4 sm:p-6 shadow-sm space-y-4">
 
 {/* Search Input Bar */}
 <div className="relative">
 <Search className={`absolute top-3.5 w-5 h-5 text-slate-400 ${isArabic ? "right-4" : "left-4"}`} />
 <input
 type="text"
 placeholder={isArabic ? "ابحث عن سؤالك هنا (مثال: بوفيه، إلغاء، مواقف...)" : "Search FAQs (e.g., parking, cancel, buffet, AC...)"}
 value={searchQuery}
 onChange={(e) => setSearchQuery(e.target.value)}
 className={`w-full py-3 px-11 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-xs sm:text-sm font-medium ${
 isArabic ? "text-right" : "text-left"
 }`}
 />
 {searchQuery && (
 <button 
 onClick={() => setSearchQuery("")}
 className={`absolute top-3.5 hover:text-blue-600 transition ${isArabic ? "left-4" : "right-4"}`}
 >
 <X className="w-4 h-4 text-slate-400" />
 </button>
 )}
 </div>

 {/* Categories Pills */}
 <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 pt-1 border-t border-slate-100">
 {[
 { id: "all", labelAr: "الكل", labelEn: "All Questions" },
 { id: "parking", labelAr: " المواقف والموقع", labelEn: " Parking & Location" },
 { id: "policies", labelAr: " سياسات الحجز", labelEn: " Booking Policies" },
 { id: "amenities", labelAr: " مرافق القاعة والخدمات", labelEn: " Venue Amenities" }
 ].map((cat) => (
 <button
 key={cat.id}
 onClick={() => {
 setSelectedCategory(cat.id as any);
 setActiveFaq(null);
 }}
 className={`px-3 py-1.5 rounded-full text-[11px] font-bold transition-all duration-300 cursor-pointer ${
 selectedCategory === cat.id
 ? "bg-blue-600 text-white shadow-md shadow-blue-100"
 : "bg-slate-50 text-slate-600 border border-slate-200/80 hover:bg-slate-100"
 }`}
 >
 {isArabic ? cat.labelAr : cat.labelEn}
 </button>
 ))}
 </div>
 </div>

 {/* Main FAQ Accordion Layout */}
 <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
 
 {/* Accordions Column */}
 <div className="lg:col-span-7 space-y-3">
 {filteredFaqs.length > 0 ? (
 filteredFaqs.map((faq) => {
 const isOpen = activeFaq === faq.id;
 const IconComponent = faq.icon;
 return (
 <div
 key={faq.id}
 id={`faq-item-${faq.id}`}
 className={`bg-white border rounded-2xl overflow-hidden transition-all duration-300 ${
 isOpen 
 ? "border-blue-400 shadow-[0_4px_20px_rgba(59,130,246,0.06)]" 
 : "border-slate-200/80 hover:border-slate-300 shadow-sm"
 }`}
 >
 <button
 onClick={() => setActiveFaq(isOpen ? null : faq.id)}
 className="w-full px-4 sm:px-5 py-4 flex items-center justify-between text-right text-xs sm:text-sm font-bold text-slate-800 hover:text-blue-600 transition"
 >
 <div className="flex items-center gap-3">
 <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
 isOpen ? "bg-blue-50 text-blue-600" : "bg-slate-50 text-slate-500"
 }`}>
 <IconComponent className="w-4 h-4" />
 </div>
 <span className={isArabic ? "text-right" : "text-left"}>
 {isArabic ? faq.qAr : faq.qEn}
 </span>
 </div>
 <ChevronDown
 className={`w-4 h-4 text-blue-600 transition-transform duration-300 shrink-0 ${
 isOpen ? "rotate-180" : ""
 }`}
 />
 </button>
 <AnimatePresence initial={false}>
 {isOpen && (
 <motion.div
 initial={{ height: 0, opacity: 0 }}
 animate={{ height: "auto", opacity: 1 }}
 exit={{ height: 0, opacity: 0 }}
 transition={{ duration: 0.2 }}
 >
 <div className="px-5 pb-5 pt-2 text-xs text-slate-600 leading-relaxed border-t border-slate-100 bg-slate-50/50">
 {isArabic ? faq.aAr : faq.aEn}
 
 {/* Anchor links inside answers for a great touch */}
 <div className="mt-3 flex justify-end">
 {faq.category === "parking" && (
 <a 
 href="#location-section" 
 className="text-[10px] text-blue-600 font-extrabold hover:underline"
 >
 {isArabic ? "معاينة خريطة الوصول " : "View Direction Maps "}
 </a>
 )}
 {faq.category === "policies" && (
 <a 
 href="#navbar" 
 onClick={(e) => {
 e.preventDefault();
 // Find the calendar button and click it to switch page
 const calBtn = document.getElementById("nav-btn-booking");
 if (calBtn) calBtn.click();
 }}
 className="text-[10px] text-blue-600 font-extrabold hover:underline"
 >
 {isArabic ? "تفحص التواريخ المتاحة بالجدول " : "Check Available Dates on Calendar "}
 </a>
 )}
 </div>
 </div>
 </motion.div>
 )}
 </AnimatePresence>
 </div>
 );
 })
 ) : (
 <div className="bg-slate-50/50 border border-slate-200 rounded-3xl p-8 text-center space-y-3">
 <HelpCircle className="w-8 h-8 text-slate-300 mx-auto animate-bounce" />
 <p className="text-xs font-bold text-slate-500">
 {isArabic ? "عذراً، لم نجد نتائج مطابقة لبحثك." : "Sorry, we couldn't find any questions matching your query."}
 </p>
 <button 
 onClick={() => { setSearchQuery(""); setSelectedCategory("all"); }}
 className="text-[11px] text-blue-600 font-black underline hover:text-blue-800"
 >
 {isArabic ? "إعادة تعيين مرشحات البحث " : "Reset Search Filters "}
 </button>
 </div>
 )}
 </div>

 {/* Dynamic Ask Console (Guest Interactive Assistant) */}
 <div className="lg:col-span-5 bg-gradient-to-br from-slate-900 via-slate-950 to-blue-950 text-white rounded-3xl p-5 sm:p-6 border border-slate-800/80 shadow-xl space-y-5 relative overflow-hidden">
 {/* Abstract pattern backdrops */}
 <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/10 rounded-full blur-2xl pointer-events-none"></div>
 <div className="absolute bottom-0 left-0 w-32 h-32 bg-amber-500/5 rounded-full blur-2xl pointer-events-none"></div>

 {/* Console Header */}
 <div className="flex items-center justify-between border-b border-white/10 pb-3">
 <div className="flex items-center gap-2.5">
 <div className="w-8 h-8 rounded-xl bg-blue-500/20 border border-blue-400/30 flex items-center justify-center">
 <Sparkles className="w-4 h-4 text-blue-400 animate-pulse" />
 </div>
 <div>
 <h4 className="text-xs sm:text-sm font-extrabold text-white leading-none">
 {isArabic ? "مساعد الضيوف التفاعلي الذكي" : "Dynamic Guest Concierge"}
 </h4>
 <span className="text-[9px] text-slate-400 font-mono mt-1 block">
 {isArabic ? "نظام الرد التلقائي الفوري" : "INSTANT AUTO-ANSWER CORE"}
 </span>
 </div>
 </div>
 <span className="text-[8px] bg-blue-600 text-white px-2 py-0.5 rounded font-mono font-bold animate-pulse">
 LIVE
 </span>
 </div>

 <p className="text-[11px] text-slate-300 leading-relaxed">
 {isArabic 
 ? "هل لديك سؤال محدد؟ اكتبه بكلماتك الخاصة أو اختر من الاقتراحات السريعة وسأقوم بالرد عليك وإبراز الإجابة الرسمية فوراً."
 : "Have a unique question? Type it using your own words or select from the preset options, and our dynamic assistant will resolve it."}
 </p>

 {/* Quick Preset Queries */}
 <div className="space-y-2">
 <span className="text-[9px] uppercase font-mono text-amber-400 font-black tracking-wider block">
 {isArabic ? " اقتراحات سريعة للفحص:" : " QUICK PRESETS TO TEST:"}
 </span>
 <div className="flex flex-col gap-1.5">
 {presetPrompts.map((preset, idx) => (
 <button
 key={idx}
 onClick={() => {
 setCustomQuestion(isArabic ? preset.titleAr.slice(3) : preset.titleEn.slice(3));
 handleAskAssistant(preset.query);
 }}
 className="w-full text-right py-2 px-3 bg-white/5 hover:bg-white/10 border border-white/5 hover:border-blue-400/30 rounded-xl text-[10px] sm:text-xs transition text-left flex items-center justify-between gap-1 cursor-pointer text-slate-200"
 >
 <span className={isArabic ? "text-right" : "text-left"}>
 {isArabic ? preset.titleAr : preset.titleEn}
 </span>
 <span className="text-[10px] text-blue-400 font-bold font-mono">→</span>
 </button>
 ))}
 </div>
 </div>

 {/* Input Box */}
 <div className="space-y-2 pt-2">
 <div className="relative">
 <input
 type="text"
 placeholder={isArabic ? "اسألني عن المواقف، الإلغاء، الغرف..." : "Ask about cancellation, parking, rooms..."}
 value={customQuestion}
 onChange={(e) => setCustomQuestion(e.target.value)}
 onKeyDown={(e) => e.key === "Enter" && handleAskAssistant(customQuestion)}
 className={`w-full py-2.5 px-4 rounded-xl bg-white/5 border border-white/10 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 text-xs text-white placeholder-slate-500 ${
 isArabic ? "text-right pl-11" : "text-left pr-11"
 }`}
 />
 <button
 onClick={() => handleAskAssistant(customQuestion)}
 disabled={isTyping}
 className={`absolute top-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white p-1.5 rounded-lg transition active:scale-95 cursor-pointer ${
 isArabic ? "left-2" : "right-2"
 }`}
 >
 <Send className="w-3.5 h-3.5" />
 </button>
 </div>
 </div>

 {/* Interactive Response Terminal Box */}
 <AnimatePresence mode="wait">
 {(isTyping || assistantResponse) && (
 <motion.div
 initial={{ opacity: 0, y: 10 }}
 animate={{ opacity: 1, y: 0 }}
 exit={{ opacity: 0, y: -10 }}
 className="bg-white/5 border border-blue-500/20 rounded-2xl p-4 space-y-3 min-h-[100px] flex flex-col justify-center"
 >
 {isTyping ? (
 <div className="flex flex-col items-center justify-center py-4 space-y-2">
 {/* Simulated pulse wave */}
 <div className="flex gap-1.5 justify-center">
 <span className="w-2 h-2 rounded-full bg-blue-500 animate-bounce" style={{ animationDelay: '0ms' }}></span>
 <span className="w-2 h-2 rounded-full bg-blue-400 animate-bounce" style={{ animationDelay: '150ms' }}></span>
 <span className="w-2 h-2 rounded-full bg-blue-300 animate-bounce" style={{ animationDelay: '300ms' }}></span>
 </div>
 <span className="text-[10px] text-blue-400 font-mono tracking-wider uppercase">
 {isArabic ? "تحليل الكلمات والرد الفوري..." : "EXTRACTING TARGET SCHEMAS..."}
 </span>
 </div>
 ) : (
 assistantResponse && (
 <div className="space-y-3 text-xs">
 <div className="flex items-center justify-between border-b border-white/5 pb-2 text-[10px] text-slate-400">
 <span className="flex items-center gap-1">
 <CheckCircle className="w-3.5 h-3.5 text-emerald-500 fill-emerald-500/20" />
 {isArabic ? "تم التحقق من الرد الرسمي" : "OFFICIAL CORE VERIFIED"}
 </span>
 {assistantResponse.sourceFaq && (
 <button
 onClick={() => {
 setActiveFaq(assistantResponse.sourceFaq!);
 const element = document.getElementById(`faq-item-${assistantResponse.sourceFaq}`);
 if (element) {
 element.scrollIntoView({ behavior: "smooth" });
 }
 }}
 className="text-blue-400 font-bold hover:underline"
 >
 {isArabic ? "تمييز في القائمة ↑" : "Highlight Above ↑"}
 </button>
 )}
 </div>

 <p className="text-slate-200 leading-relaxed font-sans whitespace-pre-line text-[11px]">
 {isArabic ? assistantResponse.textAr : assistantResponse.textEn}
 </p>

 <div className="flex justify-end pt-1">
 <button 
 onClick={() => {
 setAssistantResponse(null);
 setCustomQuestion("");
 }}
 className="text-[10px] text-red-400 font-black hover:underline"
 >
 {isArabic ? "إغلاق المعاينة" : "Dismiss Response"}
 </button>
 </div>
 </div>
 )
 )}
 </motion.div>
 )}
 </AnimatePresence>
 </div>
 </div>
 </div>
 );
}
