import React, { useState, useEffect } from "react";
import { getImageSrcSet } from "../utils/imageUtils";
import { 
 Star, 
 CheckCircle, 
 User, 
 ThumbsUp, 
 Calendar, 
 PlusCircle, 
 X, 
 Award, 
 Sparkles, 
 Filter,
 Check,
 MessageSquare,
 Camera,
 Upload,
 Eye,
 SlidersHorizontal,
 ChevronLeft,
 ChevronRight,
 Play,
 Pause,
 Quote,
 LayoutGrid, MapPin, Navigation, Copy
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { IMAGES, CONTACT_INFO } from "../data";
import { useToast } from "../context/ToastContext";

interface Testimonial {
 id: string;
 name: string;
 eventAr: string;
 eventEn: string;
 category: "graduation" | "engagement" | "wedding" | "family";
 textAr: string;
 textEn: string;
 rating: number;
 date: string;
 packageAr: string;
 packageEn: string;
 isVerified: boolean;
 likes: number;
 avatarBg: string;
 tagAr: string;
 tagEn: string;
 serviceRating: number;
 foodRating: number;
 images?: string[];
}

const DEFAULT_TESTIMONIALS: Testimonial[] = [
 {
 id: "review-1",
 name: "منى العتيبي",
 eventAr: "حفل تخرج تخصص طب",
 eventEn: "Medical Graduation Ceremony",
 category: "graduation",
 textAr: "أقمنا حفل تخرج ابنتي في قاعة الياقوت وكان التنسيق خيالياً! البوفيه الماسي الـ 5 متر كان كافياً ومبهراً والدي جي متكامل والمشرفات قمة في الرقي والأدب. ليلة لا تُنسى فعلاً.",
 textEn: "We hosted my daughter's graduation party here. The coordination was dreamlike! The 5m diamond buffet was extremely generous, the audio setup was flawless, and the female staff were so polite.",
 rating: 5,
 date: "2026-06-15",
 packageAr: "عرض الياقوت الماسي الـ 5 متر",
 packageEn: "5-Meter Diamond Buffet Package",
 isVerified: true,
 likes: 24,
 avatarBg: "bg-blue-50 text-blue-700 border-blue-100",
 tagAr: "تنسيق متكامل ",
 tagEn: "Full Coordination",
 serviceRating: 5,
 foodRating: 5,
 images: [
 "https://lh3.googleusercontent.com/d/1sCJeaNNxxRb1NW65fKmCjequj_O1Rl47", // Diamond Open Buffet
 "https://lh3.googleusercontent.com/d/1GDlwVU-F4Q9c4UUYYQVWopxNJou4O9XS", // Royal Hall Overview
 "https://lh3.googleusercontent.com/d/1zHwi4_YyA90w3Ag72FQE-wzHUPNV-gmm" // Hot Buffet Dishes
 ]
 },
 {
 id: "review-2",
 name: "المهندس بندر الحربي",
 eventAr: "حفل خطوبة فخم",
 eventEn: "Luxury Engagement Night",
 category: "engagement",
 textAr: "أبهرني الممر المضيء المرآة مع البخار ومؤثرات الليزر والديسكولايت. كانت حفلة خطوبة راقية جداً وبشهادة الجميع. الموقع في أبحر الشمالية هادئ ومواقف السيارات واسعة أمام الفلل.",
 textEn: "The mirrored glowing aisle combined with fog effects and laser lights was stunning. A very high-end engagement night. Great quiet location in North Obhur with massive parking spaces.",
 rating: 5,
 date: "2026-07-02",
 packageAr: "عرض الياقوت الذهبي",
 packageEn: "Golden Al-Yaqout Package",
 isVerified: true,
 likes: 19,
 avatarBg: "bg-indigo-50 text-indigo-700 border-indigo-100",
 tagAr: "مؤثرات ضوئية ",
 tagEn: "Stunning Lighting",
 serviceRating: 5,
 foodRating: 4,
 images: [
 "https://lh3.googleusercontent.com/d/11QsUL4wkn-NRTA_ygmX8xc_meHStWPHC", // Reception & Mirror Walkway
 "https://lh3.googleusercontent.com/d/1lvk3IhW3aXuZi5DvpRmXiffErw4JMQUw", // Private Parking & Gates
 "https://lh3.googleusercontent.com/d/1uEbHbF-I9pu2QJkCNvHI_y-3rB-ERh5H" // Spotlight & Atmospheric Decor
 ]
 },
 {
 id: "review-3",
 name: "فاطمة باسلامة",
 eventAr: "حفل ملكة وعقد قران عائلي",
 eventEn: "Intimate Family Wedding",
 category: "wedding",
 textAr: "باقات الضيافة الفاخرة ممتازة ومكتملة، الحلا والموالح تم تقديمها وتوزيعها على الطاولات بشكل ملكي أنيق، والقهوة العربية الساخنة والقهوجيات لم يتوقفن طوال الليل. أنصح بها بشدة لأي مناسبة تبحثون فيها عن الخصوصية والجمال.",
 textEn: "The luxury hospitality package is outstanding. Sweets and savories were beautifully presented, and hot authentic Arabic coffee was served non-stop by hospitable staff. Highly recommended for absolute privacy and comfort.",
 rating: 5,
 date: "2026-07-10",
 packageAr: "باقة الضيافة الفاخرة + الدي جي",
 packageEn: "Luxury Hospitality + Complete DJ",
 isVerified: true,
 likes: 12,
 avatarBg: "bg-amber-50 text-amber-700 border-amber-100",
 tagAr: "ضيافة ملكية ",
 tagEn: "Royal Hospitality",
 serviceRating: 5,
 foodRating: 5,
 images: [
 "https://lh3.googleusercontent.com/d/1tFux1WBcE9m4mawxL8gKjU-aQZzuLptJ", // Coffee, Sweets & Savories
 "https://lh3.googleusercontent.com/d/1SED2cQu6gvqI-SWjEsTotPeLbNU1DcVj", // Candlesticks & Centerpieces
 "https://lh3.googleusercontent.com/d/1Y3wmpg0C1XATbSZDVJTETFPZhXzFGFJ5" // Napoleon Chair Styling
 ]
 },
 {
 id: "review-4",
 name: "أبو ريان الغامدي",
 eventAr: "حفل نجاح وتفوق",
 eventEn: "Excellence & Success Party",
 category: "graduation",
 textAr: "خدمة فوق الممتازة وتنظيم رائع جداً. التكييف كان بارداً جداً وممتازاً رغم حرارة الصيف الشديدة في جدة، والمولد الاحتياطي والأنظمة الصوتية مستقرة تماماً. نشكر إدارة القاعة على الأمانة والاهتمام بالضيوف.",
 textEn: "Outstanding service and marvelous organization. The central A/C was very cool and fresh despite Jeddah's peak summer. The backup generator is a lifesaver. Thank you for your amazing honesty and dedication.",
 rating: 5,
 date: "2026-07-14",
 packageAr: "باقة الياقوت الفضي الـ 3 متر",
 packageEn: "3-Meter Silver Buffet Package",
 isVerified: true,
 likes: 8,
 avatarBg: "bg-teal-50 text-teal-700 border-teal-100",
 tagAr: "تكييف وتنظيم مميز ",
 tagEn: "Cool AC & Org",
 serviceRating: 5,
 foodRating: 4,
 images: [
 "https://lh3.googleusercontent.com/d/1pyReoBiD3sKJSmx6A-aEpt6KACLWEmqA", // Grand Seating Hall
 "https://lh3.googleusercontent.com/d/1KPdAMZFb0uo0189hM9_Nr-vH1mob2mKR" // Modern Hall Interior & Sound Setup
 ]
 },
 {
 id: "review-5",
 name: "سارة الشريف",
 eventAr: "حفل لم شمل ومناسبة عائلية",
 eventEn: "Family Gathering & Reunion",
 category: "family",
 textAr: "المكان حميمي ومناسب جداً لجمعات الأهل والأقارب من 50 إلى 70 شخص. الحديقة الخارجية الصغيرة والفيلا تعطي شعوراً بالدفء والترتيب الفندقي الفاخر. العشاء كان ساخناً ولذيذاً للغاية.",
 textEn: "The venue is warm and highly suitable for family gatherings of 50 to 70 guests. The small outdoor garden and villa layout convey cozy hotel hospitality. Dinner was extremely fresh and delicious.",
 rating: 4,
 date: "2026-07-17",
 packageAr: "عرض الياقوت الماسي الـ 5 متر",
 packageEn: "5-Meter Diamond Buffet Package",
 isVerified: true,
 likes: 15,
 avatarBg: "bg-rose-50 text-rose-700 border-rose-100",
 tagAr: "خصوصية ودفء ",
 tagEn: "Cozy & Private",
 serviceRating: 4,
 foodRating: 5,
 images: [
 "https://lh3.googleusercontent.com/d/1u698sHYxPuQE6bAdFeCGkCaloh0-IMFn", // Green Lawns
 "https://lh3.googleusercontent.com/d/1VLCkbDSStW0ZkR76oa0Tcpkb5HI3NmpL", // Villa Night Facade
 "https://lh3.googleusercontent.com/d/17ynaNXmwy5DrnPo1uwsvO9wMoEDe1pNW" // Indoor VIP Majlis
 ]
 },
 {
 id: "review-6",
 name: "د. عماد السليماني",
 eventAr: "عقد قران عائلي فخم",
 eventEn: "Premium Family Marriage Contract",
 category: "wedding",
 textAr: "حجزنا قاعة الياقوت لعقد قران عائلي الأسبوع الماضي. التنظيم مذهل والطاولات الذهبية مرتبة بدقة عالية. البوفيه نال إعجاب الجميع وخصوصاً الأصناف الشرقية والمشويات. فريق العمل متعاون جداً وسريعين في الاستجابة.",
 textEn: "We booked Al-Yaqout Hall for an intimate marriage contract ceremony last week. Outstanding setup, golden tables organized with high precision. The eastern buffet was praised by all guests.",
 rating: 5,
 date: "2026-07-19",
 packageAr: "باقة الياقوت الذهبي",
 packageEn: "Golden Al-Yaqout Package",
 isVerified: true,
 likes: 31,
 avatarBg: "bg-purple-50 text-purple-700 border-purple-100",
 tagAr: "تنظيم فندقي ",
 tagEn: "Hotel-grade Org",
 serviceRating: 5,
 foodRating: 5,
 images: [
 "https://lh3.googleusercontent.com/d/1pyReoBiD3sKJSmx6A-aEpt6KACLWEmqA", // Golden Tables Setup
 "https://lh3.googleusercontent.com/d/1zHwi4_YyA90w3Ag72FQE-wzHUPNV-gmm", // Hot Grills & Mains
 "https://lh3.googleusercontent.com/d/1Y3wmpg0C1XATbSZDVJTETFPZhXzFGFJ5" // Golden Seating Detail
 ]
 },
 {
 id: "review-7",
 name: "أريج القرشي",
 eventAr: "ليلة العمر وزفاف فاخر",
 eventEn: "Dream Wedding Night",
 category: "wedding",
 textAr: "تجربة مذهلة بكل ما تعنيه الكلمة. ممر العروس المضيء كان بمثابة حلم، والمؤثرات الضوئية والليزر أضافت حماساً منقطع النظير للحضور. المشرفة كانت ترافقنا خطوة بخطوة وتلبي كل احتياجاتنا بكل ود ولطف.",
 textEn: "An absolutely stunning experience. The bride's glowing runway was like a dream, and the custom laser lighting created an unforgettable atmosphere. The manager followed up with us step-by-step.",
 rating: 5,
 date: "2026-07-08",
 packageAr: "باقة ملكة متكاملة + الممر المضيء",
 packageEn: "Full Wedding Package + Glowing Runway",
 isVerified: true,
 likes: 27,
 avatarBg: "bg-pink-50 text-pink-700 border-pink-100",
 tagAr: "ممر زفة خيالي ",
 tagEn: "Stunning Entrance",
 serviceRating: 5,
 foodRating: 5,
 images: [
 "https://lh3.googleusercontent.com/d/1GDlwVU-F4Q9c4UUYYQVWopxNJou4O9XS", // Royal Hall Overview
 "https://lh3.googleusercontent.com/d/11QsUL4wkn-NRTA_ygmX8xc_meHStWPHC", // Mirror Walkway Entrance
 "https://lh3.googleusercontent.com/d/1uEbHbF-I9pu2QJkCNvHI_y-3rB-ERh5H" // Corner Decor & Spotlights
 ]
 },
 {
 id: "review-8",
 name: "أم عبد العزيز البشري",
 eventAr: "حفل نجاح وتكريم متفوقين",
 eventEn: "Family Excellence Ceremony",
 category: "graduation",
 textAr: "أقمنا حفلة نجاح لولدنا، والترتيب فاق التوقعات. نافورة الشوكولاته البلجيكية كانت إضافة رائعة جداً للأطفال والكبار، والحلويات والمعجنات طازجة وفخمة. قمة في الالتزام بالوقت والخدمة الممتازة.",
 textEn: "We held a graduation party for our son, and the coordination exceeded expectations. The chocolate fountain was a hit, and sweets were fresh and delicious. Top professionalism and timekeeping.",
 rating: 5,
 date: "2026-06-28",
 packageAr: "باقة الياقوت الفضي الـ 3 متر",
 packageEn: "3-Meter Silver Buffet Package",
 isVerified: true,
 likes: 21,
 avatarBg: "bg-emerald-50 text-emerald-700 border-emerald-100",
 tagAr: "نافورة شوكولاتة ",
 tagEn: "Chocolate Fountain",
 serviceRating: 5,
 foodRating: 5,
 images: [
 "https://lh3.googleusercontent.com/d/1tFux1WBcE9m4mawxL8gKjU-aQZzuLptJ", // Sweets & Desserts Display
 "https://lh3.googleusercontent.com/d/1sCJeaNNxxRb1NW65fKmCjequj_O1Rl47" // Open Buffet Section
 ]
 },
 {
 id: "review-9",
 name: "خالد السبيعي",
 eventAr: "استقبال خاص ومجلس عائلي",
 eventEn: "Exclusive VIP Family Gathering",
 category: "family",
 textAr: "الخصوصية في الفيلا ممتازة، ومجلس كبار الشخصيات VIP نظيف جداً وفخم. الضيافة والقهوة الشيوخية تعديل للمزاج، والقهوجيات ما قصروا الله يبيض وجيههم. قاعة راقية وسعرها مناسب لخدماتها الممتازة.",
 textEn: "The privacy of this villa is top-notch, and the VIP lounge is incredibly clean and prestigious. Traditional Arabian hospitality was exceptional. A very elite hall for family gatherings.",
 rating: 5,
 date: "2026-07-15",
 packageAr: "باقة الضيافة الفاخرة المفتوحة",
 packageEn: "Premium Royal Hospitality Package",
 isVerified: true,
 likes: 18,
 avatarBg: "bg-violet-50 text-violet-700 border-violet-100",
 tagAr: "مجالس فخمة وخصوصية ",
 tagEn: "VIP Privacy",
 serviceRating: 5,
 foodRating: 4,
 images: [
 "https://lh3.googleusercontent.com/d/17ynaNXmwy5DrnPo1uwsvO9wMoEDe1pNW", // VIP Majlis Lounge
 "https://lh3.googleusercontent.com/d/1VLCkbDSStW0ZkR76oa0Tcpkb5HI3NmpL", // Villa Facade at Night
 "https://lh3.googleusercontent.com/d/1lvk3IhW3aXuZi5DvpRmXiffErw4JMQUw" // Villa Private Parking
 ]
 },
 {
 id: "review-10",
 name: "ريهام يوسف",
 eventAr: "حفلة خطوبة وتنسيق كوشة",
 eventEn: "Elegant Engagement & Kosha Design",
 category: "engagement",
 textAr: "التنسيقات والورد الطبيعي على الطاولات والكوشة كانت راقية وجذابة للغاية وتناسقت مع بقية الألوان. الإضاءة كانت هادئة ورومانسية والموقع سهل الوصول إليه في أبحر الشمالية. شكراً لكل القائمين على هذا الصرح.",
 textEn: "The floral arrangements and flowers on tables and Kosha stage were breathtaking and perfectly matched. Cozy romantic lighting and very accessible location. Thank you to the whole team.",
 rating: 5,
 date: "2026-07-05",
 packageAr: "عرض الياقوت الماسي مع كوشة خاصة",
 packageEn: "Diamond Package + Custom Kosha Stage",
 isVerified: true,
 likes: 22,
 avatarBg: "bg-fuchsia-50 text-fuchsia-700 border-fuchsia-100",
 tagAr: "ورد طبيعي وكوشة ",
 tagEn: "Floral Artistry",
 serviceRating: 5,
 foodRating: 5,
 images: [
 "https://lh3.googleusercontent.com/d/1SED2cQu6gvqI-SWjEsTotPeLbNU1DcVj", // Candlesticks & Flowers
 "https://lh3.googleusercontent.com/d/1KPdAMZFb0uo0189hM9_Nr-vH1mob2mKR", // Modern Hall Lighting & Stage
 "https://lh3.googleusercontent.com/d/1uEbHbF-I9pu2QJkCNvHI_y-3rB-ERh5H" // Spotlight Plant Details
 ]
 },
 {
 id: "review-11",
 name: "أ. محمد الشهري",
 eventAr: "حفل عشاء ومأدبة خاصة",
 eventEn: "VIP Dinner Buffet Banquet",
 category: "family",
 textAr: "مستوى النظافة والترتيب لا يُعلى عليه. الحمامات مجهزة ومبخرة باستمرار، والمشرفات يتابعن أدق التفاصيل مع الضيوف. بوفيه الطعام كان متنوعاً جداً ولذيذاً بحرارة ممتازة ومثالية. تجربة ترفع الرأس أمام الضيوف.",
 textEn: "The cleanliness and order are absolutely flawless. Restrooms are heavily sanitized and perfumed, and staff follow up on all details. The buffet was extremely varied and served piping hot.",
 rating: 5,
 date: "2026-05-29",
 packageAr: "عرض البوفيه الـ 5 متر الماسي",
 packageEn: "5-Meter Diamond Buffet Package",
 isVerified: true,
 likes: 16,
 avatarBg: "bg-cyan-50 text-cyan-700 border-cyan-100",
 tagAr: "نظافة وأناقة متناهية ",
 tagEn: "Spotless Clean",
 serviceRating: 5,
 foodRating: 5,
 images: [
 "https://lh3.googleusercontent.com/d/1zHwi4_YyA90w3Ag72FQE-wzHUPNV-gmm", // Hot Chafing Dishes
 "https://lh3.googleusercontent.com/d/1sCJeaNNxxRb1NW65fKmCjequj_O1Rl47", // Diamond Buffet Display
 "https://lh3.googleusercontent.com/d/1pyReoBiD3sKJSmx6A-aEpt6KACLWEmqA" // Spotless Seating Setup
 ]
 },
 {
 id: "review-12",
 name: "د. عبد العزيز الغامدي",
 eventAr: "حفل تخرج دكتوراه وزمالة طبية",
 eventEn: "Medical Fellowship Graduation",
 category: "graduation",
 textAr: "أقمنا احتفال تخرج زمالة الطب البشري لقاعة الياقوت وكان التنظيم مبدعا ومبهراً. البوفيه الماسي الـ 5 متر كان استثنائياً بالأصناف العالمية والمشروبات الساخنة. الإشراف الفندقي يستحق كل التقدير.",
 textEn: "We celebrated my medical fellowship graduation at Al-Yaqout. Amazing setup! The 5m diamond buffet was extraordinary with international dishes and hot beverages. Hotel-grade management.",
 rating: 5,
 date: "2026-07-21",
 packageAr: "عرض الياقوت الماسي الـ 5 متر",
 packageEn: "5-Meter Diamond Buffet Package",
 isVerified: true,
 likes: 29,
 avatarBg: "bg-blue-100 text-blue-800 border-blue-200",
 tagAr: "بوفيه استثنائي ",
 tagEn: "Exceptional Catering",
 serviceRating: 5,
 foodRating: 5,
 images: [
 "https://lh3.googleusercontent.com/d/1sCJeaNNxxRb1NW65fKmCjequj_O1Rl47", // Open Buffet
 "https://lh3.googleusercontent.com/d/1zHwi4_YyA90w3Ag72FQE-wzHUPNV-gmm", // Hot Mains
 "https://lh3.googleusercontent.com/d/1pyReoBiD3sKJSmx6A-aEpt6KACLWEmqA" // Seating
 ]
 },
 {
 id: "review-13",
 name: "ريم الشريف",
 eventAr: "حفل زفاف أسطوري وبوفيه فخم",
 eventEn: "Royal Wedding Night Celebration",
 category: "wedding",
 textAr: "ليلة زفافي كانت كالأحلام! الممر المضيء والمرايا مع الإضاءة الليزرية أضفت سحراً وجمالاً غير عادي على الدخلة. الكوشة والورد الطبيعي على الطاولات طابقت التوقعات وزيادة. شكراً من القلب لفريق العمل.",
 textEn: "My wedding night was like a dream! The glowing mirror runway and lasers brought magical charm to my entrance. Custom Kosha and fresh table flowers exceeded expectations.",
 rating: 5,
 date: "2026-07-18",
 packageAr: "باقة الملكة الفاخرة + الممر المضيء",
 packageEn: "Royal Wedding + Glowing Runway",
 isVerified: true,
 likes: 38,
 avatarBg: "bg-pink-100 text-pink-800 border-pink-200",
 tagAr: "عروس الياقوت ",
 tagEn: "Al-Yaqout Bride",
 serviceRating: 5,
 foodRating: 5,
 images: [
 "https://lh3.googleusercontent.com/d/11QsUL4wkn-NRTA_ygmX8xc_meHStWPHC", // Mirror Runway
 "https://lh3.googleusercontent.com/d/1GDlwVU-F4Q9c4UUYYQVWopxNJou4O9XS", // Royal Hall Overview
 "https://lh3.googleusercontent.com/d/1SED2cQu6gvqI-SWjEsTotPeLbNU1DcVj" // Flowers & Candles
 ]
 },
 {
 id: "review-14",
 name: "الكابتن طارق العتيبي",
 eventAr: "ملتقى وتكريم سنوي للشركة",
 eventEn: "Corporate Annual Gala & Banquet",
 category: "family",
 textAr: "اخترنا فيلا وقاعة الياقوت لإقامة الملتقى السنوي لمنسوبي الشركة في جدة. الشاشة العملاقة والنظام الصوتي والميكروفونات تعمل بوضوح تام، والعشاء كان ساخناً ومشرفاً للجميع.",
 textEn: "We selected Al-Yaqout Villa & Hall for our annual corporate gala in Jeddah. Huge screens, crystal-clear sound, and delicious hot dinner banquet.",
 rating: 5,
 date: "2026-07-12",
 packageAr: "باقة الياقوت الذهبية + بوفيه 3 متر",
 packageEn: "Golden Package + 3m Buffet",
 isVerified: true,
 likes: 22,
 avatarBg: "bg-slate-100 text-slate-800 border-slate-200",
 tagAr: "تنظيم شركة احترافي ",
 tagEn: "Pro Corporate Gala",
 serviceRating: 5,
 foodRating: 4,
 images: [
 "https://lh3.googleusercontent.com/d/1KPdAMZFb0uo0189hM9_Nr-vH1mob2mKR", // Sound & Stage
 "https://lh3.googleusercontent.com/d/1pyReoBiD3sKJSmx6A-aEpt6KACLWEmqA", // Seating Layout
 "https://lh3.googleusercontent.com/d/17ynaNXmwy5DrnPo1uwsvO9wMoEDe1pNW" // VIP Lounge
 ]
 },
 {
 id: "review-15",
 name: "د. سارة البقمي",
 eventAr: "حفل ملكة وتوقيع عقد القران",
 eventEn: "Exclusive Intimate Marriage Contract",
 category: "wedding",
 textAr: "حفل ملكة أختي كان منظماً لأعلى درجة. القهوجيات الصبابات والمشروبات الساخنة والحلويات الشرقية والموالح كانت تتوزع باستمرار. الكل أثنى على الذوق والأناقة والنظافة.",
 textEn: "My sister's marriage contract night was arranged flawlessly. Continuous authentic coffee and gourmet eastern sweets were served smoothly. All guests praised the taste and elegance.",
 rating: 5,
 date: "2026-07-09",
 packageAr: "باقة الضيافة الفاخرة + الدي جي",
 packageEn: "Luxury Hospitality + Complete DJ",
 isVerified: true,
 likes: 17,
 avatarBg: "bg-amber-100 text-amber-800 border-amber-200",
 tagAr: "ضيافة ملكية فاخرة ",
 tagEn: "Royal Hospitality",
 serviceRating: 5,
 foodRating: 5,
 images: [
 "https://lh3.googleusercontent.com/d/1tFux1WBcE9m4mawxL8gKjU-aQZzuLptJ", // Sweets & Savories
 "https://lh3.googleusercontent.com/d/1SED2cQu6gvqI-SWjEsTotPeLbNU1DcVj", // Candlesticks
 "https://lh3.googleusercontent.com/d/1Y3wmpg0C1XATbSZDVJTETFPZhXzFGFJ5" // Napoleon Chairs
 ]
 },
 {
 id: "review-16",
 name: "أبو فهد الزهراني",
 eventAr: "مناسبة عائلية واستقبال كبار الضيوف",
 eventEn: "VIP Family Gathering & Banquet",
 category: "family",
 textAr: "مجلس كبار الشخصيات VIP والحديقة الخارجية كانا خياراً رائعاً لجمع كبار العائلة والأقارب في جو خاص ودافئ. الخدمة سريعة والتكييف بارد جداً حتى في الذروة.",
 textEn: "The indoor VIP lounge and outdoor lawn were the perfect choice to gather family in absolute privacy. Fast hospitality and icy central AC.",
 rating: 5,
 date: "2026-07-04",
 packageAr: "باقة الضيافة المفتوحة + الماسي",
 packageEn: "Open Hospitality + Diamond Buffet",
 isVerified: true,
 likes: 25,
 avatarBg: "bg-emerald-100 text-emerald-800 border-emerald-200",
 tagAr: "خصوصية ومجلس VIP ",
 tagEn: "VIP Private Lounge",
 serviceRating: 5,
 foodRating: 5,
 images: [
 "https://lh3.googleusercontent.com/d/17ynaNXmwy5DrnPo1uwsvO9wMoEDe1pNW", // VIP Lounge
 "https://lh3.googleusercontent.com/d/1u698sHYxPuQE6bAdFeCGkCaloh0-IMFn", // Green Lawn
 "https://lh3.googleusercontent.com/d/1VLCkbDSStW0ZkR76oa0Tcpkb5HI3NmpL" // Night Facade
 ]
 },
 {
 id: "review-17",
 name: "أم محمد السليماني",
 eventAr: "حفل تخرج ثانوي وتفوق",
 eventEn: "High School Graduation Celebration",
 category: "graduation",
 textAr: "حفلة تخرج ابنتي كانت مفعمة بالحيوية والبهجة! باقة الدي جي مع المؤثرات الضوئية أذهلت الحاضرات والبوفيه الماسي كان منوعاً وشهياً للغاية.",
 textEn: "My daughter's high school graduation party was lively and full of joy! DJ setup with special lighting amazed everyone, and the buffet was delicious.",
 rating: 5,
 date: "2026-06-25",
 packageAr: "باقة الياقوت الفضي الـ 3 متر + دي جي",
 packageEn: "Silver 3m Buffet + Full DJ",
 isVerified: true,
 likes: 20,
 avatarBg: "bg-purple-100 text-purple-800 border-purple-200",
 tagAr: "أجواء دي جي مميزة ",
 tagEn: "Vibrant DJ Atmosphere",
 serviceRating: 5,
 foodRating: 5,
 images: [
 "https://lh3.googleusercontent.com/d/1KPdAMZFb0uo0189hM9_Nr-vH1mob2mKR", // Sound & Stage
 "https://lh3.googleusercontent.com/d/1uEbHbF-I9pu2QJkCNvHI_y-3rB-ERh5H", // Decor Lighting
 "https://lh3.googleusercontent.com/d/11QsUL4wkn-NRTA_ygmX8xc_meHStWPHC" // Mirror Walkway
 ]
 },
 {
 id: "review-18",
 name: "م. ماجد المالكي",
 eventAr: "حفل خطوبة فيلا الياقوت",
 eventEn: "Exclusive Villa Engagement Party",
 category: "engagement",
 textAr: "الموقع في أبحر الشمالية هادئ وممتاز جداً، المواقف أمام الفيلا متوفرة والموقع سهل الوصول. الضيوف ارتاحوا كثيراً والتنسيق كان على أعلى مستوى.",
 textEn: "Great quiet location in North Obhur. Convenient parking right in front of the villa and very accessible. Guests were extremely comfortable.",
 rating: 5,
 date: "2026-06-20",
 packageAr: "عرض الياقوت الذهبي",
 packageEn: "Golden Al-Yaqout Package",
 isVerified: true,
 likes: 14,
 avatarBg: "bg-teal-100 text-teal-800 border-teal-200",
 tagAr: "موقع هادئ ومواقف ",
 tagEn: "Great Location & Parking",
 serviceRating: 5,
 foodRating: 4,
 images: [
 "https://lh3.googleusercontent.com/d/1lvk3IhW3aXuZi5DvpRmXiffErw4JMQUw", // Parking
 "https://lh3.googleusercontent.com/d/1VLCkbDSStW0ZkR76oa0Tcpkb5HI3NmpL", // Villa Facade
 "https://lh3.googleusercontent.com/d/1GDlwVU-F4Q9c4UUYYQVWopxNJou4O9XS" // Hall Overview
 ]
 },
 {
 id: "review-19",
 name: "نورة الأحمري",
 eventAr: "حفل استقبال مولود وعقيقة",
 eventEn: "Baby Shower & Welcome Reception",
 category: "family",
 textAr: "أقمنا عقيقة ومناسبة استقبال في القاعة، الديكورات والألوان كانت هادئة وراقية جداً. المعجنات والحلويات والبوفيه تم تقديمها بحرارة وترتيب نال رضا الجميع.",
 textEn: "We held a baby shower reception in the hall. Elegant pastel decorations, hot savories, and fresh buffet that satisfied all guests.",
 rating: 5,
 date: "2026-06-18",
 packageAr: "باقة الضيافة الفاخرة المفتوحة",
 packageEn: "Luxury Hospitality Package",
 isVerified: true,
 likes: 18,
 avatarBg: "bg-rose-100 text-rose-800 border-rose-200",
 tagAr: "ديكور أنيق وناعم ",
 tagEn: "Pastel Elegant Decor",
 serviceRating: 5,
 foodRating: 5,
 images: [
 "https://lh3.googleusercontent.com/d/1sCJeaNNxxRb1NW65fKmCjequj_O1Rl47", // Buffet
 "https://lh3.googleusercontent.com/d/1tFux1WBcE9m4mawxL8gKjU-aQZzuLptJ", // Sweets
 "https://lh3.googleusercontent.com/d/1pyReoBiD3sKJSmx6A-aEpt6KACLWEmqA" // Seating
 ]
 },
 {
 id: "review-20",
 name: "سلطان بن سعيد",
 eventAr: "حفل عشاء وتكريم عائلي",
 eventEn: "Grand Family Honors & Banquet",
 category: "family",
 textAr: "قاعة الياقوت بيضت وجوهنا أمام نسائبنا وضيوفنا من خارج جدة. البوفيه نال إعجاب الشيوخ والشباب والأصناف كانت سخية وغنية جداً. يستاهلون 5 نجوم بكل جدارة.",
 textEn: "Al-Yaqout Hall made us proud in front of our in-laws and out-of-town guests. Generous buffet enjoyed by elders and youth alike. Well-deserved 5 stars!",
 rating: 5,
 date: "2026-06-10",
 packageAr: "عرض الياقوت الماسي الـ 5 متر",
 packageEn: "5-Meter Diamond Buffet Package",
 isVerified: true,
 likes: 35,
 avatarBg: "bg-indigo-100 text-indigo-800 border-indigo-200",
 tagAr: "ضيافة تبيض الوجه ",
 tagEn: "Honorable Hospitality",
 serviceRating: 5,
 foodRating: 5,
 images: [
 "https://lh3.googleusercontent.com/d/1GDlwVU-F4Q9c4UUYYQVWopxNJou4O9XS", // Hall Overview
 "https://lh3.googleusercontent.com/d/1sCJeaNNxxRb1NW65fKmCjequj_O1Rl47", // Diamond Buffet
 "https://lh3.googleusercontent.com/d/1zHwi4_YyA90w3Ag72FQE-wzHUPNV-gmm" // Hot Dishes
 ]
 },
 {
 id: "review-21",
 name: "أ. ياسر الغامدي",
 eventAr: "حفل عقد قران واستقبال شبكة",
 eventEn: "Marriage Contract & Ring Exchange",
 category: "engagement",
 textAr: "أشكر إدارة القاعة والمشرف أستاذ أحمد على التعامل الراقي. عقد القران كان منظماً للغاية والدخلة مع الليزر والإضاءة أضافت بهجة استثنائية. الضيوف كانوا مبهورين بنظافة القاعة والبوفيه.",
 textEn: "Thanks to the venue management for the excellent service. Marriage contract party was well organized and laser entrance added joy. Guests loved the cleanliness and buffet.",
 rating: 5,
 date: "2026-06-05",
 packageAr: "باقة الملكة + الممر المضيء",
 packageEn: "Royal Package + Glowing Runway",
 isVerified: true,
 likes: 21,
 avatarBg: "bg-blue-100 text-blue-900 border-blue-200",
 tagAr: "تنظيم ممتاز ",
 tagEn: "Great Organization",
 serviceRating: 5,
 foodRating: 5,
 images: [
 "https://lh3.googleusercontent.com/d/11QsUL4wkn-NRTA_ygmX8xc_meHStWPHC", // Mirror Runway
 "https://lh3.googleusercontent.com/d/1GDlwVU-F4Q9c4UUYYQVWopxNJou4O9XS", // Hall
 "https://lh3.googleusercontent.com/d/1tFux1WBcE9m4mawxL8gKjU-aQZzuLptJ" // Coffee & Sweets
 ]
 },
 {
 id: "review-22",
 name: "د. هدى الدوسري",
 eventAr: "مؤتمر صحي ورشة عمل طبية",
 eventEn: "Medical Conference Workshop",
 category: "family",
 textAr: "أقمنا المؤتمر الطبي السنوي لجمعيتنا في القاعة. الشاشات الكبيرة والميكروفونات ونقاء الصوت أعطتنا احترافية عالية جداً. العشاء الخفيف والضيافة والمشروبات كانت متواصلة بدون أي تأخير.",
 textEn: "We held our annual medical society conference at the hall. Large screens and clear sound setup gave us high professionalism. Continuous refreshments without delay.",
 rating: 5,
 date: "2026-05-20",
 packageAr: "باقة الياقوت الذهبية + نظام الصوت",
 packageEn: "Golden Package + Audio Setup",
 isVerified: true,
 likes: 19,
 avatarBg: "bg-slate-100 text-slate-800 border-slate-200",
 tagAr: "مؤتمرات واجتماعات ",
 tagEn: "Corporate Medical Event",
 serviceRating: 5,
 foodRating: 4,
 images: [
 "https://lh3.googleusercontent.com/d/1KPdAMZFb0uo0189hM9_Nr-vH1mob2mKR", // Stage Sound
 "https://lh3.googleusercontent.com/d/1pyReoBiD3sKJSmx6A-aEpt6KACLWEmqA", // Seating Layout
 "https://lh3.googleusercontent.com/d/17ynaNXmwy5DrnPo1uwsvO9wMoEDe1pNW" // VIP Lounge
 ]
 },
 {
 id: "review-23",
 name: "منيرة المطيري",
 eventAr: "حفل زفاف عائلي وجمعة أخوات",
 eventEn: "Family Wedding Party",
 category: "wedding",
 textAr: "الكوشة كانت أسطورية ومجهزة بورود فخمة جداً! الطاولات والكراسي النابليون الذهبية أعطت القاعة فخامة الملوك. حقيقي كل صديقاتي سألوني عن اسم القاعة ورقم التواصل.",
 textEn: "The Kosha stage was legendary with luxury fresh roses! Napoleon golden chairs gave royal vibe. All my friends asked for the venue name and contact.",
 rating: 5,
 date: "2026-05-14",
 packageAr: "عرض الياقوت الماسي الشامل",
 packageEn: "Complete Diamond Package",
 isVerified: true,
 likes: 31,
 avatarBg: "bg-amber-100 text-amber-900 border-amber-200",
 tagAr: "فخامة كوشة الياقوت ",
 tagEn: "Royal Stage Kosha",
 serviceRating: 5,
 foodRating: 5,
 images: [
 "https://lh3.googleusercontent.com/d/1SED2cQu6gvqI-SWjEsTotPeLbNU1DcVj", // Kosha Flowers
 "https://lh3.googleusercontent.com/d/1Y3wmpg0C1XATbSZDVJTETFPZhXzFGFJ5", // Golden Chairs
 "https://lh3.googleusercontent.com/d/1uEbHbF-I9pu2QJkCNvHI_y-3rB-ERh5H" // Spotlights
 ]
 },
 {
 id: "review-24",
 name: "أبو خالد الثبيتي",
 eventAr: "حفل تخرج ابننا من كلية الطيران",
 eventEn: "Aviation Academy Graduation",
 category: "graduation",
 textAr: "مناسبة تخرج ابننا كانت ليلة لا تُنسى! البوفيه الماسي الـ 5 متر كان ملكياً بمعنى الكلمة، والمقبلات المشكلة والأطباق الساخنة حظيت بإعجاب المهنئين جميعاً.",
 textEn: "Our son's graduation was an unforgettable night! The 5-meter diamond buffet was truly royal, and hot savory dishes impressed all guests.",
 rating: 5,
 date: "2026-05-02",
 packageAr: "باقة الياقوت الماسي الـ 5 متر",
 packageEn: "5m Diamond Buffet Package",
 isVerified: true,
 likes: 27,
 avatarBg: "bg-sky-100 text-sky-900 border-sky-200",
 tagAr: "تخرج طيران ",
 tagEn: "Aviation Graduation",
 serviceRating: 5,
 foodRating: 5,
 images: [
 "https://lh3.googleusercontent.com/d/1sCJeaNNxxRb1NW65fKmCjequj_O1Rl47", // Open Buffet
 "https://lh3.googleusercontent.com/d/1zHwi4_YyA90w3Ag72FQE-wzHUPNV-gmm", // Hot Mains
 "https://lh3.googleusercontent.com/d/1GDlwVU-F4Q9c4UUYYQVWopxNJou4O9XS" // Hall Overview
 ]
 },
 {
 id: "review-25",
 name: "خالد بن منصور الحارثي",
 eventAr: "حفل عشاء ومأدبة تكريمية",
 eventEn: "VIP Banquet Honors",
 category: "family",
 textAr: "الخصوصية التامة والموقع الممتاز في أبحر الشمالية مع المواقف الواسعة جعلت حفل العشاء مريحاً جداً لكبار السن والعوائل. القهوة والشاي والمباشرين كانوا في القمة.",
 textEn: "Absolute privacy and great North Obhur location with wide parking made dinner banquet very comfortable for elders. Great coffee & hospitality.",
 rating: 5,
 date: "2026-04-28",
 packageAr: "باقة الضيافة الفاخرة + الفيلا",
 packageEn: "Hospitality + Villa",
 isVerified: true,
 likes: 24,
 avatarBg: "bg-emerald-100 text-emerald-900 border-emerald-200",
 tagAr: "راحة وخصوصية ",
 tagEn: "Comfort & Privacy",
 serviceRating: 5,
 foodRating: 5,
 images: [
 "https://lh3.googleusercontent.com/d/17ynaNXmwy5DrnPo1uwsvO9wMoEDe1pNW", // VIP Lounge
 "https://lh3.googleusercontent.com/d/1lvk3IhW3aXuZi5DvpRmXiffErw4JMQUw", // Parking
 "https://lh3.googleusercontent.com/d/1VLCkbDSStW0ZkR76oa0Tcpkb5HI3NmpL" // Night Facade
 ]
 },
 {
 id: "review-26",
 name: "شيماء السلمي",
 eventAr: "حفل غمرة واستقبال حنا",
 eventEn: "Henna Night & Ghumra Celebration",
 category: "engagement",
 textAr: "حفلة غمرتي بالقاعة كانت مليئة بالألوان والبهجة! الإضاءة والدي جي وتنسيق المسرح كان على حسب الطلب بالضبط. بجد القاعة تستاهل كل ريال يدفع فيها.",
 textEn: "My Henna party at the hall was vibrant and full of joy! Lighting, DJ, and stage setup were exactly as requested. Worth every single Rial.",
 rating: 5,
 date: "2026-04-19",
 packageAr: "باقة الياقوت الفضي + الدي جي",
 packageEn: "Silver Package + Full DJ",
 isVerified: true,
 likes: 18,
 avatarBg: "bg-purple-100 text-purple-900 border-purple-200",
 tagAr: "ليلة غمرة مميزة ",
 tagEn: "Vibrant Henna Night",
 serviceRating: 5,
 foodRating: 4,
 images: [
 "https://lh3.googleusercontent.com/d/1uEbHbF-I9pu2QJkCNvHI_y-3rB-ERh5H", // Spotlight Plants
 "https://lh3.googleusercontent.com/d/1KPdAMZFb0uo0189hM9_Nr-vH1mob2mKR", // Sound & Stage
 "https://lh3.googleusercontent.com/d/1tFux1WBcE9m4mawxL8gKjU-aQZzuLptJ" // Hospitality Sweets
 ]
 },
 {
 id: "review-27",
 name: "مهند العبدلي",
 eventAr: "حفل حناء وملكة عائلية",
 eventEn: "Family Henna & Contract Night",
 category: "wedding",
 textAr: "تنسيق رائع وسلاسة في الدخول والخروج. فريق الضيافة تعاملوا مع الأعداد الكبيرة بمنتهى الاحترافية والهدوء. جميع الضيوف أشادوا بجودة الطعام والحلويات.",
 textEn: "Wonderful coordination and smooth flow. Hospitality crew handled large guest numbers with calm professionalism. All guests praised food and dessert quality.",
 rating: 5,
 date: "2026-04-11",
 packageAr: "عرض الياقوت الذهبي",
 packageEn: "Golden Al-Yaqout Offer",
 isVerified: true,
 likes: 15,
 avatarBg: "bg-indigo-100 text-indigo-900 border-indigo-200",
 tagAr: "ضيافة احترافية ",
 tagEn: "Pro Hospitality",
 serviceRating: 5,
 foodRating: 5,
 images: [
 "https://lh3.googleusercontent.com/d/1pyReoBiD3sKJSmx6A-aEpt6KACLWEmqA", // Seating Layout
 "https://lh3.googleusercontent.com/d/1tFux1WBcE9m4mawxL8gKjU-aQZzuLptJ", // Sweets
 "https://lh3.googleusercontent.com/d/1sCJeaNNxxRb1NW65fKmCjequj_O1Rl47" // Buffet
 ]
 },
 {
 id: "review-28",
 name: "وفاء البقمي",
 eventAr: "حفل ترقية وتقدير وظيفي",
 eventEn: "Career Promotion Honors Party",
 category: "graduation",
 textAr: "احتفلنا بترقية زميلتنا وكان خيار القاعة موفقاً جداً. البوفيه نال إعجاب الحاضرين بالأصناف الفاخرة والديكور كان أنيقاً ومرتباً. ننصح بها بقوة لكل المناسبات.",
 textEn: "We celebrated our colleague's career promotion and the venue choice was perfect. Gourmet buffet and tidy elegant decor. Highly recommend for all occasions.",
 rating: 5,
 date: "2026-03-30",
 packageAr: "عرض الياقوت الماسي الـ 3 متر",
 packageEn: "3m Diamond Offer",
 isVerified: true,
 likes: 20,
 avatarBg: "bg-teal-100 text-teal-900 border-teal-200",
 tagAr: "احتفال ترقية ",
 tagEn: "Career Honors",
 serviceRating: 5,
 foodRating: 5,
 images: [
 "https://lh3.googleusercontent.com/d/1zHwi4_YyA90w3Ag72FQE-wzHUPNV-gmm", // Hot Chafing Dishes
 "https://lh3.googleusercontent.com/d/1sCJeaNNxxRb1NW65fKmCjequj_O1Rl47", // Buffet Display
 "https://lh3.googleusercontent.com/d/1pyReoBiD3sKJSmx6A-aEpt6KACLWEmqA" // Seating
 ]
 },
 {
 id: "review-29",
 name: "أ. فيصل الجحدلي",
 eventAr: "حفل جمعة عائلية وإفطار رمضاني",
 eventEn: "Annual Family Gathering & Iftar",
 category: "family",
 textAr: "جمعتنا العائلية السنوية في قاعة الياقوت كانت راقية جداً. المباشرون كانوا يقدمون القهوة والمشروبات الباردة والساخنة بابتسامة وترحاب طوال الليلة.",
 textEn: "Our annual family gathering at Al-Yaqout was ultra refined. Hosts served coffee and cold/hot drinks with smiles all evening long.",
 rating: 5,
 date: "2026-03-22",
 packageAr: "باقة الضيافة المفتوحة",
 packageEn: "Open Hospitality Package",
 isVerified: true,
 likes: 23,
 avatarBg: "bg-rose-100 text-rose-900 border-rose-200",
 tagAr: "جمعة عائلية دافئة ",
 tagEn: "Warm Family Gathering",
 serviceRating: 5,
 foodRating: 5,
 images: [
 "https://lh3.googleusercontent.com/d/17ynaNXmwy5DrnPo1uwsvO9wMoEDe1pNW", // VIP Lounge
 "https://lh3.googleusercontent.com/d/1u698sHYxPuQE6bAdFeCGkCaloh0-IMFn", // Outdoor Lawn
 "https://lh3.googleusercontent.com/d/1tFux1WBcE9m4mawxL8gKjU-aQZzuLptJ" // Sweets
 ]
 },
 {
 id: "review-30",
 name: "غادة الغامدي",
 eventAr: "حفل زفاف ملكي فاخر",
 eventEn: "Grand Royal Wedding",
 category: "wedding",
 textAr: "كل تفصيلة من دخلة العروس حتى العشاء كانت مبهرة ومتقنة. الإشراف الفندقي متواجد في كل زاوية، والتعامل مرن وراقي. القاعة تجسد الفخامة الحقيقية.",
 textEn: "Every detail from bride entrance to dinner banquet was mesmerizing and precise. Hotel-grade supervisors everywhere, classy and smooth execution.",
 rating: 5,
 date: "2026-03-15",
 packageAr: "الباقة الملكية الفاخرة الشاملة",
 packageEn: "Grand Royal Complete Package",
 isVerified: true,
 likes: 42,
 avatarBg: "bg-amber-100 text-amber-900 border-amber-200",
 tagAr: "ليلة العمر الملكية ",
 tagEn: "Royal Dream Night",
 serviceRating: 5,
 foodRating: 5,
 images: [
 "https://lh3.googleusercontent.com/d/11QsUL4wkn-NRTA_ygmX8xc_meHStWPHC", // Mirror Runway
 "https://lh3.googleusercontent.com/d/1GDlwVU-F4Q9c4UUYYQVWopxNJou4O9XS", // Royal Hall
 "https://lh3.googleusercontent.com/d/1SED2cQu6gvqI-SWjEsTotPeLbNU1DcVj" // Flowers
 ]
 }
];

const RenderTestimonialCard = ({
 t,
 isArabic,
 likedReviews,
 handleLike,
 setZoomImage,
 isSpotlight = false,
}: {
 t: Testimonial;
 isArabic: boolean;
 likedReviews: string[];
 handleLike: (id: string) => void;
 setZoomImage: (url: string) => void;
 isSpotlight?: boolean;
}) => {
 const hasImages = t.images && t.images.length > 0;
 return (
 <div
 className={`bg-white border rounded-2xl sm:rounded-3xl p-3.5 sm:p-6 flex flex-col justify-between space-y-2.5 sm:space-y-4 transition-all duration-300 relative overflow-hidden group h-full ${
 isSpotlight
 ? "border-blue-400 shadow-lg sm:shadow-xl ring-2 ring-blue-500/20 bg-gradient-to-br from-white via-blue-50/20 to-white"
 : hasImages
 ? "border-slate-200 border-l-4 border-l-blue-500/80 shadow-xs hover:border-blue-300 hover:shadow-md"
 : "border-slate-200 bg-gradient-to-br from-white to-slate-50/40 shadow-xs hover:border-blue-300 hover:shadow-md"
 }`}
 >
 {/* Abstract decorative circle */}
 <div className="absolute -top-10 -right-10 w-20 h-20 sm:w-24 sm:h-24 bg-blue-500/5 rounded-full group-hover:scale-125 transition-transform duration-500 pointer-events-none" />

 <div className="space-y-2 sm:space-y-3.5 relative z-10">
 {/* Header info */}
 <div className="flex justify-between items-start gap-2">
 <div className="flex items-center gap-2.5">
 <div
 className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full border flex items-center justify-center font-extrabold text-[10px] sm:text-xs shadow-xs shrink-0 ${
 t.avatarBg || "bg-slate-100 border-slate-200 text-slate-700"
 }`}
 >
 {t.name
 .split(" ")
 .map((n) => n[0])
 .join("")
 .slice(0, 2)}
 </div>
 <div>
 <div className="flex flex-wrap items-center gap-1 sm:gap-1.5">
 <span className="font-extrabold text-[11px] sm:text-xs text-slate-800 block leading-tight">
 {t.name}
 </span>
 {(t.tagAr || t.tagEn) && (
 <span className="text-[8px] sm:text-[9px] bg-blue-600/10 text-blue-700 font-extrabold px-1.5 py-0.5 rounded-md leading-none border border-blue-600/20">
 {isArabic ? t.tagAr : t.tagEn}
 </span>
 )}
 </div>
 <span className="text-[9px] sm:text-[10px] text-blue-600 font-semibold flex items-center gap-0.5 mt-0.5">
 <Award className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-blue-500" />
 {isArabic ? t.eventAr : t.eventEn}
 </span>
 </div>
 </div>

 <span className="text-[8px] sm:text-[9px] text-slate-400 font-mono font-bold shrink-0 bg-slate-50 border border-slate-100 rounded px-1 sm:px-1.5 py-0.5">
 {t.date}
 </span>
 </div>

 {/* Stars and verified label */}
 <div className="flex items-center justify-between border-y border-slate-100 py-1.5 sm:py-2.5">
 <div className="flex items-center gap-1 sm:gap-1.5">
 <div className="flex items-center gap-0.5">
 {[...Array(5)].map((_, i) => (
 <Star
 key={i}
 className={`w-3 h-3 sm:w-3.5 sm:h-3.5 ${
 i < t.rating ? "fill-amber-400 text-amber-400" : "text-slate-200"
 }`}
 />
 ))}
 </div>
 <span className="text-[9px] sm:text-[10px] font-mono font-bold text-slate-700">
 {t.rating.toFixed(1)}
 </span>
 </div>

 {t.isVerified && (
 <span className="text-[8px] sm:text-[9px] bg-emerald-50 text-emerald-600 font-extrabold px-1.5 sm:px-2 py-0.5 rounded-full border border-emerald-100 flex items-center gap-0.5 sm:gap-1">
 <CheckCircle className="w-2.5 h-2.5 text-emerald-500 fill-emerald-500/10" />
 {isArabic ? "مستضيف تم التحقق منه" : "Verified Event Host"}
 </span>
 )}
 </div>

 {/* Criteria Ratings Indexes */}
 <div className="grid grid-cols-2 gap-1.5 sm:gap-2 text-[8px] sm:text-[9px] text-slate-500 bg-slate-50/70 rounded-lg sm:rounded-xl p-1.5 sm:p-2 border border-slate-100/60">
 <div className="flex justify-between items-center">
 <span className="text-slate-400">{isArabic ? "الخدمة والتنسيق" : "Service & Org"}</span>
 <span className="font-bold text-slate-700 font-mono">
 {(t.serviceRating || t.rating || 5).toFixed(1)}/5
 </span>
 </div>
 <div className="flex justify-between items-center border-l border-slate-100 pl-1.5 sm:pl-2">
 <span className="text-slate-400">{isArabic ? "البوفيه والضيافة" : "Food & Buffet"}</span>
 <span className="font-bold text-slate-700 font-mono">
 {(t.foodRating || t.rating || 5).toFixed(1)}/5
 </span>
 </div>
 </div>

 {/* Content body review text */}
 <div className="relative pt-0.5">
 <Quote className="absolute -top-3 -right-1.5 w-5 h-5 sm:w-7 sm:h-7 text-blue-500/10 pointer-events-none" />
 <p
 className={`${
 isSpotlight
 ? "text-xs sm:text-sm font-semibold text-slate-800"
 : hasImages
 ? "text-[11px] sm:text-xs text-slate-600"
 : "text-xs sm:text-[13px] font-medium text-slate-700"
 } leading-snug sm:leading-relaxed italic pr-1.5 sm:pr-2 relative z-10`}
 >
 {isArabic ? t.textAr : t.textEn}
 </p>
 </div>

 {/* Attached event photos display */}
 {hasImages && t.images && (
 <div className="space-y-1.5 sm:space-y-2 pt-0.5 relative z-10">
 {t.images.length === 1 ? (
 <div
 onClick={() => setZoomImage(t.images![0])}
 className="relative h-28 sm:h-44 w-full rounded-xl sm:rounded-2xl overflow-hidden border border-slate-100 cursor-zoom-in group/img shadow-xs bg-slate-50"
 >
 <img
 src={t.images[0]}
 srcSet={getImageSrcSet(t.images[0])}
 sizes="(max-width: 640px) 100vw, 500px"
 loading="lazy"
 decoding="async"
 alt="Event highlight"
 referrerPolicy="no-referrer"
 className="w-full h-full object-cover group-hover/img:scale-105 transition-transform duration-500"
 />
 <div className="absolute top-2 right-2 sm:top-3 sm:right-3 bg-slate-900/60 backdrop-blur-md text-white text-[9px] sm:text-[10px] font-bold px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full flex items-center gap-1 shadow-xs opacity-0 group-hover/img:opacity-100 transition-opacity">
 <Eye className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
 <span>{isArabic ? "تكبير" : "Zoom"}</span>
 </div>
 </div>
 ) : (
 <div className="grid grid-cols-12 gap-1.5 sm:gap-2">
 <div
 onClick={() => setZoomImage(t.images![0])}
 className="col-span-8 relative h-24 sm:h-36 rounded-xl sm:rounded-2xl overflow-hidden border border-slate-100 cursor-zoom-in group/img shadow-xs bg-slate-50"
 >
 <img
 src={t.images[0]}
 srcSet={getImageSrcSet(t.images[0])}
 sizes="(max-width: 640px) 100vw, 400px"
 loading="lazy"
 decoding="async"
 alt="Event highlight"
 referrerPolicy="no-referrer"
 className="w-full h-full object-cover group-hover/img:scale-105 transition-transform duration-500"
 />
 </div>

 <div className="col-span-4 flex flex-col gap-1.5 sm:gap-2">
 {t.images.slice(1, 3).map((img, idx) => (
 <div
 key={idx}
 onClick={() => setZoomImage(img)}
 className="relative flex-1 h-[calc(48px-3px)] sm:h-[calc(72px-4px)] rounded-xl overflow-hidden border border-slate-100 cursor-zoom-in group/img shadow-xs bg-slate-50"
 >
 <img
 src={img}
 srcSet={getImageSrcSet(img)}
 sizes="(max-width: 640px) 50vw, 200px"
 loading="lazy"
 decoding="async"
 alt="Event attachment"
 referrerPolicy="no-referrer"
 className="w-full h-full object-cover group-hover/img:scale-105 transition-transform duration-500"
 />
 <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover/img:opacity-100 transition-opacity flex items-center justify-center">
 <Eye className="w-3.5 h-3.5 text-white" />
 </div>
 </div>
 ))}
 </div>
 </div>
 )}
 </div>
 )}
 </div>

 {/* Footer info: Package and likes */}
 <div className="border-t border-slate-100 pt-2 sm:pt-3 flex justify-between items-center text-[9px] sm:text-[10px] relative z-10">
 <div>
 <span className="text-slate-400 block uppercase tracking-wider text-[7px] sm:text-[8px] font-mono">
 {isArabic ? "الباقة المحجوزة:" : "EVENT PACKAGE:"}
 </span>
 <span className="font-extrabold text-slate-700 block text-[8px] sm:text-[9px] mt-0.5">
 {isArabic ? t.packageAr : t.packageEn}
 </span>
 </div>

 <button
 onClick={() => handleLike(t.id)}
 className={`px-2 py-1 sm:px-2.5 sm:py-1.5 rounded-lg border transition-all flex items-center gap-1 sm:gap-1.5 font-bold cursor-pointer ${
 likedReviews.includes(t.id)
 ? "bg-blue-50 border-blue-200 text-blue-600 shadow-xs"
 : "bg-slate-50 border-slate-200 text-slate-500 hover:text-slate-800"
 }`}
 >
 <ThumbsUp className={`w-2.5 h-2.5 sm:w-3 sm:h-3 ${likedReviews.includes(t.id) ? "fill-blue-500" : ""}`} />
 <span className="font-mono text-[8px] sm:text-[9px]">{t.likes}</span>
 </button>
 </div>
 </div>
 );
};

export default function TestimonialsSection({ isArabic, onNavigate }: { isArabic: boolean; onNavigate?: (page: string) => void }) {
  const [copiedLocation, setCopiedLocation] = useState(false);
 const toast = useToast();
 const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
 const [activeCategory, setActiveCategory] = useState<"all" | "graduation" | "engagement" | "wedding" | "family">("all");
 const [sortBy, setSortBy] = useState<"recent" | "highest" | "helpful" | "photos">("recent");
 const [likedReviews, setLikedReviews] = useState<string[]>([]);
 const [zoomImage, setZoomImage] = useState<string | null>(null);

 // Testimonial Carousel View Mode State
 const [viewMode, setViewMode] = useState<"carousel" | "grid">("carousel");
 const [carouselIndex, setCarouselIndex] = useState(0);
 const [isAutoPlaying, setIsAutoPlaying] = useState(true);
 const [slideDirection, setSlideDirection] = useState<"left" | "right">("right");

 // Review Submission Modal State
 const [isModalOpen, setIsModalOpen] = useState(false);
 const [newReview, setNewReview] = useState({
 name: "",
 category: "graduation" as const,
 eventText: "",
 packageText: "عرض الياقوت الماسي",
 rating: 5,
 text: "",
 images: [] as string[]
 });
 const [submitSuccess, setSubmitSuccess] = useState(false);

 // Load reviews from local storage or set defaults with image hydration
 useEffect(() => {
 const saved = localStorage.getItem("alyaqout_testimonials");
 if (saved) {
 try {
 const parsed: Testimonial[] = JSON.parse(saved);
 const hydrated = parsed.map((t) => {
 const match = DEFAULT_TESTIMONIALS.find((d) => d.id === t.id);
 if (match && match.images) {
 return {
 ...t,
 images: match.images
 };
 }
 if (!t.images || t.images.length === 0) {
 return {
 ...t,
 images: [IMAGES.interior, IMAGES.buffet]
 };
 }
 return t;
 });

 // Merge any new DEFAULT_TESTIMONIALS missing in saved storage
 const missingDefaults = DEFAULT_TESTIMONIALS.filter(d => !hydrated.some(h => h.id === d.id));
 const combined = [...hydrated, ...missingDefaults];

 setTestimonials(combined);
 localStorage.setItem("alyaqout_testimonials", JSON.stringify(combined));
 } catch (e) {
 setTestimonials(DEFAULT_TESTIMONIALS);
 localStorage.setItem("alyaqout_testimonials", JSON.stringify(DEFAULT_TESTIMONIALS));
 }
 } else {
 setTestimonials(DEFAULT_TESTIMONIALS);
 localStorage.setItem("alyaqout_testimonials", JSON.stringify(DEFAULT_TESTIMONIALS));
 }

 const savedLikes = localStorage.getItem("alyaqout_liked_reviews");
 if (savedLikes) {
 try {
 setLikedReviews(JSON.parse(savedLikes));
 } catch (e) {}
 }
 }, []);

 // Filter & sort reviews
 const filteredAndSortedTestimonials = testimonials
 .filter(t => activeCategory === "all" || t.category === activeCategory)
 .filter(t => sortBy !== "photos" || (t.images && t.images.length > 0))
 .sort((a, b) => {
 if (sortBy === "highest") {
 return b.rating - a.rating;
 }
 if (sortBy === "helpful") {
 return b.likes - a.likes;
 }
 // "recent" or "photos" (fallback to recent sort)
 return b.date.localeCompare(a.date);
 });

 // Reset carousel index when category or sorting options change
 useEffect(() => {
 setCarouselIndex(0);
 }, [activeCategory, sortBy]);

 // Carousel Auto-play timer
 useEffect(() => {
 if (viewMode !== "carousel" || !isAutoPlaying || filteredAndSortedTestimonials.length <= 1) return;
 const timer = setInterval(() => {
 setSlideDirection("right");
 setCarouselIndex((prev) => (prev + 1) % filteredAndSortedTestimonials.length);
 }, 4800);
 return () => clearInterval(timer);
 }, [viewMode, isAutoPlaying, carouselIndex, filteredAndSortedTestimonials.length]);

 // Carousel Next/Prev slide handlers
 const handleNextSlide = () => {
 setSlideDirection("right");
 setCarouselIndex((prev) => (prev + 1) % (filteredAndSortedTestimonials.length || 1));
 };

 const handlePrevSlide = () => {
 setSlideDirection("left");
 setCarouselIndex((prev) => (prev - 1 + (filteredAndSortedTestimonials.length || 1)) % (filteredAndSortedTestimonials.length || 1));
 };

 // Stat metrics calculations
 const totalReviewsCount = testimonials.length;
 const averageRating = (testimonials.reduce((acc, curr) => acc + curr.rating, 0) / totalReviewsCount).toFixed(1);
 const fiveStarPercentage = Math.round(
 (testimonials.filter((t) => t.rating === 5).length / totalReviewsCount) * 100
 );
 const recommendPercentage = Math.round(
 (testimonials.filter((t) => t.rating >= 4).length / totalReviewsCount) * 100
 );

 // Image upload handler
 const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
 if (!e.target.files) return;
 const files = Array.from(e.target.files) as File[];
 const currentCount = newReview.images.length;
 const remaining = 3 - currentCount;
 if (remaining <= 0) {
 toast.warning(
 "You can attach up to 3 photos maximum.",
 "يمكنك إرفاق ٣ صور كحد أقصى.",
 "Limit Exceeded",
 "تجاوز الحد المسموح"
 );
 return;
 }

 const filesToProcess = files.slice(0, remaining);

 filesToProcess.forEach((file) => {
 if (file.size > 2 * 1024 * 1024) {
 toast.error(
 "Sorry, each image size should not exceed 2MB.",
 "عذراً، حجم كل صورة يجب أن لا يتجاوز ٢ ميجابايت.",
 "File Too Large",
 "الملف كبير جداً"
 );
 return;
 }
 const reader = new FileReader();
 reader.onloadend = () => {
 if (typeof reader.result === "string") {
 setNewReview((prev) => ({
 ...prev,
 images: [...prev.images, reader.result as string]
 }));
 }
 };
 reader.readAsDataURL(file);
 });
 };

 const removeUploadedImage = (index: number) => {
 setNewReview((prev) => ({
 ...prev,
 images: prev.images.filter((_, i) => i !== index)
 }));
 };

 // Like handler
 const handleLike = (id: string) => {
 if (likedReviews.includes(id)) {
 // Unlike
 const updatedLikes = likedReviews.filter(item => item !== id);
 setLikedReviews(updatedLikes);
 localStorage.setItem("alyaqout_liked_reviews", JSON.stringify(updatedLikes));

 const updatedTestimonials = testimonials.map(t => {
 if (t.id === id) {
 return { ...t, likes: Math.max(0, t.likes - 1) };
 }
 return t;
 });
 setTestimonials(updatedTestimonials);
 localStorage.setItem("alyaqout_testimonials", JSON.stringify(updatedTestimonials));
 } else {
 // Like
 const updatedLikes = [...likedReviews, id];
 setLikedReviews(updatedLikes);
 localStorage.setItem("alyaqout_liked_reviews", JSON.stringify(updatedLikes));

 const updatedTestimonials = testimonials.map(t => {
 if (t.id === id) {
 return { ...t, likes: t.likes + 1 };
 }
 return t;
 });
 setTestimonials(updatedTestimonials);
 localStorage.setItem("alyaqout_testimonials", JSON.stringify(updatedTestimonials));
 }
 };

 // Submit handler
 const handleSubmitReview = (e: React.FormEvent) => {
 e.preventDefault();
 if (!newReview.name.trim() || !newReview.text.trim()) return;

 const colors = [
 "bg-blue-50 text-blue-700 border-blue-100",
 "bg-indigo-50 text-indigo-700 border-indigo-100",
 "bg-amber-50 text-amber-700 border-amber-100",
 "bg-teal-50 text-teal-700 border-teal-100",
 "bg-rose-50 text-rose-700 border-rose-100",
 "bg-purple-50 text-purple-700 border-purple-100",
 "bg-pink-50 text-pink-700 border-pink-100",
 "bg-emerald-50 text-emerald-700 border-emerald-100",
 "bg-violet-50 text-violet-700 border-violet-100",
 "bg-fuchsia-50 text-fuchsia-700 border-fuchsia-100",
 "bg-cyan-50 text-cyan-700 border-cyan-100"
 ];
 const randomColor = colors[Math.floor(Math.random() * colors.length)];

 const addedReview: Testimonial = {
 id: `custom-${Date.now()}`,
 name: newReview.name,
 eventAr: newReview.eventText || (newReview.category === "graduation" ? "حفل تخرج" : newReview.category === "engagement" ? "حفل خطوبة" : newReview.category === "wedding" ? "حفل زواج" : "مناسبة عائلية خاصة"),
 eventEn: newReview.category === "graduation" ? "Graduation Celebration" : newReview.category === "engagement" ? "Engagement Party" : newReview.category === "wedding" ? "Wedding Night" : "Special Event",
 category: newReview.category,
 textAr: newReview.text,
 textEn: newReview.text, // Simple fallback duplicate
 rating: newReview.rating,
 date: new Date().toISOString().split("T")[0],
 packageAr: newReview.packageText || "باقة مخصصة اختيارية",
 packageEn: "Custom Curated Package",
 isVerified: true, // We verify live submissions for the preview experience
 likes: 0,
 avatarBg: randomColor,
 tagAr: "تقييم ضيف متميز ",
 tagEn: "Honored Guest Review",
 serviceRating: newReview.rating,
 foodRating: newReview.rating,
 images: newReview.images.length > 0 ? newReview.images : [IMAGES.interior, IMAGES.buffet]
 };

 const updated = [addedReview, ...testimonials];
 setTestimonials(updated);
 localStorage.setItem("alyaqout_testimonials", JSON.stringify(updated));

 setSubmitSuccess(true);
 toast.success(
 "Your review has been published with attached photos!",
 "تم نشر تقييمك بنجاح مع الصور المرفقة!",
 "Review Published",
 "تم النشر بنجاح"
 );

 setTimeout(() => {
 setIsModalOpen(false);
 setSubmitSuccess(false);
 setNewReview({
 name: "",
 category: "graduation",
 eventText: "",
 packageText: "عرض الياقوت الماسي",
 rating: 5,
 text: "",
 images: []
 });
 }, 1500);
 };

 return (
 <div id="testimonials-block" className="space-y-5 sm:space-y-10" style={{ direction: isArabic ? "rtl" : "ltr" }}>

      {/* Highlighted Premium Location Banner for Al-Yaqout Hall */}
      <div className="bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 text-white rounded-2xl sm:rounded-3xl p-5 sm:p-7 shadow-xl border border-blue-900/60 relative overflow-hidden group">
        {/* Ambient Background Glow */}
        <div className="absolute -top-24 -right-24 w-60 h-60 bg-blue-600/20 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute -bottom-24 -left-24 w-60 h-60 bg-emerald-600/15 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          {/* Left Column: Location Info */}
          <div className="space-y-3 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                <span>{isArabic ? "موقع القاعة المعتمد والوصول المباشر" : "Verified Location & Direct Route"}</span>
              </span>
              <span className="px-2.5 py-1 rounded-full text-[11px] font-extrabold bg-blue-500/20 text-blue-300 border border-blue-500/30">
                📍 أبحر الشمالية
              </span>
            </div>

            <div>
              <h3 className="text-lg sm:text-2xl font-black font-serif text-white flex items-center gap-2">
                <MapPin className="w-6 h-6 text-rose-400 animate-bounce shrink-0" />
                <span>{CONTACT_INFO.locationAr}</span>
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 mt-1 leading-relaxed">
                {isArabic
                  ? "موقع حيوى ومميز وسهل الوصول من جميع أحياء جدة، يقع بـ حي أبحر الشمالية على طريق الملك سعود خلف محطة بترومين مباشرة."
                  : "Conveniently situated in North Obhur, King Saud Road, behind Petromin station, with effortless highway access."}
              </p>
            </div>

            {/* Address Badges Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
              <div className="bg-white/5 backdrop-blur-md border border-white/10 p-2.5 rounded-xl text-right sm:text-center">
                <span className="text-[10px] text-slate-400 block font-medium">{isArabic ? "المدينة" : "City"}</span>
                <span className="text-xs font-extrabold text-blue-300">🏙️ {CONTACT_INFO.cityAr || "جدة"}</span>
              </div>
              <div className="bg-white/5 backdrop-blur-md border border-white/10 p-2.5 rounded-xl text-right sm:text-center">
                <span className="text-[10px] text-slate-400 block font-medium">{isArabic ? "الحي" : "District"}</span>
                <span className="text-xs font-extrabold text-emerald-300">📍 {CONTACT_INFO.districtAr || "أبحر الشمالية"}</span>
              </div>
              <div className="bg-white/5 backdrop-blur-md border border-white/10 p-2.5 rounded-xl text-right sm:text-center">
                <span className="text-[10px] text-slate-400 block font-medium">{isArabic ? "الشارع الرئيسي" : "Street"}</span>
                <span className="text-xs font-extrabold text-amber-300">🛣️ {CONTACT_INFO.streetAr || "طريق الملك سعود"}</span>
              </div>
              <div className="bg-white/5 backdrop-blur-md border border-white/10 p-2.5 rounded-xl text-right sm:text-center">
                <span className="text-[10px] text-slate-400 block font-medium">{isArabic ? "علامة مميزة" : "Landmark"}</span>
                <span className="text-xs font-extrabold text-rose-300">⛽ {CONTACT_INFO.landmarkAr || "خلف محطة بترومين"}</span>
              </div>
            </div>
          </div>

          {/* Right Column: Actions */}
          <div className="w-full lg:w-auto flex flex-col sm:flex-row lg:flex-col gap-2.5 shrink-0 justify-center">
            <a
              href={CONTACT_INFO.googleMapsUrl || "https://maps.google.com/?q=21.7589,39.1174"}
              target="_blank"
              rel="noreferrer"
              className="flex-1 py-3 px-5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-extrabold text-xs rounded-xl shadow-lg shadow-blue-900/40 border border-blue-400/30 transition-all transform hover:-translate-y-0.5 active:scale-95 flex items-center justify-center gap-2 cursor-pointer text-center"
            >
              <Navigation className="w-4 h-4 fill-current" />
              <span>{isArabic ? "افتح في خرائط جوجل (Google Maps)" : "Navigate in Google Maps"}</span>
            </a>

            <button
              onClick={() => {
                navigator.clipboard.writeText(CONTACT_INFO.locationAr);
                setCopiedLocation(true);
                toast.success("تم نسخ العنوان كاملاً بنجاح!", "Address copied to clipboard!");
                setTimeout(() => setCopiedLocation(false), 3000);
              }}
              className="flex-1 py-2.5 px-4 bg-slate-800/90 hover:bg-slate-800 border border-slate-700 hover:border-slate-500 text-slate-200 hover:text-white font-bold text-xs rounded-xl transition flex items-center justify-center gap-2 cursor-pointer text-center"
            >
              {copiedLocation ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4 text-slate-400" />}
              <span>{copiedLocation ? (isArabic ? "تم نسخ العنوان! ✅" : "Copied! ✅") : (isArabic ? "نسخ العنوان بالكامل 📋" : "Copy Full Address 📋")}</span>
            </button>

            <a
              href={`${CONTACT_INFO.whatsapp}?text=${encodeURIComponent("مرحباً، أريد رابط موقع قاعة الياقوت على الخريطة في حي أبحر الشمالية")}`}
              target="_blank"
              rel="noreferrer"
              className="flex-1 py-2.5 px-4 bg-emerald-600/20 hover:bg-emerald-600/30 border border-emerald-500/40 text-emerald-300 font-bold text-xs rounded-xl transition flex items-center justify-center gap-2 cursor-pointer text-center"
            >
              <MessageSquare className="w-4 h-4" />
              <span>{isArabic ? "اطلب الموقع عبر الواتساب 💬" : "Request Location via WhatsApp 💬"}</span>
            </a>
          </div>
        </div>
      </div>

 
 {/* Top Banner with Stats Dashboard */}
 <div className="bg-white border border-slate-200/80 rounded-2xl sm:rounded-3xl p-4 sm:p-8 shadow-sm grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-8 items-center">
 
 {/* Rating Metrics Left */}
 <div className="md:col-span-4 text-center space-y-3 md:border-l md:border-slate-100 last:border-l-0 pl-0 md:pl-6">
 <span className="text-[10px] uppercase font-mono tracking-wider text-blue-600 font-extrabold block">
 {isArabic ? "التقييم العام المعتمد" : "VERIFIED RATING SCORE"}
 </span>
 <div className="space-y-1">
 <span className="text-5xl md:text-6xl font-black font-sans text-slate-900 block leading-none">
 {averageRating}
 </span>
 <div className="flex justify-center gap-1">
 {[...Array(5)].map((_, i) => (
 <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
 ))}
 </div>
 </div>
 <p className="text-[11px] text-slate-500 font-medium">
 {isArabic 
 ? `مرتكز على ${totalReviewsCount} تجربة حقيقية تم التحقق منها` 
 : `Based on ${totalReviewsCount} genuine verified experiences`}
 </p>
 </div>

 {/* Breakdown Center */}
 <div className="md:col-span-5 space-y-3">
 <span className="text-[10px] uppercase font-mono tracking-wider text-slate-400 font-extrabold block">
 {isArabic ? "تفاصيل جودة الخدمة والمرافق" : "HOSPITALITY RATINGS INDEX"}
 </span>
 
 <div className="space-y-2.5">
 {/* Row 1: 5 Star */}
 <div className="flex items-center gap-3 text-xs">
 <span className="w-8 text-slate-500 font-mono text-[11px] font-bold">5 </span>
 <div className="flex-1 bg-slate-100 h-2.5 rounded-full overflow-hidden">
 <div className="bg-amber-400 h-full rounded-full" style={{ width: `${fiveStarPercentage}%` }}></div>
 </div>
 <span className="w-10 text-slate-400 font-mono text-[11px] text-left">{fiveStarPercentage}%</span>
 </div>

 {/* Row 2: Recommend rate */}
 <div className="flex items-center gap-3 text-xs">
 <span className="w-8 text-slate-500 font-mono text-[11px] font-bold">4 </span>
 <div className="flex-1 bg-slate-100 h-2.5 rounded-full overflow-hidden">
 <div className="bg-amber-400/70 h-full rounded-full" style={{ width: `${100 - fiveStarPercentage}%` }}></div>
 </div>
 <span className="w-10 text-slate-400 font-mono text-[11px] text-left">{100 - fiveStarPercentage}%</span>
 </div>

 {/* Row 3: Recommend text */}
 <div className="pt-2 border-t border-slate-100 text-[11px] text-slate-600 flex items-center gap-2 font-medium">
 <div className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-ping"></div>
 <span>
 {isArabic 
 ? ` ينصح به بنسبة ${recommendPercentage}% من مستخدمي القاعة لعام ٢٠٢٦!` 
 : ` Recommended by ${recommendPercentage}% of host families in 2026!`}
 </span>
 </div>
 </div>
 </div>

 {/* CTA Button Right */}
 <div className="md:col-span-3 text-center md:text-left flex flex-col items-center justify-center space-y-3">
 <div className="text-right sm:text-center md:text-left space-y-1">
 <span className="text-xs font-extrabold text-slate-800 block">
 {isArabic ? "هل استضفت مناسبتك لدينا؟" : "Did you host with us?"}
 </span>
 <span className="text-[10px] text-slate-500 block leading-relaxed">
 {isArabic ? "رأيك يهمنا ويساعد عائلات أخرى في التخطيط لليلتهم الكبرى." : "Your feedback helps other families plan their royal nights."}
 </span>
 </div>

 <button
 onClick={() => setIsModalOpen(true)}
 className="w-full py-2.5 px-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-extrabold text-xs rounded-xl shadow-md shadow-blue-100 hover:shadow-lg transition-all duration-300 hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
 >
 <PlusCircle className="w-4 h-4" />
 {isArabic ? "اكتب تقييمك وتجربتك" : "Write Your Experience"}
 </button>
 </div>
 </div>

 {/* Filter and Category Pills Row */}
 <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-slate-200 pb-3">
 <div className="flex items-center gap-2 self-start sm:self-center">
 <Filter className="w-4 h-4 text-slate-400" />
 <span className="text-xs font-bold text-slate-600">
 {isArabic ? "تصفية الآراء حسب نوع المناسبة:" : "Filter reviews by occasion:"}
 </span>
 </div>

 <div className="flex flex-wrap gap-1.5 justify-center">
 {[
 { id: "all", labelAr: "الكل", labelEn: "All Reviews" },
 { id: "graduation", labelAr: " التخرج", labelEn: " Graduations" },
 { id: "engagement", labelAr: " الخطوبة", labelEn: " Engagements" },
 { id: "wedding", labelAr: " الزواج والملكة", labelEn: " Weddings" },
 { id: "family", labelAr: " المناسبات الخاصة", labelEn: " Private Parties" }
 ].map((cat) => (
 <button
 key={cat.id}
 onClick={() => setActiveCategory(cat.id as any)}
 className={`px-3 py-1.5 rounded-full text-[11px] font-bold transition-all duration-300 cursor-pointer ${
 activeCategory === cat.id
 ? "bg-blue-600 text-white shadow-md shadow-blue-100"
 : "bg-slate-50 text-slate-600 border border-slate-200 hover:bg-slate-100"
 }`}
 >
 {isArabic ? cat.labelAr : cat.labelEn}
 </button>
 ))}
 </div>
 </div>

 {/* Testimonials Grid Layout */}
 {/* Sorting & Preferences Toolbar + View Mode Toggle */}
 <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-slate-50/50 border border-slate-200/60 rounded-2xl p-3 sm:px-4">
 <div className="flex flex-wrap items-center gap-3">
 <div className="flex items-center gap-2">
 <SlidersHorizontal className="w-3.5 h-3.5 text-slate-400" />
 <span className="text-xs font-bold text-slate-600">
 {isArabic ? "خيارات الترتيب والعرض:" : "Sort & display options:"}
 </span>
 </div>

 {/* View Mode Switcher */}
 <div className="flex items-center gap-1 bg-white border border-slate-200 p-1 rounded-xl shadow-xs">
 <button
 onClick={() => setViewMode("carousel")}
 className={`px-2.5 py-1 rounded-lg text-[11px] font-extrabold transition-all flex items-center gap-1.5 cursor-pointer ${
 viewMode === "carousel"
 ? "bg-blue-600 text-white shadow-sm"
 : "text-slate-500 hover:text-slate-800"
 }`}
 title={isArabic ? "عرض الكاروسيل التفاعلي" : "Carousel View"}
 >
 <Sparkles className="w-3 h-3" />
 <span>{isArabic ? "الكاروسيل" : "Carousel"}</span>
 </button>
 <button
 onClick={() => setViewMode("grid")}
 className={`px-2.5 py-1 rounded-lg text-[11px] font-extrabold transition-all flex items-center gap-1.5 cursor-pointer ${
 viewMode === "grid"
 ? "bg-blue-600 text-white shadow-sm"
 : "text-slate-500 hover:text-slate-800"
 }`}
 title={isArabic ? "عرض شبكة التقييمات" : "Grid View"}
 >
 <LayoutGrid className="w-3 h-3" />
 <span>{isArabic ? "الشبكة" : "Grid"}</span>
 </button>
 </div>
 </div>

 <div className="flex flex-wrap gap-1.5 w-full sm:w-auto">
 {[
 { id: "recent", labelAr: " الأحدث", labelEn: " Most Recent", icon: Calendar },
 { id: "highest", labelAr: "⭐ الأعلى تقييماً", labelEn: "⭐ Highest Rated", icon: Star },
 { id: "helpful", labelAr: " الأكثر تفاعلاً", labelEn: " Most Helpful", icon: ThumbsUp },
 { id: "photos", labelAr: " بالصور", labelEn: " With Photos", icon: Camera }
 ].map((option) => {
 const IconComponent = option.icon;
 const isActive = sortBy === option.id;
 return (
 <button
 key={option.id}
 onClick={() => setSortBy(option.id as any)}
 className={`flex-1 sm:flex-initial px-3 py-1.5 rounded-xl text-[10px] font-bold transition-all duration-300 flex items-center justify-center gap-1.5 border cursor-pointer ${
 isActive
 ? "bg-slate-900 border-slate-900 text-white shadow-md shadow-slate-100"
 : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50 hover:border-slate-300"
 }`}
 >
 <IconComponent className={`w-3 h-3 ${isActive ? "text-amber-400 fill-amber-400/20" : "text-slate-400"}`} />
 <span>{isArabic ? option.labelAr : option.labelEn}</span>
 </button>
 );
 })}
 </div>
 </div>

 {/* Testimonials Display Stage (Carousel vs Grid) */}
 {viewMode === "carousel" ? (
 <div className="space-y-4">
 {/* Carousel Header Controls */}
 <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 border border-blue-900/60 text-white rounded-2xl p-3.5 sm:px-5 shadow-lg">
 <div className="flex items-center gap-2.5 self-start sm:self-center">
 <div className="p-2 bg-blue-600/30 border border-blue-500/40 rounded-xl text-blue-300">
 <Sparkles className="w-4 h-4 animate-pulse text-amber-300" />
 </div>
 <div>
 <h4 className="font-extrabold text-xs sm:text-sm text-white flex items-center gap-2">
 <span>{isArabic ? "كاروسيل تجارب العملاء والتوصيات" : "Interactive Client Stories Carousel"}</span>
 </h4>
 <span className="text-[10px] text-slate-300 block">
 {isArabic ? "تصفح آراء وتجارب مستضيفينا الحقيقية تلقائياً أو يدوياً" : "Auto-playing verified guest feedback & ratings"}
 </span>
 </div>
 </div>

 {/* Action Controls Right */}
 <div className="flex items-center gap-2.5 w-full sm:w-auto justify-between sm:justify-end border-t sm:border-t-0 border-slate-800/80 pt-2 sm:pt-0">
 {/* Slide Progress Counter */}
 <span className="text-xs font-mono font-bold text-blue-300 bg-slate-800/80 border border-slate-700 px-2.5 py-1 rounded-lg">
 {String(carouselIndex + 1).padStart(2, "0")} / {String(filteredAndSortedTestimonials.length || 1).padStart(2, "0")}
 </span>

 {/* Play/Pause Auto-Play Button */}
 <button
 onClick={() => setIsAutoPlaying(!isAutoPlaying)}
 className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 border cursor-pointer ${
 isAutoPlaying
 ? "bg-emerald-600/20 border-emerald-500/40 text-emerald-300 hover:bg-emerald-600/30"
 : "bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700"
 }`}
 title={isAutoPlaying ? (isArabic ? "إيقاف التشغيل التلقائي" : "Pause Auto-play") : (isArabic ? "تشغيل تلقائي" : "Start Auto-play")}
 >
 {isAutoPlaying ? (
 <>
 <Pause className="w-3.5 h-3.5" />
 <span className="relative flex h-2 w-2">
 <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
 <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400"></span>
 </span>
 <span className="text-[10px] hidden sm:inline">{isArabic ? "يعمل تلقائياً" : "Auto"}</span>
 </>
 ) : (
 <>
 <Play className="w-3.5 h-3.5" />
 <span className="text-[10px] hidden sm:inline">{isArabic ? "تشغيل" : "Play"}</span>
 </>
 )}
 </button>

 {/* Previous / Next Arrow Buttons */}
 <div className="flex items-center gap-1">
 <button
 onClick={handlePrevSlide}
 className="p-2 rounded-xl bg-slate-800 hover:bg-blue-600 border border-slate-700 text-white transition-all active:scale-95 shadow-md cursor-pointer"
 aria-label="Previous Testimonial"
 >
 {isArabic ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
 </button>
 <button
 onClick={handleNextSlide}
 className="p-2 rounded-xl bg-slate-800 hover:bg-blue-600 border border-slate-700 text-white transition-all active:scale-95 shadow-md cursor-pointer"
 aria-label="Next Testimonial"
 >
 {isArabic ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
 </button>
 </div>
 </div>
 </div>

 {/* Auto-play Timer Progress Bar Indicator */}
 {isAutoPlaying && (
 <div className="w-full bg-slate-100 h-1 rounded-full overflow-hidden">
 <motion.div
 key={carouselIndex}
 initial={{ width: "0%" }}
 animate={{ width: "100%" }}
 transition={{ duration: 4.8, ease: "linear" }}
 className="h-full bg-gradient-to-r from-blue-500 to-indigo-600"
 />
 </div>
 )}

 {/* Carousel Stage Cards Viewport */}
 <div 
 className="relative min-h-[220px] sm:min-h-[380px]"
 onMouseEnter={() => setIsAutoPlaying(false)}
 onMouseLeave={() => setIsAutoPlaying(true)}
 >
 <AnimatePresence mode="wait">
 <motion.div
 key={carouselIndex}
 initial={{ opacity: 0, x: slideDirection === "right" ? 40 : -40 }}
 animate={{ opacity: 1, x: 0 }}
 exit={{ opacity: 0, x: slideDirection === "right" ? -40 : 40 }}
 transition={{ duration: 0.35, ease: "easeOut" }}
 >
 {/* Desktop View: 3 Carousel Cards in Row */}
 <div className="hidden lg:grid grid-cols-3 gap-6">
 {[0, 1, 2].map((offset) => {
 const itemIndex = (carouselIndex + offset) % (filteredAndSortedTestimonials.length || 1);
 const testimonialItem = filteredAndSortedTestimonials[itemIndex];
 if (!testimonialItem) return null;
 const isSpotlight = offset === 0;

 return (
 <motion.div
 key={testimonialItem.id}
 whileHover={{ y: -6 }}
 transition={{ duration: 0.2 }}
 >
 <RenderTestimonialCard
 t={testimonialItem}
 isArabic={isArabic}
 likedReviews={likedReviews}
 handleLike={handleLike}
 setZoomImage={setZoomImage}
 isSpotlight={isSpotlight}
 />
 </motion.div>
 );
 })}
 </div>

 {/* Mobile & Tablet View: 2 Side-by-Side Cards */}
 <div className="lg:hidden grid grid-cols-2 gap-2.5">
 {filteredAndSortedTestimonials[carouselIndex] && (
 <RenderTestimonialCard
 t={filteredAndSortedTestimonials[carouselIndex]}
 isArabic={isArabic}
 likedReviews={likedReviews}
 handleLike={handleLike}
 setZoomImage={setZoomImage}
 isSpotlight={true}
 />
 )}
 {filteredAndSortedTestimonials[(carouselIndex + 1) % filteredAndSortedTestimonials.length] && (
 <RenderTestimonialCard
 t={filteredAndSortedTestimonials[(carouselIndex + 1) % filteredAndSortedTestimonials.length]}
 isArabic={isArabic}
 likedReviews={likedReviews}
 handleLike={handleLike}
 setZoomImage={setZoomImage}
 isSpotlight={false}
 />
 )}
 </div>
 </motion.div>
 </AnimatePresence>
 </div>

 {/* Carousel Pagination Dots Bar */}
 <div className="flex items-center justify-center gap-1.5 pt-2 flex-wrap">
 {filteredAndSortedTestimonials.map((t, idx) => (
 <button
 key={t.id}
 onClick={() => {
 setSlideDirection(idx > carouselIndex ? "right" : "left");
 setCarouselIndex(idx);
 }}
 className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
 idx === carouselIndex
 ? "w-8 bg-blue-600 shadow-sm"
 : "w-2.5 bg-slate-200 hover:bg-slate-300"
 }`}
 aria-label={`Go to slide ${idx + 1}`}
 />
 ))}
 </div>
 </div>
 ) : (
 /* Grid Mode View */
 <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-6">
 <AnimatePresence mode="popLayout">
 {filteredAndSortedTestimonials.map((t) => (
 <motion.div
 layout
 key={t.id}
 initial={{ opacity: 0, y: 15 }}
 animate={{ opacity: 1, y: 0 }}
 exit={{ opacity: 0, scale: 0.95 }}
 transition={{ type: "spring", stiffness: 120, damping: 15 }}
 >
 <RenderTestimonialCard
 t={t}
 isArabic={isArabic}
 likedReviews={likedReviews}
 handleLike={handleLike}
 setZoomImage={setZoomImage}
 />
 </motion.div>
 ))}
 </AnimatePresence>
 </div>
 )}

 {/* Bottom CTA Banner for adding a review with photos */}
 <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-md border border-blue-800/50 flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-right">
 <div className="space-y-1.5 max-w-xl">
 <div className="flex items-center justify-center sm:justify-start gap-2">
 <Sparkles className="w-4 h-4 text-amber-400 animate-pulse" />
 <h4 className="font-black text-sm sm:text-base text-white">
 {isArabic ? "شاركنا انطباعاتك وصورك من مناسبتك بقاعة الياقوت" : "Share your impression and event photos at Al-Yaqout"}
 </h4>
 </div>
 <p className="text-xs text-slate-300 leading-relaxed">
 {isArabic 
 ? "نرحب بجميع تقييمات ضيوفنا الكرام ورؤية لقطاتكم المميزة للبوفيه والتنسيقات والديكورات." 
 : "We welcome all genuine guest feedback and photos of the catering, Kosha, and decor."}
 </p>
 </div>

 <button
 onClick={() => setIsModalOpen(true)}
 className="shrink-0 px-6 py-3.5 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-slate-950 font-black text-xs rounded-2xl shadow-lg shadow-amber-500/20 hover:scale-105 active:scale-95 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
 >
 <Camera className="w-4 h-4 text-slate-950" />
 <span>{isArabic ? "إضافة تقييم وصور جديدة " : "Add Review & Photos "}</span>
 </button>
 </div>

 {/* Review Submission Modal Popup */}
 <AnimatePresence>
 {isModalOpen && (
 <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
 
 {/* Overlay background */}
 <motion.div
 initial={{ opacity: 0 }}
 animate={{ opacity: 1 }}
 exit={{ opacity: 0 }}
 onClick={() => setIsModalOpen(false)}
 className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
 ></motion.div>

 {/* Modal Box */}
 <motion.div
 initial={{ scale: 0.95, opacity: 0, y: 15 }}
 animate={{ scale: 1, opacity: 1, y: 0 }}
 exit={{ scale: 0.95, opacity: 0, y: 15 }}
 transition={{ type: "spring", stiffness: 150, damping: 20 }}
 className="bg-white rounded-3xl p-5 sm:p-6 w-full max-w-lg border border-slate-200 shadow-2xl relative z-10 space-y-4"
 style={{ direction: isArabic ? "rtl" : "ltr" }}
 >
 {/* Close Button */}
 <button
 onClick={() => setIsModalOpen(false)}
 className={`absolute top-4 hover:text-blue-600 transition cursor-pointer ${
 isArabic ? "left-4" : "right-4"
 }`}
 >
 <X className="w-5 h-5 text-slate-400" />
 </button>

 {/* Title Header */}
 <div className="space-y-1">
 <h4 className="text-sm sm:text-base font-extrabold text-slate-900 flex items-center gap-2">
 <MessageSquare className="w-4 h-4 text-blue-600" />
 {isArabic ? "شاركنا رأيك وتجربتك في قاعة الياقوت" : "Share Your Experience at Al-Yaqout"}
 </h4>
 <p className="text-[11px] text-slate-500">
 {isArabic 
 ? "آراؤكم الصادقة تعكس مسيرتنا وتساعدنا على التطوير لتقديم الأفضل لضيوفنا." 
 : "Your honest review helps us maintain high standards for future events."}
 </p>
 </div>

 {/* Inner Success State */}
 {submitSuccess ? (
 <div className="py-8 text-center space-y-3">
 <div className="w-12 h-12 bg-emerald-50 text-emerald-600 border border-emerald-200 rounded-full flex items-center justify-center mx-auto shadow animate-bounce">
 <Check className="w-6 h-6" />
 </div>
 <div>
 <h5 className="font-extrabold text-sm text-slate-900">
 {isArabic ? "تم إرسال تقييمك بنجاح!" : "Review Submitted Successfully!"}
 </h5>
 <p className="text-xs text-slate-500 mt-1">
 {isArabic ? "نشكرك جزيلاً على وقتك الثمين وكلماتك اللطيفة." : "Thank you so much for your precious time and kind feedback."}
 </p>
 </div>
 </div>
 ) : (
 <form onSubmit={handleSubmitReview} className="space-y-3.5">
 
 {/* Name field */}
 <div className="space-y-1">
 <label className="text-xs font-bold text-slate-700 block">
 {isArabic ? "الاسم الكريم أو الكنية:" : "Your Name / Title:"}
 </label>
 <input
 type="text"
 required
 placeholder={isArabic ? "مثال: م. علي الحربي / أم فيصل" : "e.g., Eng. Ali Al-Harbi / Abu Faisal"}
 value={newReview.name}
 onChange={(e) => setNewReview({ ...newReview, name: e.target.value })}
 className="w-full bg-slate-50 border border-slate-200 text-slate-800 text-xs rounded-xl px-3 py-2.5 outline-none focus:border-blue-500 transition"
 />
 </div>

 {/* Grid fields for Category & specific occasion text */}
 <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
 
 {/* Category Selection */}
 <div className="space-y-1">
 <label className="text-xs font-bold text-slate-700 block">
 {isArabic ? "نوع الحفل أو المناسبة:" : "Occasion Category:"}
 </label>
 <select
 value={newReview.category}
 onChange={(e) => setNewReview({ ...newReview, category: e.target.value as any })}
 className="w-full bg-slate-50 border border-slate-200 text-slate-800 text-xs rounded-xl px-3 py-2.5 outline-none focus:border-blue-500 transition"
 >
 <option value="graduation">{isArabic ? " حفل تخرج" : " Graduation"}</option>
 <option value="engagement">{isArabic ? " حفل خطوبة" : " Engagement"}</option>
 <option value="wedding">{isArabic ? " حفل زواج وملكة" : " Wedding"}</option>
 <option value="family">{isArabic ? " مناسبة عائلية خاصة" : " Private Gathering"}</option>
 </select>
 </div>

 {/* Specific Event text */}
 <div className="space-y-1">
 <label className="text-xs font-bold text-slate-700 block">
 {isArabic ? "اسم المناسبة بالتحديد (اختياري):" : "Specific Event Title:"}
 </label>
 <input
 type="text"
 placeholder={isArabic ? "مثال: حفل تخرج طب وجراحة" : "e.g., Medical Graduation Party"}
 value={newReview.eventText}
 onChange={(e) => setNewReview({ ...newReview, eventText: e.target.value })}
 className="w-full bg-slate-50 border border-slate-200 text-slate-800 text-xs rounded-xl px-3 py-2.5 outline-none focus:border-blue-500 transition"
 />
 </div>
 </div>

 {/* Package and Rating Selection in row */}
 <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
 
 {/* Star Rating select */}
 <div className="space-y-1">
 <label className="text-xs font-bold text-slate-700 block">
 {isArabic ? "التقييم بالنجوم:" : "Star Rating:"}
 </label>
 <div className="flex gap-1.5 items-center bg-slate-50 border border-slate-200 rounded-xl px-3 py-2">
 {[1, 2, 3, 4, 5].map((star) => (
 <button
 type="button"
 key={star}
 onClick={() => setNewReview({ ...newReview, rating: star })}
 className="text-amber-400 hover:scale-125 transition cursor-pointer"
 >
 <Star className={`w-5 h-5 ${star <= newReview.rating ? "fill-amber-400" : "text-slate-300"}`} />
 </button>
 ))}
 </div>
 </div>

 {/* Package Selection text */}
 <div className="space-y-1">
 <label className="text-xs font-bold text-slate-700 block">
 {isArabic ? "الباقة التي قمت بحجزها:" : "Your Chosen Package:"}
 </label>
 <input
 type="text"
 placeholder={isArabic ? "مثال: عرض الياقوت الماسي ٥ متر" : "e.g., 5-Meter Diamond Buffet Package"}
 value={newReview.packageText}
 onChange={(e) => setNewReview({ ...newReview, packageText: e.target.value })}
 className="w-full bg-slate-50 border border-slate-200 text-slate-800 text-xs rounded-xl px-3 py-2.5 outline-none focus:border-blue-500 transition"
 />
 </div>
 </div>

 {/* Text Description Box */}
 <div className="space-y-1">
 <label className="text-xs font-bold text-slate-700 block">
 {isArabic ? "تفاصيل رأيك وتجربتك (بوفيه، إشراف، خدمات...):" : "Review Details & Experience:"}
 </label>
 <textarea
 required
 rows={3}
 placeholder={isArabic ? "صف تجربتك لتقديم العشاء والخدمة والدي جي وجاهزية القاعة..." : "Describe the food, coordination, central AC, female staff..."}
 value={newReview.text}
 onChange={(e) => setNewReview({ ...newReview, text: e.target.value })}
 className="w-full bg-slate-50 border border-slate-200 text-slate-800 text-xs rounded-xl px-3 py-2.5 outline-none focus:border-blue-500 transition resize-none"
 />
 </div>

 {/* Event Photos Upload (Optional) */}
 <div className="space-y-2">
 <label className="text-xs font-bold text-slate-700 flex items-center justify-between">
 <span className="flex items-center gap-1.5">
 <Camera className="w-3.5 h-3.5 text-blue-600" />
 {isArabic ? "إرفاق صور من مناسبتك (اختياري):" : "Attach Event Photos (Optional):"}
 </span>
 <span className="text-[10px] text-slate-400 font-normal">
 {isArabic ? `${newReview.images.length}/٣ صور` : `${newReview.images.length}/3 photos`}
 </span>
 </label>

 {/* Image grid & upload box */}
 <div className="grid grid-cols-4 gap-2 bg-slate-50 border border-slate-200/80 rounded-2xl p-3">
 {/* Photo upload trigger */}
 {newReview.images.length < 3 && (
 <label className="border border-dashed border-blue-300 hover:border-blue-500 hover:bg-blue-50/40 rounded-xl aspect-square flex flex-col items-center justify-center cursor-pointer transition-all duration-300 group shadow-xs">
 <Upload className="w-5 h-5 text-blue-500 group-hover:scale-110 transition mb-0.5" />
 <span className="text-[9px] text-blue-600 font-bold">
 {isArabic ? "رفع صورة" : "Upload"}
 </span>
 <input
 type="file"
 accept="image/*"
 multiple
 className="hidden"
 onChange={handleImageUpload}
 />
 </label>
 )}

 {/* Selected Image Previews */}
 {newReview.images.map((img, idx) => (
 <div key={idx} className="relative rounded-xl overflow-hidden aspect-square border border-slate-200 shadow-sm bg-white group/preview">
 <img src={img} srcSet={getImageSrcSet(img)} sizes="100px" loading="lazy" decoding="async" alt="Preview" className="w-full h-full object-cover" />
 <button
 type="button"
 onClick={() => removeUploadedImage(idx)}
 className="absolute top-1 right-1 bg-rose-500 hover:bg-rose-600 text-white p-1 rounded-full hover:scale-110 transition shadow-md z-10 cursor-pointer"
 title={isArabic ? "حذف الصورة" : "Remove photo"}
 >
 <X className="w-2.5 h-2.5" />
 </button>
 </div>
 ))}

 {/* Placeholder empty slots for design symmetry */}
 {newReview.images.length === 0 && (
 <div className="col-span-3 flex items-center justify-center text-[10px] text-slate-400 font-medium">
 {isArabic ? "يمكنك رفع حتى 3 صور من جهازك أو اختيارهن أدناه" : "Upload up to 3 photos or select from sample shots"}
 </div>
 )}
 </div>

 {/* Quick Preset Sample Venue Photos Selector */}
 {newReview.images.length < 3 && (
 <div className="space-y-1.5 pt-1">
 <span className="text-[10px] font-bold text-slate-500 block">
 {isArabic ? "أو أضف لقطات حية من القاعة بنقرة واحدة:" : "Or select sample venue shots in 1 click:"}
 </span>
 <div className="flex flex-wrap gap-1.5">
 {[
 { labelAr: " البوفيه الماسي", labelEn: " Diamond Buffet", url: "https://lh3.googleusercontent.com/d/1sCJeaNNxxRb1NW65fKmCjequj_O1Rl47" },
 { labelAr: " الممر المضيء", labelEn: " Mirror Runway", url: "https://lh3.googleusercontent.com/d/11QsUL4wkn-NRTA_ygmX8xc_meHStWPHC" },
 { labelAr: " مجلس VIP", labelEn: " VIP Lounge", url: "https://lh3.googleusercontent.com/d/17ynaNXmwy5DrnPo1uwsvO9wMoEDe1pNW" },
 { labelAr: " ضيافة وحلا", labelEn: " Sweets & Coffee", url: "https://lh3.googleusercontent.com/d/1tFux1WBcE9m4mawxL8gKjU-aQZzuLptJ" },
 { labelAr: " كوشة وورد", labelEn: " Kosha Flowers", url: "https://lh3.googleusercontent.com/d/1SED2cQu6gvqI-SWjEsTotPeLbNU1DcVj" }
 ].map((sample, sIdx) => {
 const isAlreadyAttached = newReview.images.includes(sample.url);
 return (
 <button
 type="button"
 key={sIdx}
 disabled={isAlreadyAttached}
 onClick={() => {
 if (newReview.images.length < 3 && !isAlreadyAttached) {
 setNewReview(prev => ({ ...prev, images: [...prev.images, sample.url] }));
 }
 }}
 className={`px-2.5 py-1 rounded-lg text-[10px] font-bold border transition-all cursor-pointer ${
 isAlreadyAttached
 ? "bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed opacity-60"
 : "bg-blue-50/80 hover:bg-blue-100 border-blue-200 text-blue-700 hover:border-blue-300"
 }`}
 >
 {isArabic ? sample.labelAr : sample.labelEn}
 </button>
 );
 })}
 </div>
 </div>
 )}
 </div>

 {/* Submit buttons row */}
 <div className="flex gap-2 pt-1">
 <button
 type="submit"
 className="flex-1 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs rounded-xl shadow-sm transition active:scale-95 cursor-pointer"
 >
 {isArabic ? "نشر التقييم فوراً" : "Publish Review Now"}
 </button>
 <button
 type="button"
 onClick={() => setIsModalOpen(false)}
 className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-600 font-bold text-xs rounded-xl transition cursor-pointer"
 >
 {isArabic ? "إلغاء" : "Cancel"}
 </button>
 </div>
 </form>
 )}
 </motion.div>
 </div>
 )}
 </AnimatePresence>

 {/* Photo Lightbox Zoom Modal */}
 <AnimatePresence>
 {zoomImage && (
 <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
 {/* Dark background overlay */}
 <motion.div
 initial={{ opacity: 0 }}
 animate={{ opacity: 1 }}
 exit={{ opacity: 0 }}
 onClick={() => setZoomImage(null)}
 className="absolute inset-0 bg-slate-950/85 backdrop-blur-sm"
 ></motion.div>

 {/* Lightbox container */}
 <motion.div
 initial={{ scale: 0.9, opacity: 0 }}
 animate={{ scale: 1, opacity: 1 }}
 exit={{ scale: 0.9, opacity: 0 }}
 transition={{ type: "spring", stiffness: 200, damping: 25 }}
 className="relative max-w-4xl max-h-[85vh] z-10 overflow-hidden rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl flex flex-col"
 >
 {/* Close Button */}
 <button
 onClick={() => setZoomImage(null)}
 className="absolute top-4 right-4 bg-black/50 hover:bg-black/80 text-white hover:text-rose-400 p-2.5 rounded-full transition shadow z-20 cursor-pointer"
 >
 <X className="w-5 h-5" />
 </button>

 {/* HD Image */}
 <div className="flex-1 overflow-hidden flex items-center justify-center bg-slate-950 p-2">
 <img
 src={zoomImage}
 srcSet={getImageSrcSet(zoomImage)}
 sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 1200px"
 loading="lazy"
 decoding="async"
 alt="Zoomed Event Photo"
 referrerPolicy="no-referrer"
 className="max-w-full max-h-[75vh] object-contain rounded-xl select-none"
 />
 </div>

 {/* Bottom label */}
 <div className="bg-slate-900 px-6 py-4 border-t border-slate-800 text-center">
 <span className="text-[11px] text-slate-400 font-bold block">
 {isArabic 
 ? " لقطة واقعية من إحدى المناسبات الفخمة بقاعة الياقوت" 
 : " A real shot from a premium celebration at Al-Yaqout Hall"}
 </span>
 </div>
 </motion.div>
 </div>
 )}
 </AnimatePresence>
 </div>
 );
}
