import React, { useState } from "react";
import { BUFFET_ITEMS, IMAGES, GALLERY_ITEMS } from "../data";
import { getImageSrcSet } from "../utils/imageUtils";
import { BuffetItem } from "../types";
import {
  Pizza,
  Drumstick,
  Apple,
  GlassWater,
  Dessert,
  Check,
  Plus,
  Minus,
  Flame,
  Utensils,
  Award,
  Play,
  Eye,
  Maximize2,
  Sparkles,
  X,
  Coffee,
  ShieldCheck,
  Search,
  Info,
  Layers,
  Calculator,
  CheckCircle2,
  Trash2,
  RotateCcw,
  Sparkle
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import InteractiveTextDetails from "./InteractiveTextDetails";

const getItemDietaryTags = (id: string, isAr: boolean) => {
  const tags: { text: string; color: string }[] = [];
  if (["g5", "m2", "m4", "a1", "a2", "a3", "a4", "a5", "a6", "d1", "d2", "d3", "d4"].includes(id)) {
    tags.push({
      text: isAr ? "نباتي" : "Vegetarian",
      color: "bg-emerald-50 text-emerald-700 border-emerald-200"
    });
  }
  if (["g1", "g2", "g3", "g4", "g5", "m4", "a3", "a4", "a5", "a6", "d4"].includes(id)) {
    tags.push({
      text: isAr ? "خالٍ من الجلوتين" : "Gluten-Free",
      color: "bg-blue-50 text-blue-700 border-blue-200"
    });
  }
  if (["m2", "d2"].includes(id)) {
    tags.push({
      text: isAr ? "مكسرات" : "Contains Nuts",
      color: "bg-amber-50 text-amber-800 border-amber-200"
    });
  }
  if (["m1", "m3", "d1", "d2", "d3"].includes(id)) {
    tags.push({
      text: isAr ? "مشتقات حليب" : "Contains Dairy",
      color: "bg-purple-50 text-purple-700 border-purple-200"
    });
  }
  return tags;
};

interface MenuExplorerProps {
  isArabic: boolean;
  onSelectOffer?: (id: number) => void;
}

export default function MenuExplorer({ isArabic, onSelectOffer }: MenuExplorerProps) {
  const [buffetItems, setBuffetItems] = useState<BuffetItem[]>(() => {
    const saved = localStorage.getItem("alyoqut_buffet");
    if (!saved) return BUFFET_ITEMS;
    try {
      const parsed: BuffetItem[] = JSON.parse(saved);
      // Clean up any old unsplash images with current authentic Drive images from BUFFET_ITEMS
      return parsed.map((item) => {
        const defaultItem = BUFFET_ITEMS.find((b) => b.id === item.id);
        if (!defaultItem) return item;
        if (!item.image || item.image.includes("unsplash.com")) {
          return { ...item, image: defaultItem.image };
        }
        return item;
      });
    } catch {
      return BUFFET_ITEMS;
    }
  });

  React.useEffect(() => {
    const handleStorageChange = () => {
      const saved = localStorage.getItem("alyoqut_buffet");
      if (saved) setBuffetItems(JSON.parse(saved));
    };
    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  // Top sub-view tabs: 'menu' | 'hygiene' | 'gallery'
  const [activeTab, setActiveTab] = useState<"menu" | "hygiene" | "gallery">("menu");

  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedItems, setSelectedItems] = useState<string[]>([
    "g1", "g3", "m1", "m2", "a1", "a3", "d1", "b1"
  ]);
  const [lightboxItem, setLightboxItem] = useState<any | null>(null);
  const [useIframe, setUseIframe] = useState<boolean>(true);

  // Dish info modal state
  const [detailModalItem, setDetailModalItem] = useState<BuffetItem | null>(null);

  // Mobile Bottom Sheet state for plate summary
  const [showMobilePlateSheet, setShowMobilePlateSheet] = useState<boolean>(false);

  const categories = [
    { id: "all", name: "All", nameAr: "كل الأطباق", icon: Utensils },
    { id: "grills", name: "Grills", nameAr: "المشويات والساخن", icon: Flame },
    { id: "mains", name: "Main Courses", nameAr: "الأطباق الرئيسية", icon: Drumstick },
    { id: "appetizers", name: "Appetizers & Salads", nameAr: "المقبلات والسلطات", icon: Pizza },
    { id: "desserts", name: "Desserts", nameAr: "الحلويات والفواكه", icon: Apple },
    { id: "beverages", name: "Beverages", nameAr: "المشروبات والضيافة", icon: GlassWater }
  ];

  const filteredItems = buffetItems.filter((item) => {
    const matchesCategory = selectedCategory === "all" || item.category === selectedCategory;
    const nameMatch = isArabic
      ? item.nameAr.toLowerCase().includes(searchQuery.toLowerCase())
      : item.name.toLowerCase().includes(searchQuery.toLowerCase());
    const descMatch = (isArabic ? item.descriptionAr : item.description)
      ?.toLowerCase()
      .includes(searchQuery.toLowerCase());
    return matchesCategory && (nameMatch || descMatch);
  });

  const toggleItem = (id: string) => {
    setSelectedItems((prev) =>
      prev.includes(id) ? prev.filter((itemId) => itemId !== id) : [...prev, id]
    );
  };

  const resetPlateToDefault = () => {
    setSelectedItems(["g1", "g3", "m1", "m2", "a1", "a3", "d1", "b1"]);
  };

  const clearAllPlateItems = () => {
    setSelectedItems([]);
  };

  const selectAllCategoryItems = () => {
    const allIds = buffetItems.map((i) => i.id);
    setSelectedItems(allIds);
  };

  // Calculate buffet richness score
  const selectedBuffetDetails = BUFFET_ITEMS.filter((item) => selectedItems.includes(item.id));
  const richnessScore = Math.min(100, Math.round((selectedItems.length / BUFFET_ITEMS.length) * 100));

  // Determine equivalent recommended buffet length based on item count
  const recommendedLength =
    selectedItems.length <= 5 ? 5 : selectedItems.length <= 9 ? 7 : 10;
  const recommendedOfferId = recommendedLength === 5 ? 3 : recommendedLength === 7 ? 4 : 5;

  // Filter catering specific media items
  const cateringMedia = GALLERY_ITEMS.filter((item) => item.category === "catering");

  return (
    <div id="menu-explorer-section" className="space-y-5 pb-20" style={{ direction: isArabic ? "rtl" : "ltr" }}>
      {/* 1. HERO COMPACT BANNER */}
      <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden h-36 sm:h-48 shadow-md border border-slate-200">
        <img
          src={cateringMedia[0]?.image || IMAGES.buffet}
          srcSet={getImageSrcSet(cateringMedia[0]?.image || IMAGES.buffet)}
          sizes="(max-width: 768px) 100vw, 1200px"
          loading="lazy"
          decoding="async"
          alt="Al-Yaqout Diamond Buffet"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover brightness-[0.35]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent p-3.5 sm:p-6 flex flex-col justify-end">
          <div className="flex flex-wrap items-center gap-1.5 mb-1">
            <span className="inline-flex items-center gap-1 text-[10px] sm:text-xs bg-amber-500 text-slate-950 font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider">
              <Award className="w-3 h-3 text-slate-950" />
              <span>{isArabic ? "القائمة الماسية للمأكولات" : "Luxury Diamond Catering"}</span>
            </span>
            <span className="text-[10px] text-blue-300 font-mono font-bold bg-blue-900/60 backdrop-blur-sm px-2 py-0.5 rounded-full border border-blue-400/30">
              {isArabic ? "خدمة فندقية 5 نجوم" : "5-Star Hotel Standard"}
            </span>
          </div>

          <h3 className="text-lg sm:text-2xl md:text-3xl font-black font-serif text-white tracking-wide leading-tight">
            {isArabic ? "بوفيه الياقوت الماسي المفتوح" : "Al-Yaqout Diamond Open Buffet"}
          </h3>
          <p className="text-[11px] sm:text-xs text-slate-200 mt-1 max-w-2xl line-clamp-2 leading-relaxed">
            {isArabic
              ? "تشكيلة فاخرة من المشويات الطازجة على الفحم، الأطباق الساخنة، المقبلات الشامية، والحلويات الشرقية والغربية المجهزة بأعلى معايير الجودة."
              : "Fresh charcoal-grilled meats, savory hot entrees, authentic Lebanese appetizers, and gourmet Eastern and Western desserts."}
          </p>
        </div>
      </div>

      {/* 2. SUB-VIEW NAVIGATION SWITCHER (Optimized for Mobile without text truncation) */}
      <div className="bg-white border border-slate-200 rounded-2xl p-1.5 shadow-sm flex items-center justify-between gap-1 sticky top-16 z-30 backdrop-blur-md bg-white/95 overflow-x-auto scrollbar-none">
        <button
          onClick={() => setActiveTab("menu")}
          className={`py-2 px-2.5 sm:px-3 rounded-xl text-[11px] sm:text-xs font-black transition flex items-center justify-center gap-1.5 shrink-0 flex-1 whitespace-nowrap ${
            activeTab === "menu"
              ? "bg-blue-600 text-white shadow-md shadow-blue-600/20"
              : "text-slate-700 hover:bg-slate-100"
          }`}
        >
          <Utensils className="w-3.5 h-3.5 text-amber-300" />
          <span>{isArabic ? "قائمة الأطباق" : "Menu"}</span>
        </button>

        <button
          onClick={() => setActiveTab("hygiene")}
          className={`py-2 px-2.5 sm:px-3 rounded-xl text-[11px] sm:text-xs font-black transition flex items-center justify-center gap-1.5 shrink-0 flex-1 whitespace-nowrap ${
            activeTab === "hygiene"
              ? "bg-blue-600 text-white shadow-md shadow-blue-600/20"
              : "text-slate-700 hover:bg-slate-100"
          }`}
        >
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-300" />
          <span>{isArabic ? "معايير الجودة" : "Quality Standard"}</span>
        </button>

        <button
          onClick={() => setActiveTab("gallery")}
          className={`py-2 px-2.5 sm:px-3 rounded-xl text-[11px] sm:text-xs font-black transition flex items-center justify-center gap-1.5 shrink-0 flex-1 whitespace-nowrap ${
            activeTab === "gallery"
              ? "bg-blue-600 text-white shadow-md shadow-blue-600/20"
              : "text-slate-700 hover:bg-slate-100"
          }`}
        >
          <Eye className="w-3.5 h-3.5 text-indigo-300" />
          <span>{isArabic ? `المعرض الحي (${cateringMedia.length})` : `Live Gallery (${cateringMedia.length})`}</span>
        </button>
      </div>

      {/* 3. TAB CONTENT 1: INTERACTIVE MENU & PLATE BUILDER */}
      {activeTab === "menu" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Main Menu Search & Category Filter Section (8 cols on desktop) */}
          <div className="lg:col-span-8 space-y-4">

            {/* VIP Hospitality Features Highlight Bar */}
            <div className="bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 text-white rounded-2xl p-3.5 sm:p-4 shadow-sm border border-slate-800 space-y-2.5">
              <div className="flex items-center justify-between border-b border-white/10 pb-2">
                <div className="flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-amber-400" />
                  <span className="font-extrabold text-xs sm:text-sm text-amber-300">
                    {isArabic ? "الخدمات والضيافة المشمولة مجاناً مع البوفيه" : "Free Included VIP Catering Services"}
                  </span>
                </div>
                <span className="text-[10px] font-mono font-bold bg-blue-600/80 text-white px-2 py-0.5 rounded-full">
                  VIP 100%
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px]">
                <div className="bg-white/5 border border-white/10 p-2 rounded-xl flex items-center gap-2">
                  <GlassWater className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                  <span className="leading-tight">{isArabic ? "عصائر طبيعية طازجة" : "Fresh Juices"}</span>
                </div>
                <div className="bg-white/5 border border-white/10 p-2 rounded-xl flex items-center gap-2">
                  <Coffee className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  <span className="leading-tight">{isArabic ? "قهوة وشاي مستمر" : "Continuous Coffee"}</span>
                </div>
                <div className="bg-white/5 border border-white/10 p-2 rounded-xl flex items-center gap-2">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span className="leading-tight">{isArabic ? "مباشرات بزي فندقي" : "Uniformed Staff"}</span>
                </div>
                <div className="bg-white/5 border border-white/10 p-2 rounded-xl flex items-center gap-2">
                  <Flame className="w-3.5 h-3.5 text-red-400 shrink-0" />
                  <span className="leading-tight">{isArabic ? "سخانات استيل حرارية" : "Thermal Chafers"}</span>
                </div>
              </div>
            </div>

            {/* Search Box & Categories Selector */}
            <div className="bg-white border border-slate-200 rounded-2xl p-3 sm:p-4 shadow-sm space-y-3">
              {/* Search Bar */}
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute top-3 right-3.5" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={
                    isArabic
                      ? "ابحث عن طبق محدد (كباب، حمص، لازانيا، بقلاوة)..."
                      : "Search dishes (Kebab, Hummus, Lasagna)..."
                  }
                  className="w-full pl-4 pr-10 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:border-blue-500 focus:bg-white transition"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="absolute top-2.5 left-3 text-slate-400 hover:text-slate-600"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              {/* Category Pills Horizontal Scroll Carousel */}
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
                {categories.map((cat) => {
                  const Icon = cat.icon;
                  const count =
                    cat.id === "all"
                      ? buffetItems.length
                      : buffetItems.filter((i) => i.category === cat.id).length;

                  return (
                    <button
                      key={cat.id}
                      onClick={() => setSelectedCategory(cat.id)}
                      className={`flex items-center gap-1.5 shrink-0 px-3 py-2 rounded-xl border text-xs font-bold transition cursor-pointer ${
                        selectedCategory === cat.id
                          ? "bg-slate-900 text-white border-slate-900 shadow-sm"
                          : "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100"
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5 text-amber-400" />
                      <span>{isArabic ? cat.nameAr : cat.name}</span>
                      <span className="text-[10px] px-1.5 py-0.2 bg-white/20 rounded-full font-mono">
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Dish Cards Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 gap-2 sm:gap-3">
              {filteredItems.length === 0 ? (
                <div className="col-span-full bg-white border border-slate-200 rounded-2xl p-8 text-center space-y-2">
                  <Utensils className="w-8 h-8 text-slate-300 mx-auto" />
                  <p className="text-xs text-slate-500 font-bold">
                    {isArabic
                      ? "لم نجد أطباقاً تطابق بحثك. يرجى محاولة كلمة بحث أخرى."
                      : "No dishes matched your search filter."}
                  </p>
                </div>
              ) : (
                filteredItems.map((item) => {
                  const isSelected = selectedItems.includes(item.id);
                  const dietaryTags = getItemDietaryTags(item.id, isArabic);

                  return (
                    <div
                      key={item.id}
                      className={`p-2.5 sm:p-3.5 rounded-xl sm:rounded-2xl border transition-all duration-200 bg-white flex flex-col justify-between space-y-2 relative overflow-hidden ${
                        isSelected
                          ? "border-blue-500 ring-2 ring-blue-500/10 shadow-xs"
                          : "border-slate-200 hover:border-slate-300"
                      }`}
                    >
                      {/* Top Row: Title, Info Icon, Image Thumbnail, and Toggle Button */}
                      <div className="flex items-start justify-between gap-1.5">
                        <div className="flex items-start gap-1.5 sm:gap-2.5 overflow-hidden">
                          {item.image && (
                            <img
                              src={item.image}
                              alt={isArabic ? item.nameAr : item.name}
                              className="w-9 h-9 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl object-cover shrink-0 border border-slate-200 cursor-pointer hover:opacity-90 transition shadow-xs"
                              onClick={(e) => {
                                e.stopPropagation();
                                setDetailModalItem(item);
                              }}
                              loading="lazy"
                            />
                          )}
                          <div className="space-y-0.5 min-w-0">
                            <div className="flex items-center gap-1 flex-wrap">
                              <span className="font-extrabold text-[11px] sm:text-sm text-slate-900 leading-tight block truncate">
                                {isArabic ? item.nameAr : item.name}
                              </span>
                            </div>

                            {item.descriptionAr && (
                              <p className="text-[9px] sm:text-[11px] text-slate-500 leading-tight line-clamp-2">
                                {isArabic ? item.descriptionAr : item.description}
                              </p>
                            )}
                          </div>
                        </div>

                        {/* Add / Remove Action Toggle Button */}
                        <button
                          onClick={() => toggleItem(item.id)}
                          className={`p-1.5 sm:p-2 rounded-lg sm:rounded-xl border transition-all shrink-0 cursor-pointer ${
                            isSelected
                              ? "bg-blue-600 border-blue-600 text-white shadow-xs"
                              : "bg-slate-50 border-slate-200 text-slate-600 hover:bg-blue-50 hover:text-blue-600 hover:border-blue-300"
                          }`}
                        >
                          {isSelected ? <Check className="w-3.5 h-3.5 sm:w-4 sm:h-4 font-bold" /> : <Plus className="w-3.5 h-3.5 sm:w-4 sm:h-4" />}
                        </button>
                      </div>

                      {/* Dietary & Category Badges */}
                      <div className="flex flex-wrap items-center gap-1 pt-2 border-t border-slate-100">
                        <span className="text-[9px] font-mono font-bold bg-slate-100 text-slate-700 px-2 py-0.5 rounded-md">
                          {isArabic
                            ? categories.find((c) => c.id === item.category)?.nameAr
                            : item.category}
                        </span>

                        {dietaryTags.map((tag, tIdx) => (
                          <span
                            key={tIdx}
                            className={`text-[9px] font-bold px-2 py-0.5 rounded-md border ${tag.color}`}
                          >
                            {tag.text}
                          </span>
                        ))}
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          {/* Desktop Sidebar: My Selected Plate Summary (4 cols) */}
          <div className="hidden lg:block lg:col-span-4 bg-white border border-slate-200 rounded-3xl p-5 shadow-sm space-y-4 sticky top-28">
            <div className="border-b border-slate-100 pb-3 space-y-1">
              <div className="flex items-center justify-between">
                <h4 className="font-extrabold text-base text-slate-900 flex items-center gap-2">
                  <Utensils className="w-4 h-4 text-blue-600" />
                  <span>{isArabic ? "بوفيه حفلتك المقترح" : "My Custom Plate Plan"}</span>
                </h4>
                <span className="text-xs font-mono font-bold bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full border border-blue-200">
                  {selectedItems.length} {isArabic ? "أطباق" : "Items"}
                </span>
              </div>
              <p className="text-xs text-slate-500">
                {isArabic
                  ? "الأطباق التي قمت باختيارها لبوفيه قاعة الياقوت"
                  : "Dishes chosen for your Al-Yaqout wedding reception"}
              </p>
            </div>

            {/* Quick action buttons */}
            <div className="flex items-center justify-between gap-2 text-[11px]">
              <button
                onClick={selectAllCategoryItems}
                className="text-blue-600 font-bold hover:underline cursor-pointer"
              >
                {isArabic ? "تحديد جميع الأطباق" : "Select All Dishes"}
              </button>
              <button
                onClick={resetPlateToDefault}
                className="text-slate-500 hover:text-slate-700 font-bold cursor-pointer"
              >
                {isArabic ? "عادة الضبط" : "Reset Default"}
              </button>
            </div>

            {/* Selected Items Scroll List */}
            <div className="space-y-2 max-h-[240px] overflow-y-auto pr-1 scrollbar-thin scrollbar-thumb-blue-600">
              {selectedBuffetDetails.length === 0 ? (
                <div className="text-center py-8 space-y-2">
                  <Utensils className="w-8 h-8 text-slate-300 mx-auto" />
                  <p className="text-xs text-slate-400 italic">
                    {isArabic
                      ? "انقر على علامة (+) بجوار الأطباق لإضافتها لبوفيه حفلتك!"
                      : "Click (+) beside dishes to add them to your custom buffet!"}
                  </p>
                </div>
              ) : (
                selectedBuffetDetails.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between text-xs bg-slate-50 border border-slate-100 p-2 rounded-xl"
                  >
                    <span className="font-bold text-slate-800">
                      • {isArabic ? item.nameAr : item.name}
                    </span>
                    <button
                      onClick={() => toggleItem(item.id)}
                      className="text-slate-400 hover:text-red-500 transition cursor-pointer p-1"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))
              )}
            </div>

            {/* Richness Indicator Meter */}
            <div className="space-y-2 pt-3 border-t border-slate-100">
              <div className="flex justify-between text-xs font-extrabold">
                <span className="text-slate-600">{isArabic ? "تنوع وغنى البوفيه:" : "Buffet Variety Richness:"}</span>
                <span className="text-blue-600 font-mono">{richnessScore}%</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-blue-600 to-indigo-600 h-2.5 rounded-full transition-all duration-300"
                  style={{ width: `${richnessScore}%` }}
                />
              </div>
            </div>

            {/* Recommended Offer Badge */}
            <div className="bg-blue-50 border border-blue-200 rounded-2xl p-3.5 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-blue-900">
                  {isArabic ? "العرض المناسب المقترح:" : "Recommended Offer Level:"}
                </span>
                <span className="text-xs font-black font-mono bg-blue-600 text-white px-2 py-0.5 rounded-md">
                  {recommendedLength}M
                </span>
              </div>
              <p className="text-[11px] text-slate-600 leading-relaxed">
                {isArabic
                  ? `تنوع الأطباق المختارة يتطلب بوفيه مفتوح بطول لا يقل عن ${recommendedLength} أمتار (العرض رقم ${recommendedOfferId}).`
                  : `Your dish selection requires a buffet length of at least ${recommendedLength} meters (Offer #${recommendedOfferId}).`}
              </p>

              {onSelectOffer && (
                <button
                  onClick={() => onSelectOffer(recommendedOfferId)}
                  className="w-full mt-1 py-2 bg-slate-900 hover:bg-blue-600 text-white font-extrabold text-xs rounded-xl transition flex items-center justify-center gap-1.5 shadow-sm cursor-pointer"
                >
                  <Calculator className="w-3.5 h-3.5 text-amber-300" />
                  <span>{isArabic ? `احسب تكلفة العرض رقم ${recommendedOfferId}` : `Calculate Offer #${recommendedOfferId}`}</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* 4. TAB CONTENT 2: HYGIENE & CERTIFIED QUALITY PROTOCOLS */}
      {activeTab === "hygiene" && (
        <section className="bg-white border border-slate-200 rounded-3xl p-4 sm:p-7 space-y-5 shadow-sm">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 border-b border-slate-100 pb-3">
            <div className="space-y-1">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-full text-[10px] font-black uppercase tracking-wider">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                <span>{isArabic ? "معايير السلامة والجودة الغذائية المعتمدة" : "CERTIFIED FOOD HYGIENE & SAFETY"}</span>
              </span>
              <h4 className="text-base sm:text-xl font-black text-slate-900 font-serif">
                {isArabic ? "بروتوكولات التوريد والتحضير الصحي للبوفيه" : "Sourcing Authenticity & Sanitary Standards"}
              </h4>
              <p className="text-xs text-slate-500">
                {isArabic
                  ? "نلتزم بأعلى معايير الرقابة البلدية والصحية لضمان سلامة وجودة كل طبق يُقدم لضيوفكم الكرام."
                  : "Strict compliance with municipal health codes to guarantee immaculate food quality for your guests"}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {/* Sourcing */}
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-2">
              <div className="flex items-center gap-2 border-b border-slate-200 pb-2">
                <div className="p-2 bg-emerald-100 text-emerald-700 rounded-xl">
                  <Utensils className="w-4 h-4" />
                </div>
                <h5 className="font-extrabold text-xs text-slate-900">
                  {isArabic ? "مصدر اللحوم والدجاج" : "Elite Fresh Sourcing"}
                </h5>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                {isArabic
                  ? "جميع اللحوم المستخدمة بلدي طازجة ١٠٠٪ مذبوحة محلياً وتخضع للفحص البيطري الرسمي. لا نستخدم اللحوم المجمدة نهائياً، والدجاج مبرّد طازج يومياً من مزارع وطنية معتمدة."
                  : "100% fresh local meat sourced from certified municipality slaughterhouses. Absolutely no frozen meats; chicken is fresh chilled daily from domestic poultry farms."}
              </p>
            </div>

            {/* Temperature Controls */}
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-2">
              <div className="flex items-center gap-2 border-b border-slate-200 pb-2">
                <div className="p-2 bg-blue-100 text-blue-700 rounded-xl">
                  <Flame className="w-4 h-4" />
                </div>
                <h5 className="font-extrabold text-xs text-slate-900">
                  {isArabic ? "التحكم بالدرجات الحرارية" : "Temperature Control"}
                </h5>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                {isArabic
                  ? "نلتزم بقاعدة السلامة الحرارية: الأطباق الساخنة تُحفظ باستمرار فوق درجة ٦٥ مئوية في سخانات الفولاذ، بينما تُحفظ المقبلات والحلويات باردة تحت درجة ٥ مئوية طوال الحفل."
                  : "Rigid temperature logging: Hot entrees are continuously held above 65°C in chafing dishes, and cold appetizers or desserts are maintained below 5°C throughout the event."}
              </p>
            </div>

            {/* Insulated Transport */}
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-2">
              <div className="flex items-center gap-2 border-b border-slate-200 pb-2">
                <div className="p-2 bg-amber-100 text-amber-800 rounded-xl">
                  <Layers className="w-4 h-4" />
                </div>
                <h5 className="font-extrabold text-xs text-slate-900">
                  {isArabic ? "الحفظ والنقل المعزول" : "Insulated Transport"}
                </h5>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                {isArabic
                  ? "يتم نقل الأغذية من المطابخ المركزية المعتمدة إلى القاعة مباشرة عبر سيارات مخصصة ومعقمة ومجهزة بحاويات حرارية معزولة ومحكمة الغلق لحماية الطعام من الأتربة وعوامل الجو."
                  : "Dishes are transported in hermetically sealed, heavy-duty insulated thermal containers within dedicated clean vehicles to fully isolate foods from outside airborne dust."}
              </p>
            </div>

            {/* Staff Certification */}
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-2">
              <div className="flex items-center gap-2 border-b border-slate-200 pb-2">
                <div className="p-2 bg-purple-100 text-purple-700 rounded-xl">
                  <Award className="w-4 h-4" />
                </div>
                <h5 className="font-extrabold text-xs text-slate-900">
                  {isArabic ? "طاقم مرخص ومعتمد" : "Staff Licensing"}
                </h5>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                {isArabic
                  ? "جميع الطهاة ومقدمي ومقدمات الطعام يحملون شهادات صحية حكومية سارية وموثقة، ويلتزمون بارتداء القفازات، الكمامات، وأغطية الرأس مع التعقيم المستمر قبل وأثناء الخدمة."
                  : "All culinary chefs and servers hold valid active government medical certificates. They strictly operate wearing hairnets, face masks, and sanitizing gloves with continuous hand-washing."}
              </p>
            </div>
          </div>
        </section>
      )}

      {/* 5. TAB CONTENT 3: REAL CATERING VISUAL GALLERY */}
      {activeTab === "gallery" && (
        <section className="bg-white border border-slate-200 rounded-3xl p-4 sm:p-7 space-y-5 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
            <div className="space-y-1">
              <span className="inline-flex items-center gap-1 text-[10px] text-blue-600 font-mono font-bold uppercase tracking-widest">
                <Sparkles className="w-3.5 h-3.5 text-blue-600" />
                <span>{isArabic ? "توثيق حي حقيقي" : "REAL VENUE DOCUMENTATION"}</span>
              </span>
              <h4 className="text-base sm:text-xl font-black text-slate-900 font-serif">
                {isArabic ? "معاينة حقيقية لضيافة وبوفيه الياقوت الماسي" : "Real Photo & Video Catering Gallery"}
              </h4>
              <p className="text-xs text-slate-500">
                {isArabic
                  ? "تصفح الصور والفيديوهات الملتقطة من البوفيه والضيافة والحلويات لتجربة حقيقية متكاملة."
                  : "Browse un-edited visual resources showing our actual food setups, fruit towers, and Arabic hospitality."}
              </p>
            </div>
            <span className="text-[10px] sm:text-xs font-bold text-blue-700 bg-blue-50 border border-blue-200 px-3 py-1 rounded-full self-start sm:self-center">
              {isArabic ? "٥ أوساط تفاعلية" : "5 Interactive Media"}
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
            {cateringMedia.map((item) => (
              <div
                key={item.id}
                onClick={() => {
                  setLightboxItem(item);
                  setUseIframe(true);
                }}
                className="group relative bg-slate-900 rounded-2xl overflow-hidden aspect-[4/3] border border-slate-200 hover:border-blue-400 hover:shadow-lg transition-all duration-300 cursor-pointer"
              >
                {item.hasTextDetails ? (
                  <div className="w-full h-full relative flex flex-col justify-between p-3 bg-gradient-to-br from-slate-900 via-slate-950 to-emerald-950 text-white overflow-hidden">
                    <div className="flex items-center justify-between border-b border-white/10 pb-1.5 relative z-10">
                      <span className="text-[8px] font-mono text-emerald-400 font-bold bg-emerald-500/10 px-1.5 py-0.5 rounded border border-emerald-500/20">
                        {isArabic ? "باقة تفاعلية" : "INTERACTIVE"}
                      </span>
                      <Sparkles className="w-3 h-3 text-emerald-400" />
                    </div>

                    <div className="my-auto flex flex-col items-center justify-center text-center space-y-1 relative z-10">
                      {item.id === 13 ? (
                        <div className="w-7 h-7 rounded-full bg-emerald-600/20 border border-emerald-400/30 flex items-center justify-center text-emerald-400">
                          <Utensils className="w-3.5 h-3.5" />
                        </div>
                      ) : (
                        <div className="w-7 h-7 rounded-full bg-amber-600/20 border border-amber-400/30 flex items-center justify-center text-amber-400">
                          <Coffee className="w-3.5 h-3.5" />
                        </div>
                      )}
                      <span className="text-[10px] font-bold text-slate-100 leading-tight">
                        {isArabic ? item.title : item.titleEn}
                      </span>
                    </div>
                  </div>
                ) : (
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
                )}

                {/* Clean Hover Overlay with Zoom Icon - No text on image */}
                <div className="absolute inset-0 bg-slate-950/20 opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none flex items-center justify-center">
                  <div className="p-2 rounded-full bg-slate-900/80 text-white border border-white/20 shadow-lg backdrop-blur-sm">
                    <Maximize2 className="w-3.5 h-3.5" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 6. STICKY MOBILE BOTTOM FLOATING BAR FOR MY SELECTED PLATE */}
      {selectedItems.length > 0 && (
        <div className="block lg:hidden fixed bottom-4 left-4 right-4 z-40">
          <div className="bg-slate-900/95 backdrop-blur-md text-white border border-slate-700 p-2.5 rounded-2xl shadow-2xl flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <div className="px-2 py-1 bg-blue-600 text-white rounded-xl font-mono text-xs font-black">
                {selectedItems.length}
              </div>
              <div>
                <span className="text-xs font-extrabold text-white block">
                  {isArabic ? `بوفيه ${recommendedLength} أمتار` : `${recommendedLength}M Buffet`}
                </span>
                <span className="text-[10px] text-slate-300 font-mono">
                  {isArabic ? `غنى البوفيه: ${richnessScore}%` : `Richness: ${richnessScore}%`}
                </span>
              </div>
            </div>

            <button
              onClick={() => setShowMobilePlateSheet(true)}
              className="py-2 px-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-extrabold text-xs rounded-xl shadow-md flex items-center gap-1.5 cursor-pointer"
            >
              <Utensils className="w-3.5 h-3.5 text-amber-300" />
              <span>{isArabic ? "تخصيص البوفيه" : "Customize Plate"}</span>
            </button>
          </div>
        </div>
      )}

      {/* 7. MOBILE PLATE BOTTOM SHEET / MODAL */}
      <AnimatePresence>
        {showMobilePlateSheet && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-950/80 backdrop-blur-xs z-50 flex flex-col justify-end lg:hidden"
            onClick={() => setShowMobilePlateSheet(false)}
          >
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 250 }}
              className="bg-white rounded-t-3xl p-4 sm:p-5 space-y-4 max-h-[85vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div className="flex items-center gap-2">
                  <Utensils className="w-5 h-5 text-blue-600" />
                  <div>
                    <h4 className="font-extrabold text-sm sm:text-base text-slate-900">
                      {isArabic ? "الأطباق المختارة لبوفيه حفلتك" : "Your Custom Buffet Plate"}
                    </h4>
                    <span className="text-xs text-slate-500 font-mono">
                      {selectedItems.length} {isArabic ? "أطباق محددة" : "selected dishes"}
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => setShowMobilePlateSheet(false)}
                  className="p-1.5 bg-slate-100 rounded-full text-slate-500 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Quick Action buttons inside mobile sheet */}
              <div className="flex items-center justify-between gap-2 text-xs bg-slate-50 p-2 rounded-xl border border-slate-100">
                <button
                  onClick={selectAllCategoryItems}
                  className="text-blue-600 font-extrabold cursor-pointer hover:underline"
                >
                  {isArabic ? "+ تحديد كافة الأطباق" : "+ Select All"}
                </button>
                <button
                  onClick={clearAllPlateItems}
                  className="text-red-500 font-bold cursor-pointer hover:underline"
                >
                  {isArabic ? "مسح الكل" : "Clear All"}
                </button>
              </div>

              {/* Selected List */}
              <div className="space-y-1.5 max-h-[240px] overflow-y-auto pr-1">
                {selectedBuffetDetails.length === 0 ? (
                  <p className="text-xs text-slate-400 italic text-center py-6">
                    {isArabic ? "لم تقم باختيار أي أطباق بعد." : "No dishes selected yet."}
                  </p>
                ) : (
                  selectedBuffetDetails.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between text-xs bg-slate-50 border border-slate-100 p-2 rounded-xl"
                    >
                      <span className="font-bold text-slate-800">
                        • {isArabic ? item.nameAr : item.name}
                      </span>
                      <button
                        onClick={() => toggleItem(item.id)}
                        className="text-slate-400 hover:text-red-500 p-1 cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))
                )}
              </div>

              {/* Recommendation Box */}
              <div className="bg-blue-50 border border-blue-200 rounded-2xl p-3.5 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-blue-900">
                    {isArabic ? "العرض المناسب المقترح:" : "Recommended Offer:"}
                  </span>
                  <span className="text-xs font-black font-mono bg-blue-600 text-white px-2 py-0.5 rounded-md">
                    {recommendedLength}M (Offer #{recommendedOfferId})
                  </span>
                </div>
                <p className="text-[11px] text-slate-600 leading-snug">
                  {isArabic
                    ? `يتطلب هذا العدد بوفيه مفتوح بطول لا يقل عن ${recommendedLength} أمتار.`
                    : `Requires an open buffet length of at least ${recommendedLength} meters.`}
                </p>

                {onSelectOffer && (
                  <button
                    onClick={() => {
                      setShowMobilePlateSheet(false);
                      onSelectOffer(recommendedOfferId);
                    }}
                    className="w-full py-2.5 bg-blue-600 text-white font-extrabold text-xs rounded-xl shadow-md flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Calculator className="w-4 h-4 text-amber-300" />
                    <span>{isArabic ? `احسب تكلفة العرض رقم ${recommendedOfferId}` : `Calculate Offer #${recommendedOfferId}`}</span>
                  </button>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 8. DISH DETAIL MODAL */}
      <AnimatePresence>
        {detailModalItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-950/80 backdrop-blur-xs z-50 flex items-center justify-center p-4"
            onClick={() => setDetailModalItem(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-3xl p-5 sm:p-6 max-w-md w-full space-y-4 border border-slate-200 shadow-2xl relative"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setDetailModalItem(null)}
                className="absolute top-4 left-4 p-1.5 bg-slate-100 hover:bg-slate-200 rounded-full text-slate-600 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              {detailModalItem.image && (
                <div className="w-full h-44 rounded-2xl overflow-hidden border border-slate-200 shadow-xs">
                  <img
                    src={detailModalItem.image}
                    alt={isArabic ? detailModalItem.nameAr : detailModalItem.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              <div className="space-y-1 pr-6">
                <span className="text-[10px] font-mono font-bold bg-blue-50 text-blue-700 px-2 py-0.5 rounded-md">
                  {isArabic
                    ? categories.find((c) => c.id === detailModalItem.category)?.nameAr
                    : detailModalItem.category}
                </span>
                <h3 className="text-base sm:text-lg font-black text-slate-900 font-serif">
                  {isArabic ? detailModalItem.nameAr : detailModalItem.name}
                </h3>
              </div>

              <div className="space-y-3 text-xs text-slate-600 border-t border-b border-slate-100 py-3">
                <p className="leading-relaxed">
                  {isArabic ? detailModalItem.descriptionAr : detailModalItem.description}
                </p>

                <div className="space-y-1.5 bg-slate-50 p-3 rounded-xl border border-slate-200/80">
                  <span className="font-bold text-slate-800 block">
                    {isArabic ? "معلومات الضيافة والتقديم:" : "Hospitality & Serving Info:"}
                  </span>
                  <ul className="space-y-1 text-[11px] text-slate-600">
                    <li className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      <span>{isArabic ? "يُعد ويُطهى طازجاً يوم المناسبة مباشرة." : "Prepared and cooked 100% fresh on event day."}</span>
                    </li>
                    <li className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      <span>{isArabic ? "مقدّم في سخانات استيل فندقية حفظ حراري." : "Served in hotel-grade thermal stainless chafers."}</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 pt-1">
                <button
                  onClick={() => {
                    toggleItem(detailModalItem.id);
                    setDetailModalItem(null);
                  }}
                  className={`w-full py-2.5 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer ${
                    selectedItems.includes(detailModalItem.id)
                      ? "bg-slate-200 text-slate-800 hover:bg-red-50 hover:text-red-600"
                      : "bg-blue-600 text-white hover:bg-blue-700 shadow-md"
                  }`}
                >
                  {selectedItems.includes(detailModalItem.id) ? (
                    <>
                      <Minus className="w-4 h-4" />
                      <span>{isArabic ? "إزالة الطبق من البوفيه" : "Remove from Plate"}</span>
                    </>
                  ) : (
                    <>
                      <Plus className="w-4 h-4" />
                      <span>{isArabic ? "إضافة الطبق لبوفيه حفلتك" : "Add to My Plate"}</span>
                    </>
                  )}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 9. LIGHTBOX MEDIA MODAL */}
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
                  {isArabic ? "معاينة حية من بوفيه قاعة الياقوت" : "Al-Yaqout Live Buffet Preview"}
                </p>
              </div>

              <div className="flex items-center gap-2">
                {!lightboxItem.hasTextDetails && (
                  <button
                    onClick={() => setUseIframe(!useIframe)}
                    className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-blue-600 text-white transition hover:bg-blue-700 cursor-pointer"
                  >
                    {useIframe ? <Play className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    <span>
                      {useIframe
                        ? isArabic
                          ? "مشغل تفاعلي"
                          : "Interactive Player"
                        : isArabic
                        ? "عرض سريع"
                        : "Static View"}
                    </span>
                  </button>
                )}

                <button
                  onClick={() => setLightboxItem(null)}
                  className="bg-slate-800 text-slate-300 hover:bg-blue-600 hover:text-white p-2 rounded-lg transition cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Stage */}
            <div className="flex-1 relative flex items-center justify-center p-4">
              <div
                className={`w-full max-w-4xl rounded-2xl overflow-hidden flex items-center justify-center relative shadow-2xl ${
                  lightboxItem.hasTextDetails
                    ? "bg-white p-2 sm:p-4 h-[82vh] sm:h-[78vh] md:h-[72vh]"
                    : "bg-slate-900 border border-slate-800 h-[65vh] md:h-[72vh]"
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

            <div className="bg-slate-900/90 py-3 px-6 text-center text-xs text-slate-400">
              {isArabic
                ? "يمكنك تصفح كامل البوفيه والخدمات المشمولة بالتنقل بين باقي الأقسام بالتفصيل."
                : "Explore all buffet dishes and features easily across our interactive view tabs."}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
