import React, { useState } from "react";
import { Sparkles, Check, Flame, Award, Coffee, UserCheck, Shield, Music, Eye, Play, Sparkle, RefreshCw, PenTool, CheckCircle, Volume2, Info } from "lucide-react";
import { motion } from "motion/react";

interface InteractiveTextDetailsProps {
 itemId: number;
 isArabic: boolean;
 onClose?: () => void;
}

export default function InteractiveTextDetails({ itemId, isArabic, onClose }: InteractiveTextDetailsProps) {
 // Item 11 state: customized welcoming name
 const [guestName, setGuestName] = useState<string>(isArabic ? "سارة أحمد" : "Sarah Ahmed");
 const [eventTypeName, setEventTypeName] = useState<string>(isArabic ? "حفل تخرج" : "Graduation Party");

 // Item 12 state: virtual light & effects mixer board
 const [spotlightActive, setSpotlightActive] = useState<boolean>(true);
 const [fogActive, setFogActive] = useState<boolean>(false);
 const [lasersActive, setLasersActive] = useState<boolean>(true);

 // Render Item 11: Welcoming Sign interactive board
 if (itemId === 11) {
 return (
 <div className="w-full h-full flex flex-col md:flex-row gap-6 p-4 text-slate-800" style={{ direction: isArabic ? "rtl" : "ltr" }}>
 {/* Left Interactive Mockup */}
 <div className="flex-1 flex flex-col items-center justify-center bg-slate-900 border border-slate-800 rounded-2xl p-6 relative overflow-hidden shadow-inner">
 <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px]"></div>
 
 {/* Virtual Welcome Stand Mockup */}
 <motion.div 
 initial={{ scale: 0.95, opacity: 0 }}
 animate={{ scale: 1, opacity: 1 }}
 className="w-full max-w-[280px] bg-amber-50/95 border-[8px] border-amber-950 rounded-lg p-5 shadow-2xl relative text-center flex flex-col justify-between aspect-[3/4]"
 >
 {/* Elegant classic border styling */}
 <div className="absolute inset-1 border-2 border-amber-900/20 rounded pointer-events-none"></div>
 
 {/* Corner floral representations */}
 <div className="absolute top-2 left-2 text-amber-800"><Sparkle className="w-4 h-4 opacity-40" /></div>
 <div className="absolute top-2 right-2 text-amber-800"><Sparkle className="w-4 h-4 opacity-40" /></div>
 <div className="absolute bottom-2 left-2 text-amber-800"><Sparkle className="w-4 h-4 opacity-40" /></div>
 <div className="absolute bottom-2 right-2 text-amber-800"><Sparkle className="w-4 h-4 opacity-40" /></div>

 {/* Content block */}
 <div className="space-y-4 my-auto">
 <span className="text-[10px] text-amber-900 font-extrabold tracking-widest block uppercase font-serif">
 {isArabic ? "مرحباً بكم" : "WELCOME"}
 </span>
 
 <div className="space-y-1">
 <p className="text-xs text-slate-500 font-bold">
 {isArabic ? "أهلاً ومرحباً بضيوفنا الكرام في" : "Welcome Honored Guests to the"}
 </p>
 <h5 className="text-sm font-extrabold text-blue-900 font-serif leading-tight">
 {eventTypeName}
 </h5>
 <p className="text-lg font-black text-amber-900 font-serif leading-normal py-1 border-y border-amber-900/10">
 {guestName || (isArabic ? "[اكتب الاسم]" : "[Enter Name]")}
 </p>
 </div>

 <p className="text-[10px] text-slate-500 leading-relaxed italic">
 {isArabic 
 ? "شرفتمونا وأنرتم حفلنا بحضوركم الكريم • قاعة الياقوت الماسية" 
 : "Thank you for sharing our magical celebration • Al-Yaqout Hall"}
 </p>
 </div>

 <div className="text-[8px] text-amber-800/60 font-mono tracking-widest font-bold uppercase">
 AL-YAQOUT VIP HOST 
 </div>
 </motion.div>

 <p className="text-[10px] text-slate-400 mt-4 text-center">
 {isArabic 
 ? "معاينة حية للوحة الترحيب الحقيقية في مدخل القاعة" 
 : "Live visual representation of the foyer's custom guest welcome board"}
 </p>
 </div>

 {/* Right Extracted Details Panel */}
 <div className="flex-1 space-y-5 md:overflow-y-auto md:pr-2 md:max-h-[60vh]">
 <div className="space-y-1 border-b border-slate-200 pb-3">
 <span className="text-[10px] font-mono text-blue-600 font-bold uppercase tracking-widest block">
 {isArabic ? "التخصيص والترحيب الفاخر" : "BESPOKE FOYER DECORATION"}
 </span>
 <h4 className="text-lg font-black text-slate-900">
 {isArabic ? "لوحة الترحيب وتنسيق المدخل" : "Guest Welcome Sign Stand"}
 </h4>
 </div>

 <p className="text-xs text-slate-600 leading-relaxed">
 {isArabic 
 ? "نستقبل ضيوفك منذ الخطوة الأولى بلوحة ترحيبية أنيقة وراقية تقف على حامل حديدي أسود كلاسيكي منسق بباقة فخمة من الورد الطبيعي."
 : "Make a stunning first impression. Guests are greeted at the grand foyer by a luxury classic easel board adorned with fresh natural flowers."}
 </p>

 <div className="space-y-3 bg-blue-50/50 border border-blue-100 p-4 rounded-xl">
 <h5 className="text-xs font-bold text-blue-900 flex items-center gap-1.5">
 <PenTool className="w-4 h-4 text-blue-600" />
 {isArabic ? "جرّب التخصيص المجاني المباشر:" : "Test Custom Foyer Print Live:"}
 </h5>
 
 <div className="grid grid-cols-2 gap-3 text-xs">
 <div className="space-y-1 text-right">
 <label className="text-[10px] font-bold text-slate-500 block">{isArabic ? "نوع المناسبة:" : "Event Type:"}</label>
 <input 
 type="text" 
 value={eventTypeName} 
 onChange={(e) => setEventTypeName(e.target.value)}
 className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 text-slate-800 bg-white focus:ring-1 focus:ring-blue-500 text-xs text-right"
 />
 </div>
 <div className="space-y-1 text-right">
 <label className="text-[10px] font-bold text-slate-500 block">{isArabic ? "اسم صاحب الحفل:" : "Host/Celebrant Name:"}</label>
 <input 
 type="text" 
 value={guestName} 
 onChange={(e) => setGuestName(e.target.value)}
 className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 text-slate-800 bg-white focus:ring-1 focus:ring-blue-500 text-xs text-right"
 />
 </div>
 </div>
 
 <p className="text-[10px] text-slate-500 leading-normal">
 {isArabic 
 ? " هذه الخدمة مشمولة ومجانية بالكامل مع جميع العروض الخمسة. يمكنك تقديم الاسم والطلب للمشرفة لتجهيز اللوحة وطباعتها بأعلى دقة."
 : " This bespoke service is 100% complimentary across all 5 packages. Provide your names to the general supervisor to print."}
 </p>
 </div>

 {/* Extracted Specifications */}
 <div className="space-y-2">
 <h5 className="text-xs font-extrabold text-slate-800">{isArabic ? "المميزات الفنية المشمولة:" : "Foyer Package Specifications:"}</h5>
 <div className="grid grid-cols-1 gap-2 text-xs">
 <div className="flex items-center gap-2 text-slate-700">
 <Check className="w-4 h-4 text-emerald-600 shrink-0" />
 <span>{isArabic ? "حامل كلاسيكي حديدي متين وفاخر" : "Heavy-duty luxury black metallic easel support"}</span>
 </div>
 <div className="flex items-center gap-2 text-slate-700">
 <Check className="w-4 h-4 text-emerald-600 shrink-0" />
 <span>{isArabic ? "تزيين كامل بـ الورد الطبيعي والأغصان الخضراء" : "Richly embellished with natural roses and green leaves"}</span>
 </div>
 <div className="flex items-center gap-2 text-slate-700">
 <Check className="w-4 h-4 text-emerald-600 shrink-0" />
 <span>{isArabic ? "إمكانية إدراج شعار جهة التخرج أو صور مخصصة" : "Options to embed custom logos or graduation insignias"}</span>
 </div>
 <div className="flex items-center gap-2 text-slate-700">
 <Check className="w-4 h-4 text-emerald-600 shrink-0" />
 <span>{isArabic ? "مضاءة بكشاف هالوجين هادئ لإبراز التفاصيل ليلاً" : "Quiet warm halogen spotlight to illuminate text at night"}</span>
 </div>
 </div>
 </div>
 </div>
 </div>
 );
 }

 // Render Item 12: Stage visual effects interactive mixer
 if (itemId === 12) {
 return (
 <div className="w-full h-full flex flex-col md:flex-row gap-6 p-4 text-slate-800" style={{ direction: isArabic ? "rtl" : "ltr" }}>
 {/* Left Interactive Panel */}
 <div className="flex-1 flex flex-col items-center justify-center bg-slate-950 border border-slate-800 rounded-2xl p-6 relative overflow-hidden h-[280px] md:h-auto shadow-inner">
 {/* Virtual Stage Box */}
 <div className="w-full h-full relative flex items-center justify-center rounded-xl overflow-hidden bg-slate-900 border border-slate-800">
 {/* 1. Spotlight Overlay effect */}
 <div className={`absolute inset-0 bg-yellow-500/10 origin-top transition-all duration-500 pointer-events-none ${
 spotlightActive ? "opacity-100 scale-100" : "opacity-0 scale-90"
 }`} style={{ clipPath: "polygon(50% 0%, 20% 100%, 80% 100%)" }}></div>

 {/* 2. Heavy Fog representation */}
 <div className="absolute inset-x-0 bottom-0 pointer-events-none h-16 flex items-end justify-center overflow-hidden">
 <div className={`w-full bg-slate-100/25 blur-md rounded-t-full transition-all duration-700 ${
 fogActive ? "h-14 opacity-100" : "h-0 opacity-0"
 }`}></div>
 </div>

 {/* 3. Lasers & Disco twinks */}
 <div className={`absolute inset-0 pointer-events-none flex items-center justify-around transition-all duration-300 ${
 lasersActive ? "opacity-100" : "opacity-0"
 }`}>
 <div className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-ping"></div>
 <div className="w-2 h-2 bg-purple-500 rounded-full animate-pulse"></div>
 <div className="w-1 h-1 bg-cyan-400 rounded-full animate-ping"></div>
 <div className="w-2 h-2 bg-rose-500 rounded-full animate-pulse"></div>
 </div>

 {/* Simulated Walkway Line */}
 <div className="absolute bottom-0 w-32 h-1 bg-blue-500/40 shadow-[0_0_8px_#3b82f6]"></div>

 <div className="z-10 text-center space-y-1 select-none">
 <span className="text-[10px] bg-slate-850/80 text-blue-400 font-mono px-2 py-0.5 rounded border border-slate-800 block">
 {isArabic ? "مسرح الياقوت التفاعلي" : "Virtual Al-Yaqout Stage"}
 </span>
 <p className="text-[11px] text-white font-bold font-sans">
 {isArabic ? "زفة مذهلة تحت السحاب والضوء" : "Coordinated Spotlight Walkway"}
 </p>
 </div>
 </div>
 </div>

 {/* Right Mixer Controls & Extracted Details */}
 <div className="flex-1 space-y-5 md:overflow-y-auto md:pr-2 md:max-h-[60vh]">
 <div className="space-y-1 border-b border-slate-200 pb-3">
 <span className="text-[10px] font-mono text-blue-600 font-bold uppercase tracking-widest block">
 {isArabic ? "المؤثرات والزفة الساحرة" : "STAGE SPECIAL EFFECTS"}
 </span>
 <h4 className="text-lg font-black text-slate-900">
 {isArabic ? "لوحة مؤثرات كشاف الزفة والبخار الكثيف" : "Follow Spot & Heavy Fog Machine"}
 </h4>
 </div>

 <p className="text-xs text-slate-600 leading-relaxed">
 {isArabic 
 ? "تفاصيل الزفة هي الأكثر تأثيراً بالذكرى. نوفر في قاعة الياقوت أجهزة فندقية احترافية لخلق لقطات بصرية استثنائية للتصوير والفيديو للعروس أو الخريجين."
 : "Capture majestic memories. Our coordinated stage special effects are designed to work seamlessly during entries to craft beautiful visual snapshots."}
 </p>

 {/* Virtual Mixer Buttons */}
 <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-3.5 text-white">
 <span className="text-[9px] font-mono text-slate-400 tracking-wider block uppercase">
 {isArabic ? " لوحة خلط المؤثرات (جرّب الضغط):" : " STAGE FX CONTROLLERS (TAP TO TOGGLE):"}
 </span>

 <div className="space-y-2.5">
 {/* Spotlight Toggle */}
 <button
 onClick={() => setSpotlightActive(!spotlightActive)}
 className={`w-full flex items-center justify-between p-2.5 rounded-lg border text-xs font-bold transition cursor-pointer ${
 spotlightActive 
 ? "bg-blue-600 border-blue-500 text-white" 
 : "bg-slate-800 border-slate-700 text-slate-400"
 }`}
 >
 <span className="flex items-center gap-2">
 <Play className={`w-3.5 h-3.5 ${spotlightActive ? 'animate-pulse' : ''}`} />
 {isArabic ? "كشاف الزفة المتتبع (Spotlight)" : "Follow Spotlight"}
 </span>
 <span className="text-[10px] font-mono uppercase">{spotlightActive ? (isArabic ? "نشط" : "ACTIVE") : (isArabic ? "مغلق" : "OFF")}</span>
 </button>

 {/* Heavy Fog Toggle */}
 <button
 onClick={() => setFogActive(!fogActive)}
 className={`w-full flex items-center justify-between p-2.5 rounded-lg border text-xs font-bold transition cursor-pointer ${
 fogActive 
 ? "bg-blue-600 border-blue-500 text-white" 
 : "bg-slate-800 border-slate-700 text-slate-400"
 }`}
 >
 <span className="flex items-center gap-2">
 <RefreshCw className={`w-3.5 h-3.5 ${fogActive ? 'animate-spin' : ''}`} />
 {isArabic ? "جهاز البخار الكثيف (Heavy Fog)" : "Dry Ice Fog Machine"}
 </span>
 <span className="text-[10px] font-mono uppercase">{fogActive ? (isArabic ? "نشط" : "ACTIVE") : (isArabic ? "مغلق" : "OFF")}</span>
 </button>

 {/* Lasers Toggle */}
 <button
 onClick={() => setLasersActive(!lasersActive)}
 className={`w-full flex items-center justify-between p-2.5 rounded-lg border text-xs font-bold transition cursor-pointer ${
 lasersActive 
 ? "bg-blue-600 border-blue-500 text-white" 
 : "bg-slate-800 border-slate-700 text-slate-400"
 }`}
 >
 <span className="flex items-center gap-2">
 <Sparkles className="w-3.5 h-3.5" />
 {isArabic ? "الليزر والديسكولايت الراقص" : "Disco Lasers & Strobe"}
 </span>
 <span className="text-[10px] font-mono uppercase">{lasersActive ? (isArabic ? "نشط" : "ACTIVE") : (isArabic ? "مغلق" : "OFF")}</span>
 </button>
 </div>
 </div>

 <div className="bg-amber-50/60 border border-amber-200/60 p-3 rounded-xl text-[11px] text-amber-900 leading-normal flex items-start gap-2">
 <Info className="w-4 h-4 shrink-0 mt-0.5" />
 <p>
 {isArabic 
 ? " شروط السلامة: أجهزة الضباب لدينا تستخدم بخاراً مائياً ناصعاً ومصرحاً به صحياً بالكامل بنسبة 100% ولا يترك أي روائح أو رواسب ومناسب تماماً لمرضى الربو والحساسية."
 : " Health Safety Policy: Our heavy fog machines use premium clinical water-based fluids which are 100% safe, non-toxic, and certified safe for asthma sufferers."}
 </p>
 </div>
 </div>
 </div>
 );
 }

 // Render Item 13: Open Buffet Interactive Details
 if (itemId === 13) {
 return (
 <div className="w-full h-full flex flex-col md:flex-row gap-6 p-4 text-slate-800" style={{ direction: isArabic ? "rtl" : "ltr" }}>
 {/* Left Side Visual Infographic */}
 <div className="flex-1 bg-gradient-to-br from-blue-950 to-slate-900 text-white rounded-2xl p-6 flex flex-col justify-between shadow-xl relative overflow-hidden border border-slate-800">
 <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-2xl"></div>
 
 <div className="space-y-4">
 <span className="text-[9px] px-2 py-0.5 rounded bg-blue-600 font-mono font-bold tracking-widest uppercase inline-block">
 {isArabic ? "الدليل الملكي للبوفيه" : "ROYAL BUFFET GUIDE"}
 </span>

 <div className="space-y-1">
 <h4 className="text-xl font-serif font-black leading-tight text-white">
 {isArabic ? "الياقوت الماسي المفتوح" : "Diamond Open Buffet Details"}
 </h4>
 <p className="text-xs text-slate-400">
 {isArabic ? "الأطباق والترتيبات والضمان الفندقي" : "Professional setups and sanitary declarations"}
 </p>
 </div>

 <div className="space-y-2 pt-3 border-t border-slate-800">
 <div className="flex items-center justify-between text-xs py-1">
 <span className="text-slate-400">{isArabic ? "طول البوفيه المتاح:" : "Buffer Length Range:"}</span>
 <span className="font-bold font-mono text-blue-400">5M / 7M / 10M</span>
 </div>
 <div className="flex items-center justify-between text-xs py-1">
 <span className="text-slate-400">{isArabic ? "طهاة محترفون:" : "Catering Chefs:"}</span>
 <span className="font-bold text-slate-200">{isArabic ? "بلديون وشاميون" : "Local & Levantine Masters"}</span>
 </div>
 <div className="flex items-center justify-between text-xs py-1">
 <span className="text-slate-400">{isArabic ? "تورتة العروسين:" : "Celebration Cake:"}</span>
 <span className="font-bold text-slate-200">{isArabic ? "دورين أو ٣ أدوار مجاناً" : "2 to 3 Tiers Included"}</span>
 </div>
 </div>
 </div>

 <div className="pt-6 border-t border-slate-800 flex items-center justify-around text-center gap-3">
 <div>
 <span className="block font-bold text-blue-400 text-lg">100%</span>
 <span className="text-[9px] text-slate-400 uppercase">{isArabic ? "طازج يومياً" : "Prepared Fresh"}</span>
 </div>
 <div className="border-r border-slate-800 h-8"></div>
 <div>
 <span className="block font-bold text-blue-400 text-lg">5</span>
 <span className="text-[9px] text-slate-400 uppercase">{isArabic ? "خدمة فندقية" : "Luxury Standard"}</span>
 </div>
 </div>
 </div>

 {/* Right Side Content List */}
 <div className="flex-1 space-y-5 md:overflow-y-auto md:pr-2 md:max-h-[60vh]">
 <div className="space-y-1 border-b border-slate-200 pb-3">
 <span className="text-[10px] font-mono text-blue-600 font-bold uppercase tracking-widest block">
 {isArabic ? "تفاصيل الوجبات والترتيب" : "CATERING MENU BREAKDOWN"}
 </span>
 <h4 className="text-lg font-black text-slate-900">
 {isArabic ? "تنظيم وتوزيع أطباق البوفيه المفتوح" : "Complete Diamond Buffet Details"}
 </h4>
 </div>

 <p className="text-xs text-slate-600 leading-relaxed">
 {isArabic 
 ? "يتميز بوفيه الياقوت الماسي بتقديمه على طول ممتد وبأواني تسخين فضية فندقية فخمة وبطهاة سعوديين وشاميين مع تشكيلة متكاملة من الأطباق الفاخرة."
 : "Served under majestic heaters with expert hostesses maintaining warmth. Formulate your event with five distinct course menus."}
 </p>

 <div className="space-y-3.5">
 {/* Grill specs */}
 <div className="space-y-1.5 text-xs">
 <span className="font-bold text-blue-700 flex items-center gap-1.5">
 <Flame className="w-4 h-4 text-orange-500" />
 {isArabic ? "قسم المشويات واللحوم:" : "Grills & Roasted Meat:"}
 </span>
 <p className="text-slate-600 leading-normal pl-5">
 {isArabic 
 ? "كباب لحم بلدي مشوي طازج، كباب دجاج بالزعفران، أوصال دجاج متبلة (شيش طاووق)، ريش لحم مشوية، مع البطاطس الذهبية الحارة."
 : "Charcoal-grilled premium local beef kebab, saffron chicken kebab, marinated shish taouk skewered, paired with spiced hot potato chips."}
 </p>
 </div>

 {/* Main courses */}
 <div className="space-y-1.5 text-xs">
 <span className="font-bold text-blue-700 flex items-center gap-1.5">
 <Award className="w-4 h-4 text-yellow-500" />
 {isArabic ? "الأطباق الساخنة الرئيسية:" : "Majestic Hot Courses:"}
 </span>
 <p className="text-slate-600 leading-normal pl-5">
 {isArabic 
 ? "لازانيا اللحم الغنية بجبن الموزاريلا، أرز برياني بلحم الغنم والمكسرات، صينية بشاميل مخبوزة بالفرن، وصواني الخضار المشكلة الفاخرة."
 : "Rich layered beef lasagna with mozzarella, lamb biryani rice loaded with almonds & raisins, baked mac-bechamel, and mixed baked garden casserole."}
 </p>
 </div>

 {/* Appetizers */}
 <div className="space-y-1.5 text-xs">
 <span className="font-bold text-blue-700 flex items-center gap-1.5">
 <CheckCircle className="w-4 h-4 text-emerald-500" />
 {isArabic ? "المقبلات والسلطات الباردة:" : "Cold Appetizers & Mezze:"}
 </span>
 <p className="text-slate-600 leading-normal pl-5">
 {isArabic 
 ? "تبولة شامية بالرمان، ورق عنب بدبس الرمان، حمص كريمي بالطحينة، متبل باذنجان مشوي، وسلطة جرجير منعشة."
 : "Traditional Levantine tabbouleh with pomegranate seeds, premium stuffed grape leaves, smooth tahini hummus, and arugula pome salad."}
 </p>
 </div>
 </div>
 </div>
 </div>
 );
 }

 // Render Item 17: Royal Hospitality Details
 if (itemId === 17) {
 return (
 <div className="w-full h-full flex flex-col md:flex-row gap-6 p-4 text-slate-800" style={{ direction: isArabic ? "rtl" : "ltr" }}>
 {/* Left Side leather-menu visualization */}
 <div className="flex-1 bg-amber-950/95 text-amber-50 rounded-2xl p-6 flex flex-col justify-between shadow-2xl relative border-[4px] border-amber-900">
 <div className="absolute inset-1 border border-amber-800/40 rounded-lg pointer-events-none"></div>
 
 <div className="space-y-4 my-auto">
 <div className="text-center space-y-1">
 <span className="text-[9px] bg-amber-800 text-amber-100 font-bold px-2 py-0.5 rounded tracking-widest block uppercase font-mono w-fit mx-auto">
 {isArabic ? "ضيافة ملكية" : "ROYAL HOSPITALITY"}
 </span>
 <h4 className="text-lg font-serif font-bold text-amber-200">
 {isArabic ? "قائمة الضيافة المفتوحة والقهوة" : "Open Hospitality Coffee & Tea"}
 </h4>
 </div>

 <div className="space-y-3 pt-4 border-t border-amber-800/60 font-serif">
 <div className="flex items-start gap-2 text-xs">
 <Coffee className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
 <div>
 <span className="font-bold text-amber-200 block">{isArabic ? "القهوة العربية الشقراء" : "Authentic Arabic Coffee"}</span>
 <span className="text-[10px] text-amber-100/70">{isArabic ? "محوجة بالهيل والزعفران الفاخر ساخنة" : "Rich saffron card-blonde hot coffee"}</span>
 </div>
 </div>

 <div className="flex items-start gap-2 text-xs">
 <Award className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
 <div>
 <span className="font-bold text-amber-200 block">{isArabic ? "الحلا والموالح الترحيبية" : "Sweets & Savory platters"}</span>
 <span className="text-[10px] text-amber-100/70">{isArabic ? "تشكيلة فاخرة موزعة مباشرة على الطاولات" : "Placed directly on all guest tables"}</span>
 </div>
 </div>
 </div>
 </div>

 <div className="text-center text-[9px] text-amber-300/60 font-mono mt-6">
 AL-YAQOUT CELEBRATION HOSPITALITY
 </div>
 </div>

 {/* Right Side Staffing and details */}
 <div className="flex-1 space-y-5 md:overflow-y-auto md:pr-2 md:max-h-[60vh]">
 <div className="space-y-1 border-b border-slate-200 pb-3">
 <span className="text-[10px] font-mono text-blue-600 font-bold uppercase tracking-widest block">
 {isArabic ? "الخدمة والضيافة المكتملة" : "HOSPITALITY SERVICES & STAFF"}
 </span>
 <h4 className="text-lg font-black text-slate-900">
 {isArabic ? "الضيافة الملكية بالقهوة والحلويات والموالح" : "Royal Hospitality Coffee, Sweets & Savories"}
 </h4>
 </div>

 <p className="text-xs text-slate-600 leading-relaxed">
 {isArabic 
 ? "ضيافتنا متميزة بنكهتها وأصالتها. نقدم خدمات شاي وقهوة وضيافة مفتوحة لا تنتهي طوال مدة الحفل، مضافاً إليها باقات حلا وموالح فاخرة تُقدم على الطاولات."
 : "Unlimited luxury service. We provide continuous hot beverages and sweet and savory snacks distributed professionally across tables, managed by unified premium female staff."}
 </p>

 {/* Core staffing list */}
 <div className="space-y-3">
 <h5 className="text-xs font-extrabold text-slate-800">{isArabic ? "طاقم الخدمة النسائي المحترف المشمول:" : "Professional Staff Included:"}</h5>
 
 <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
 <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl space-y-1">
 <span className="font-bold text-xs text-blue-800 flex items-center gap-1.5">
 <UserCheck className="w-4 h-4 text-blue-600" />
 {isArabic ? "مشرفة القاعة العامة" : "General Hall Supervisor"}
 </span>
 <p className="text-[10px] text-slate-500 leading-snug">
 {isArabic ? "تنسيق وإدارة تفاصيل الحفلة والدي جي والخدمة وتوجيه المباشرات." : "Manages schedule flow, DJ coordination, and server supervision."}
 </p>
 </div>

 <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl space-y-1">
 <span className="font-bold text-xs text-blue-800 flex items-center gap-1.5">
 <Coffee className="w-4 h-4 text-amber-600" />
 {isArabic ? "عاملات الخدمة والمباشرة" : "Professional Female Servers"}
 </span>
 <p className="text-[10px] text-slate-500 leading-snug">
 {isArabic ? "تقديم القهوة والشاي والمياه وتوزيع الضيافة للضيوف بلطف ورقي." : "Servers presenting coffee, tea, waters, and hospitality continuously."}
 </p>
 </div>

 <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl space-y-1">
 <span className="font-bold text-xs text-blue-800 flex items-center gap-1.5">
 <Shield className="w-4 h-4 text-emerald-600" />
 {isArabic ? "حارسة أمن البوابة" : "Gate Security Guard"}
 </span>
 <p className="text-[10px] text-slate-500 leading-snug">
 {isArabic ? "عند بوابة قاعة النساء لضمان الخصوصية التامة والراحة لمدعويك." : "Stands at female hall gate to ensure absolute family privacy."}
 </p>
 </div>

 <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl space-y-1">
 <span className="font-bold text-xs text-blue-800 flex items-center gap-1.5">
 <UserCheck className="w-4 h-4 text-indigo-600" />
 {isArabic ? "مسؤولة عبايات مخصصة" : "Coat & Abaya Custodian"}
 </span>
 <p className="text-[10px] text-slate-500 leading-snug">
 {isArabic ? "استلام وتنظيم العبايات والمعاطف في مكان آمن ومنفصل." : "Organized collection and tagging of guest coats/abayas securely."}
 </p>
 </div>
 </div>
 </div>
 </div>
 </div>
 );
 }

 return null;
}
