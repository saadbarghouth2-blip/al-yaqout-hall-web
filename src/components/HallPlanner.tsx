import React, { useState } from "react";
import { DEFAULT_TABLES, GALLERY_ITEMS, CONTACT_INFO } from "../data";
import { getImageSrcSet } from "../utils/imageUtils";
import { SeatingTable } from "../types";
import { 
  Move, Edit2, Plus, Minus, RotateCcw, Sofa, HelpCircle, TableProperties, Circle, Square, 
  Play, Eye, ExternalLink, Maximize2, Sparkles, X, Heart, GraduationCap, Users, Copy, 
  Trash2, Sun, Moon, Lock, Unlock, Layers, Zap, Volume2, CloudFog, Crown, Share2, FileText, 
  CheckCircle2, UserCheck, Sliders, Check
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useToast } from "../context/ToastContext";

const PRESETS: Record<string, SeatingTable[]> = {
  hundred: [
    // Key Anchors
    { id: 101, x: 50, y: 8, seats: 3, label: "الكوشة الرئيسية (Kousha Stage)", type: "kousha" },
    { id: 102, x: 50, y: 38, seats: 0, label: "الممر المضيء (Mirrored Walkway)", type: "aisle" },
    { id: 103, x: 50, y: 92, seats: 0, label: "بوابة الدخول الرئيسية (Main Entrance)", type: "entrance" },
    { id: 104, x: 8, y: 50, seats: 0, label: "طاولة البوفيه (Buffet)", type: "buffet" },
    { id: 105, x: 88, y: 8, seats: 6, label: "جناح VIP الملكي (VIP Suite)", type: "couch" },

    // Left Wing (5 tables x 8 seats = 40 seats)
    { id: 1, x: 22, y: 18, seats: 8, label: "طاولة كبار الشخصيات 1", type: "round" },
    { id: 2, x: 22, y: 36, seats: 8, label: "طاولة عائلة العروسة 2", type: "round" },
    { id: 3, x: 22, y: 54, seats: 8, label: "طاولة عائلية 3", type: "round" },
    { id: 4, x: 22, y: 72, seats: 8, label: "طاولة صديقات العروسة 4", type: "round" },
    { id: 5, x: 22, y: 88, seats: 8, label: "طاولة ضيوف 5", type: "round" },

    // Right Wing (5 tables x 8 seats = 40 seats)
    { id: 6, x: 78, y: 18, seats: 8, label: "طاولة كبار الشخصيات 6", type: "round" },
    { id: 7, x: 78, y: 36, seats: 8, label: "طاولة عائلة العريس 7", type: "round" },
    { id: 8, x: 78, y: 54, seats: 8, label: "طاولة عائلية 8", type: "round" },
    { id: 9, x: 78, y: 72, seats: 8, label: "طاولة زميلات العمل 9", type: "round" },
    { id: 10, x: 78, y: 88, seats: 8, label: "طاولة ضيوف 10", type: "round" },

    // Center Royal Tables (2 tables x 7 seats = 14 seats)
    { id: 11, x: 50, y: 68, seats: 7, label: "طاولة الشرف الملكية 11", type: "round" },
    { id: 12, x: 50, y: 82, seats: 7, label: "طاولة الأقارب الملكية 12", type: "round" }
  ],
  default: DEFAULT_TABLES,
  wedding: [
    { id: 101, x: 50, y: 8, seats: 3, label: "الكوشة الرئيسية (Kousha Stage)", type: "kousha" },
    { id: 102, x: 50, y: 38, seats: 0, label: "الممر المضيء (Mirrored Walkway)", type: "aisle" },
    { id: 103, x: 50, y: 92, seats: 0, label: "بوابة الدخول الرئيسية (Main Entrance)", type: "entrance" },
    { id: 104, x: 8, y: 50, seats: 0, label: "طاولة البوفيه (Buffet)", type: "buffet" },
    { id: 105, x: 88, y: 8, seats: 4, label: "جناح VIP (VIP Suite)", type: "couch" },
    { id: 1, x: 25, y: 24, seats: 8, label: "طاولة 1", type: "round" },
    { id: 2, x: 25, y: 48, seats: 8, label: "طاولة 2", type: "round" },
    { id: 3, x: 25, y: 72, seats: 8, label: "طاولة 3", type: "round" },
    { id: 4, x: 75, y: 24, seats: 8, label: "طاولة 4", type: "round" },
    { id: 5, x: 75, y: 48, seats: 8, label: "طاولة 5", type: "round" },
    { id: 6, x: 75, y: 72, seats: 8, label: "طاولة 6", type: "round" },
    { id: 7, x: 50, y: 72, seats: 10, label: "طاولة ملكية 7", type: "round" }
  ],
  graduation: [
    { id: 101, x: 50, y: 8, seats: 3, label: "الكوشة الرئيسية (Kousha Stage)", type: "kousha" },
    { id: 102, x: 50, y: 38, seats: 0, label: "الممر المضيء (Mirrored Walkway)", type: "aisle" },
    { id: 103, x: 50, y: 92, seats: 0, label: "بوابة الدخول الرئيسية (Main Entrance)", type: "entrance" },
    { id: 104, x: 8, y: 50, seats: 0, label: "طاولة البوفيه (Buffet)", type: "buffet" },
    { id: 105, x: 88, y: 8, seats: 4, label: "جناح VIP (VIP Suite)", type: "couch" },
    { id: 1, x: 25, y: 22, seats: 6, label: "طاولة الخريجين 1", type: "round" },
    { id: 2, x: 25, y: 42, seats: 6, label: "طاولة الخريجين 2", type: "round" },
    { id: 3, x: 25, y: 62, seats: 6, label: "طاولة عائلية 3", type: "round" },
    { id: 4, x: 25, y: 82, seats: 6, label: "طاولة عائلية 4", type: "round" },
    { id: 5, x: 75, y: 22, seats: 6, label: "طاولة الخريجين 5", type: "round" },
    { id: 6, x: 75, y: 42, seats: 6, label: "طاولة الخريجين 6", type: "round" },
    { id: 7, x: 75, y: 62, seats: 6, label: "طاولة عائلية 7", type: "round" },
    { id: 8, x: 75, y: 82, seats: 6, label: "طاولة عائلية 8", type: "round" },
    { id: 9, x: 50, y: 72, seats: 8, label: "طاولة شرفية 9", type: "round" }
  ],
  family: [
    { id: 101, x: 50, y: 8, seats: 3, label: "الكوشة الرئيسية (Kousha Stage)", type: "kousha" },
    { id: 102, x: 50, y: 38, seats: 0, label: "الممر المضيء (Mirrored Walkway)", type: "aisle" },
    { id: 103, x: 50, y: 92, seats: 0, label: "بوابة الدخول الرئيسية (Main Entrance)", type: "entrance" },
    { id: 104, x: 8, y: 50, seats: 0, label: "طاولة البوفيه (Buffet)", type: "buffet" },
    { id: 105, x: 88, y: 8, seats: 4, label: "جناح VIP (VIP Suite)", type: "couch" },
    { id: 1, x: 26, y: 30, seats: 10, label: "طاولة كبار السن", type: "round" },
    { id: 2, x: 26, y: 60, seats: 10, label: "طاولة العائلة الكبرى 1", type: "round" },
    { id: 3, x: 74, y: 30, seats: 10, label: "طاولة كبار الشخصيات", type: "round" },
    { id: 4, x: 74, y: 60, seats: 10, label: "طاولة العائلة الكبرى 2", type: "round" },
    { id: 5, x: 50, y: 72, seats: 12, label: "طاولة السهرة العائلية", type: "round" }
  ]
};

interface HallPlannerProps {
  isArabic: boolean;
}

export default function HallPlanner({ isArabic }: HallPlannerProps) {
  const toast = useToast();
  // Default directly to the 100 Guests Royal Setup
  const [tables, setTables] = useState<SeatingTable[]>(PRESETS.hundred);
  const [selectedTableId, setSelectedTableId] = useState<number | null>(null);
  const [editingLabel, setEditingLabel] = useState<string>("");
  const [lightboxItem, setLightboxItem] = useState<any | null>(null);
  const [useIframe, setUseIframe] = useState<boolean>(true);
  const [draggingTableId, setDraggingTableId] = useState<number | null>(null);
  const [activePreset, setActivePreset] = useState<"hundred" | "default" | "wedding" | "graduation" | "family">("hundred");
  const [isNightMode, setIsNightMode] = useState<boolean>(true);
  const [ambience, setAmbience] = useState<"gold" | "twilight" | "daylight">("gold");
  const [isGridSnap, setIsGridSnap] = useState<boolean>(true);

  // Atmospheric Interactive FX States
  const [showSpotlight, setShowSpotlight] = useState<boolean>(true);
  const [showFog, setShowFog] = useState<boolean>(false);
  const [showLasers, setShowLasers] = useState<boolean>(false);
  const [showSoundZone, setShowSoundZone] = useState<boolean>(false);

  // Seat View Modal State
  const [seatViewModalTable, setSeatViewModalTable] = useState<SeatingTable | null>(null);

  // Table Assignments state for 100 guests chart
  const [tableAssignments, setTableAssignments] = useState<Record<number, { guestNames: string; familyTag: string; isVIP: boolean }>>({
    1: { guestNames: "عائلة آل الغامدي (8 أفراد)", familyTag: "كبار الشخصيات VIP", isVIP: true },
    2: { guestNames: "أقارب العروسة (8 أفراد)", familyTag: "عائلة العروسة", isVIP: false },
    3: { guestNames: "عائلة آل الشهري (8 أفراد)", familyTag: "أقارب", isVIP: false },
    4: { guestNames: "صديقات العروسة والمقربين (8 أفراد)", familyTag: "صديقات", isVIP: false },
    5: { guestNames: "ضيوف العائلة الكريمة (8 أفراد)", familyTag: "ضيوف", isVIP: false },
    6: { guestNames: "كبار الضيوف والداعمين (8 أفراد)", familyTag: "كبار الشخصيات VIP", isVIP: true },
    7: { guestNames: "أقارب العريس (8 أفراد)", familyTag: "عائلة العريس", isVIP: false },
    8: { guestNames: "عائلة آل الزهراني (8 أفراد)", familyTag: "أقارب", isVIP: false },
    9: { guestNames: "زميلات العمل والخريجات (8 أفراد)", familyTag: "زملاء", isVIP: false },
    10: { guestNames: "ضيوف الحفل الكرام (8 أفراد)", familyTag: "ضيوف", isVIP: false },
    11: { guestNames: "طاولة الشرف الملكية - والدة العروسة وأخواتها (7 أفراد)", familyTag: "شرفي ملكي", isVIP: true },
    12: { guestNames: "طاولة الشرف الثانية - خالات وعمات العروسة (7 أفراد)", familyTag: "شرفي ملكي", isVIP: true },
  });

  const applyPreset = (presetKey: "hundred" | "default" | "wedding" | "graduation" | "family") => {
    setActivePreset(presetKey);
    const presetTables = PRESETS[presetKey];
    setTables(presetTables);
    setSelectedTableId(null);
    
    let msgEn = "";
    let msgAr = "";
    if (presetKey === "hundred") {
      msgEn = "100-Guest Royal Full Capacity Setup applied! 12 circular tables perfectly distributed.";
      msgAr = "تم تطبيق تنسيق الـ 100 ضيف بالكامل! 12 طاولة دائرية موزعة بانتظام وبسعة م مكتملة.";
    } else if (presetKey === "default") {
      msgEn = "Default blueprint loaded.";
      msgAr = "تم تحميل المخطط الافتراضي للقاعة.";
    } else if (presetKey === "wedding") {
      msgEn = "Luxury Wedding Setup applied! Clear aisle & spacious tables.";
      msgAr = "تم تطبيق تنسيق الزفاف الفاخر! ممر مفتوح وطاولات متسعة.";
    } else if (presetKey === "graduation") {
      msgEn = "Graduation ceremony setup applied! Symmetrical tables around the catwalk.";
      msgAr = "تم تطبيق تنسيق حفل التخرج! توزيع متناسق حول ممر الزفة.";
    } else if (presetKey === "family") {
      msgEn = "Warm family gathering setup applied! Large comfortable circular tables.";
      msgAr = "تم تطبيق التنسيق العائلي! طاولات دائرية كبرى ومقاعد دافئة.";
    }
    
    toast.success(msgEn, msgAr, "Layout Preset Applied", "تم تطبيق التنسيق");
  };

  // Calculate stats
  const totalTablesCount = tables.filter((t) => t.type === "round" || t.type === "square").length;
  const totalSeats = tables.reduce((sum, t) => sum + (t.seats || 0), 0);

  const activeTable = tables.find((t) => t.id === selectedTableId);

  // Helper to parse localized labels
  const getLocalizedLabel = (label: string, isAr: boolean) => {
    const match = label.match(/^([^(]+)\s*\(([^)]+)\)$/);
    if (match) {
      const ar = match[1].trim();
      const en = match[2].trim();
      return isAr ? ar : en;
    }
    return label;
  };

  const getTableDisplayLabel = (label: string, isAr: boolean) => {
    if (label.startsWith("طاولة ")) {
      const num = label.replace("طاولة ", "").trim();
      return isAr ? `طاولة ${num}` : `Table ${num}`;
    }
    if (label.startsWith("طاولة ملكية ")) {
      const num = label.replace("طاولة ملكية ", "").trim();
      return isAr ? `طاولة ملكية ${num}` : `Royal Table ${num}`;
    }
    return getLocalizedLabel(label, isAr);
  };

  // Add a new table to the layout
  const handleAddTable = () => {
    const newId = tables.length > 0 ? Math.max(...tables.map((t) => t.id)) + 1 : 1;
    
    const randomX = Math.floor(Math.random() * 30) + 35;
    const randomY = Math.floor(Math.random() * 30) + 40;

    const newTable: SeatingTable = {
      id: newId,
      x: randomX,
      y: randomY,
      seats: 8,
      label: isArabic ? `طاولة ضيوف ${newId}` : `Guest Table ${newId}`,
      type: "round"
    };

    setTables((prev) => [...prev, newTable]);
    setSelectedTableId(newId);
    setEditingLabel(newTable.label);

    toast.success(
      "A new table has been added to the floorplan! You can drag it to place it.",
      "تمت إضافة طاولة جديدة إلى مخطط القاعة! يمكنك سحبها لتغيير مكانها.",
      "Table Added",
      "تم إضافة طاولة"
    );
  };

  // Duplicate table
  const handleDuplicateTable = (tableId: number) => {
    const tableToCopy = tables.find((t) => t.id === tableId);
    if (!tableToCopy) return;

    const newId = Math.max(...tables.map((t) => t.id)) + 1;
    const newTable: SeatingTable = {
      ...tableToCopy,
      id: newId,
      x: Math.min(88, tableToCopy.x + 6),
      y: Math.min(88, tableToCopy.y + 6),
      label: isArabic ? `${tableToCopy.label} (نسخة)` : `${tableToCopy.label} (Copy)`
    };

    setTables((prev) => [...prev, newTable]);
    setSelectedTableId(newId);
    setEditingLabel(newTable.label);

    toast.success(
      "Table duplicated successfully!",
      "تم تكرار الطاولة بنجاح!",
      "Table Duplicated",
      "تكرار الطاولة"
    );
  };

  // Drag handlers
  const handleStartDrag = (e: React.MouseEvent | React.TouchEvent, id: number) => {
    const table = tables.find(t => t.id === id);
    if (!table || (table.type !== "round" && table.type !== "square")) return;
    
    setDraggingTableId(id);
    setSelectedTableId(id);
    setEditingLabel(table.label);
  };

  const handleCanvasMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (draggingTableId === null) return;
    const rect = e.currentTarget.getBoundingClientRect();
    let x = ((e.clientX - rect.left) / rect.width) * 100;
    let y = ((e.clientY - rect.top) / rect.height) * 100;
    
    if (isGridSnap) {
      x = Math.round(x / 2) * 2;
      y = Math.round(y / 2) * 2;
    }

    const clampedX = Math.round(Math.max(6, Math.min(94, x)));
    const clampedY = Math.round(Math.max(8, Math.min(92, y)));

    setTables(prev => prev.map(t => t.id === draggingTableId ? { ...t, x: clampedX, y: clampedY } : t));
  };

  const handleCanvasTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (draggingTableId === null) return;
    if (e.touches.length === 0) return;
    const touch = e.touches[0];
    const rect = e.currentTarget.getBoundingClientRect();
    let x = ((touch.clientX - rect.left) / rect.width) * 100;
    let y = ((touch.clientY - rect.top) / rect.height) * 100;
    
    if (isGridSnap) {
      x = Math.round(x / 2) * 2;
      y = Math.round(y / 2) * 2;
    }

    const clampedX = Math.round(Math.max(6, Math.min(94, x)));
    const clampedY = Math.round(Math.max(8, Math.min(92, y)));

    setTables(prev => prev.map(t => t.id === draggingTableId ? { ...t, x: clampedX, y: clampedY } : t));
  };

  const handleDragEnd = () => {
    setDraggingTableId(null);
  };

  // Modify table seats
  const updateSeats = (tableId: number, delta: number) => {
    setTables((prev) =>
      prev.map((t) => {
        if (t.id === tableId) {
          const newSeats = Math.max(2, Math.min(12, (t.seats || 0) + delta));
          return { ...t, seats: newSeats };
        }
        return t;
      })
    );
  };

  // Modify table label
  const saveLabel = () => {
    if (selectedTableId === null || !editingLabel.trim()) return;
    setTables((prev) =>
      prev.map((t) => (t.id === selectedTableId ? { ...t, label: editingLabel } : t))
    );
    setSelectedTableId(null);
    toast.success(
      "Table designation updated!",
      "تم تحديث مسمى الطاولة بنجاح!",
      "Label Saved",
      "حفظ المسمى"
    );
  };

  const removeTable = (tableId: number) => {
    setTables((prev) => prev.filter((t) => t.id !== tableId));
    setSelectedTableId(null);
    toast.warning(
      "Table has been removed from the floorplan.",
      "تم حذف الطاولة من مخطط القاعة.",
      "Table Removed",
      "حذف الطاولة"
    );
  };

  const handleReset = () => {
    applyPreset("hundred");
  };

  const handleTableClick = (t: SeatingTable) => {
    setSelectedTableId(t.id);
    setEditingLabel(t.label);
  };

  // Update Guest Assignment Note
  const handleUpdateAssignment = (tableId: number, guestNames: string, familyTag: string, isVIP: boolean) => {
    setTableAssignments(prev => ({
      ...prev,
      [tableId]: { guestNames, familyTag, isVIP }
    }));
    toast.success(
      "Guest names assigned to table!",
      "تم حفظ توزيع أسماء الضيوف والعائلة للطاولة بنجاح!",
      "Guests Assigned",
      "توزيع الضيوف"
    );
  };

  // Copy full 100-guest seating chart to WhatsApp
  const handleExportSeatingChartWhatsApp = () => {
    let summaryText = isArabic 
      ? `🏛️ *كشف وتوزيع طاولات ضيوف قاعة الياقوت (سعة 100 ضيف)*:\n` 
      : `🏛️ *Al-Yaqout Hall Seating Chart (100 Guests Capacity)*:\n`;

    tables
      .filter(t => t.type === "round" || t.type === "square")
      .forEach(t => {
        const assign = tableAssignments[t.id];
        const label = getTableDisplayLabel(t.label, isArabic);
        const nameStr = assign?.guestNames ? ` - ${assign.guestNames}` : "";
        const tagStr = assign?.familyTag ? ` [${assign.familyTag}]` : "";
        summaryText += `• *${label}* (${t.seats} مقاعد)${tagStr}${nameStr}\n`;
      });

    summaryText += `\n📍 *الموقع*: جدة - حي أبحر الشمالية (طريق الملك سعود)\n📞 *للاستفسار والحجز*: ${CONTACT_INFO.phoneFormatted}`;

    const encoded = encodeURIComponent(summaryText);
    window.open(`https://wa.me/?text=${encoded}`, "_blank");

    toast.success(
      "Seating chart opened in WhatsApp!",
      "تم فتح كشف توزيع طاولات الضيوف في الواتساب جاهزاً للإرسال!",
      "Seating Chart Shared",
      "مشاركة توزيع الطاولات"
    );
  };

  // Filter hall interior and decor media items
  const hallMedia = GALLERY_ITEMS.filter(item => item.category === "interior" || item.category === "decor");

  return (
    <div id="hall-planner-section" className="space-y-6" style={{ direction: isArabic ? "rtl" : "ltr" }}>
      {/* Introduction Header Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <Sparkles className="w-5 h-5 text-amber-400 animate-pulse" />
            <h3 className="font-bold text-lg md:text-xl text-white font-serif tracking-tight">
              {isArabic ? "مخطط القاعة التفاعلي والحي (سعة 100 ضيف)" : "Interactive Live Hall Planner & Seating (100 Guests)"}
            </h3>
            <span className="bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 font-black text-[10px] px-2.5 py-0.5 rounded-full shadow-md flex items-center gap-1">
              <Crown className="w-3 h-3 fill-current" />
              {isArabic ? "سعة 100 فرد بالكامل" : "Full 100 Guests"}
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1 font-sans">
            {isArabic
              ? "استكشف التوزيع الحي للـ 100 ضيف، معاينة الرؤية من كل طاولة، التحكم بالمؤثرات الضوئية، وكشف أسماء الضيوف."
              : "Drag & drop tables, preview live seating perspectives, toggle event atmospheric FX, and edit 100-guest seating charts."}
          </p>
        </div>

        {/* Action Controls */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Ambience Lighting Selector */}
          <div className="bg-slate-900 border border-slate-800 p-1 rounded-xl flex items-center gap-1 shadow-inner">
            <button
              onClick={() => setAmbience("gold")}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition flex items-center gap-1 cursor-pointer ${
                ambience === "gold"
                  ? "bg-amber-500 text-slate-950 shadow-sm font-black"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <Sparkles className="w-3 h-3 text-amber-300" />
              <span>{isArabic ? "ذهبي ملكي" : "Royal Gold"}</span>
            </button>
            <button
              onClick={() => setAmbience("twilight")}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition flex items-center gap-1 cursor-pointer ${
                ambience === "twilight"
                  ? "bg-indigo-600 text-white shadow-sm font-black"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <Moon className="w-3 h-3" />
              <span>{isArabic ? "لازوردي" : "Twilight"}</span>
            </button>
            <button
              onClick={() => setAmbience("daylight")}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition flex items-center gap-1 cursor-pointer ${
                ambience === "daylight"
                  ? "bg-amber-100 text-amber-950 shadow-sm font-black"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <Sun className="w-3 h-3 text-amber-600" />
              <span>{isArabic ? "نهاري" : "Daylight"}</span>
            </button>
          </div>

          {/* Grid Snap Toggle */}
          <button
            onClick={() => setIsGridSnap(!isGridSnap)}
            className={`px-2.5 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1 border cursor-pointer ${
              isGridSnap 
                ? "bg-blue-950/80 border-blue-500/50 text-blue-300" 
                : "bg-slate-900 border-slate-700 text-slate-400"
            }`}
            title={isArabic ? "محاذاة تلقائية" : "Toggle Snap to Grid"}
          >
            <Layers className="w-3.5 h-3.5" />
            <span className="text-[11px] font-mono">{isGridSnap ? (isArabic ? "شبكة" : "Grid") : (isArabic ? "حر" : "Free")}</span>
          </button>

          <button
            id="planner-add-table-btn"
            onClick={handleAddTable}
            className="px-3.5 py-1.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 text-xs font-black rounded-xl transition flex items-center gap-1.5 cursor-pointer shadow-md shadow-amber-500/20"
          >
            <Plus className="w-4 h-4 stroke-[2.5]" />
            <span>{isArabic ? "إضافة طاولة" : "Add Table"}</span>
          </button>

          <button
            id="planner-reset-btn"
            onClick={handleReset}
            className="p-2 border border-slate-700 bg-slate-900 hover:border-amber-400 hover:text-amber-300 rounded-xl transition text-slate-400 cursor-pointer shadow-sm"
            title={isArabic ? "إعادة التعيين للتنسيق الافتراضي" : "Reset Layout"}
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Premium Layout Presets Selector */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-3.5 sm:p-4.5 flex flex-col md:flex-row md:items-center justify-between gap-3 shadow-xl">
        <div className="space-y-0.5">
          <span className="text-[10px] font-mono text-amber-400 font-bold uppercase tracking-widest flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            {isArabic ? "تنسيقات القاعة الذكية" : "SMART EVENT BLUEPRINT PRESETS"}
          </span>
          <h4 className="text-xs font-bold text-slate-200">
            {isArabic ? "اختر التنسيق الأكثر ملاءمة لعدد ضيوفك وطبيعة مناسبتك:" : "Select an Optimized Capacity Blueprint:"}
          </h4>
        </div>

        <div className="grid grid-cols-2 sm:flex items-center gap-2 md:gap-2.5 w-full md:w-auto">
          {/* Featured 100 Guests Preset Button */}
          <button
            onClick={() => applyPreset("hundred")}
            className={`px-3 py-2 rounded-xl text-xs font-bold transition-all duration-300 flex items-center justify-center gap-1.5 shadow-sm cursor-pointer border ${
              activePreset === "hundred"
                ? "bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 border-amber-300 text-slate-950 font-black shadow-lg shadow-amber-500/30 scale-[1.02]"
                : "bg-slate-950 border-amber-500/40 text-amber-300 hover:border-amber-400 hover:bg-slate-800"
            }`}
          >
            <Crown className="w-3.5 h-3.5 fill-current text-amber-950" />
            <span>{isArabic ? "تنسيق 100 ضيف بالكامل" : "Full 100 Guests"}</span>
          </button>

          <button
            onClick={() => applyPreset("wedding")}
            className={`px-3 py-2 rounded-xl text-xs font-bold transition-all duration-300 flex items-center justify-center gap-1.5 shadow-sm cursor-pointer border ${
              activePreset === "wedding"
                ? "bg-amber-500 border-amber-400 text-slate-950 font-black shadow-md shadow-amber-500/20"
                : "bg-slate-950 border-slate-800 text-slate-300 hover:border-amber-400/50 hover:bg-slate-800"
            }`}
          >
            <Heart className="w-3.5 h-3.5 text-rose-400 fill-current" />
            <span>{isArabic ? "حفل زفاف" : "Wedding Gala"}</span>
          </button>

          <button
            onClick={() => applyPreset("graduation")}
            className={`px-3 py-2 rounded-xl text-xs font-bold transition-all duration-300 flex items-center justify-center gap-1.5 shadow-sm cursor-pointer border ${
              activePreset === "graduation"
                ? "bg-amber-500 border-amber-400 text-slate-950 font-black shadow-md shadow-amber-500/20"
                : "bg-slate-950 border-slate-800 text-slate-300 hover:border-amber-400/50 hover:bg-slate-800"
            }`}
          >
            <GraduationCap className="w-3.5 h-3.5 text-emerald-400" />
            <span>{isArabic ? "حفل تخرج" : "Graduation"}</span>
          </button>

          <button
            onClick={() => applyPreset("family")}
            className={`px-3 py-2 rounded-xl text-xs font-bold transition-all duration-300 flex items-center justify-center gap-1.5 shadow-sm cursor-pointer border ${
              activePreset === "family"
                ? "bg-amber-500 border-amber-400 text-slate-950 font-black shadow-md shadow-amber-500/20"
                : "bg-slate-950 border-slate-800 text-slate-300 hover:border-amber-400/50 hover:bg-slate-800"
            }`}
          >
            <Users className="w-3.5 h-3.5 text-blue-400" />
            <span>{isArabic ? "عائلي" : "Family"}</span>
          </button>
        </div>
      </div>

      {/* Atmospheric FX Controls Bar */}
      <div className="bg-slate-950/90 border border-slate-800 rounded-2xl p-3 flex flex-wrap items-center justify-between gap-3 text-xs">
        <span className="text-amber-300 font-bold flex items-center gap-1.5 text-xs">
          <Zap className="w-4 h-4 text-amber-400" />
          <span>{isArabic ? "محاكي المؤثرات والأجواء الحية:" : "Live Event FX Simulator:"}</span>
        </span>

        <div className="flex flex-wrap items-center gap-2">
          {/* Spotlight Toggle */}
          <button
            onClick={() => setShowSpotlight(!showSpotlight)}
            className={`px-2.5 py-1 rounded-xl text-[11px] font-bold transition flex items-center gap-1.5 border cursor-pointer ${
              showSpotlight
                ? "bg-amber-500/20 border-amber-400 text-amber-300 font-black"
                : "bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200"
            }`}
          >
            <Sun className="w-3.5 h-3.5 text-amber-400" />
            <span>{isArabic ? "كشاف الزفة والمسرح" : "Bridal Spotlight"}</span>
          </button>

          {/* Fog Machine Toggle */}
          <button
            onClick={() => setShowFog(!showFog)}
            className={`px-2.5 py-1 rounded-xl text-[11px] font-bold transition flex items-center gap-1.5 border cursor-pointer ${
              showFog
                ? "bg-indigo-500/20 border-indigo-400 text-indigo-300 font-black"
                : "bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200"
            }`}
          >
            <CloudFog className="w-3.5 h-3.5 text-indigo-300" />
            <span>{isArabic ? "بخار وضباب المسرح" : "Fog Machine"}</span>
          </button>

          {/* Disco Lasers Toggle */}
          <button
            onClick={() => setShowLasers(!showLasers)}
            className={`px-2.5 py-1 rounded-xl text-[11px] font-bold transition flex items-center gap-1.5 border cursor-pointer ${
              showLasers
                ? "bg-emerald-500/20 border-emerald-400 text-emerald-300 font-black"
                : "bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200"
            }`}
          >
            <Zap className="w-3.5 h-3.5 text-emerald-400" />
            <span>{isArabic ? "إضاءة الديسكو والليزرات" : "Party Lasers"}</span>
          </button>

          {/* Sound Coverage Toggle */}
          <button
            onClick={() => setShowSoundZone(!showSoundZone)}
            className={`px-2.5 py-1 rounded-xl text-[11px] font-bold transition flex items-center gap-1.5 border cursor-pointer ${
              showSoundZone
                ? "bg-purple-500/20 border-purple-400 text-purple-300 font-black"
                : "bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200"
            }`}
          >
            <Volume2 className="w-3.5 h-3.5 text-purple-300" />
            <span>{isArabic ? "تغطية سماعات الدي جي" : "DJ Sound Range"}</span>
          </button>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Layout Stage - 8 Cols */}
        <div className={`lg:col-span-8 rounded-3xl h-[480px] sm:h-[540px] md:h-[600px] relative overflow-hidden flex flex-col justify-between border shadow-2xl transition-all duration-500 ${
          isNightMode 
            ? "bg-slate-950 border-amber-500/30 shadow-amber-500/5" 
            : "bg-slate-900 border-slate-700"
        }`}>
          {/* Ballroom Luxury Floor Texture Grid */}
          <div className="absolute inset-0 opacity-[0.07] pointer-events-none" style={{
            backgroundImage: "radial-gradient(#f59e0b 1px, transparent 1px)",
            backgroundSize: "20px 20px"
          }}></div>

          {/* Stage Lighting Radial Glow Background */}
          {isNightMode && (
            <>
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-36 bg-gradient-to-b from-amber-500/20 via-amber-500/5 to-transparent blur-2xl pointer-events-none" />
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1/2 h-24 bg-gradient-to-t from-blue-500/10 via-transparent to-transparent blur-xl pointer-events-none" />
            </>
          )}

          {/* Interactive Spotlight Beam FX Overlay */}
          {showSpotlight && (
            <div className="absolute inset-0 pointer-events-none z-10 overflow-hidden">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 sm:w-48 h-full bg-gradient-to-b from-amber-300/30 via-amber-400/10 to-transparent clip-triangle blur-xs opacity-80 animate-pulse pointer-events-none" />
            </div>
          )}

          {/* Fog Machine Mist FX Overlay */}
          {showFog && (
            <div className="absolute top-2 left-1/4 right-1/4 h-28 bg-white/10 blur-2xl rounded-full animate-bounce pointer-events-none z-15" />
          )}

          {/* Party Lasers FX Overlay */}
          {showLasers && (
            <div className="absolute inset-0 pointer-events-none z-10 overflow-hidden opacity-70">
              <div className="absolute top-0 left-10 w-[2px] h-full bg-rose-500/80 transform rotate-45 blur-[1px]" />
              <div className="absolute top-0 right-10 w-[2px] h-full bg-emerald-400/80 transform -rotate-45 blur-[1px]" />
              <div className="absolute top-1/2 left-0 w-full h-[2px] bg-cyan-400/60 blur-[1px]" />
            </div>
          )}

          {/* DJ Sound Coverage Area Overlay */}
          {showSoundZone && (
            <div className="absolute inset-0 pointer-events-none z-5 opacity-40">
              <div className="absolute top-4 left-4 w-64 h-64 border-2 border-dashed border-purple-400 rounded-full animate-ping" />
              <div className="absolute top-4 right-4 w-64 h-64 border-2 border-dashed border-purple-400 rounded-full animate-ping" />
            </div>
          )}

          {/* Top Stage Region Header Bar */}
          <div className="py-2 px-3 bg-slate-950/80 backdrop-blur-md border-b border-amber-500/20 text-amber-300 text-[10px] sm:text-xs font-mono uppercase tracking-widest font-bold z-20 flex items-center justify-between shadow-md">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 bg-amber-400 rounded-full animate-ping"></span>
              <span>{isArabic ? "منصة الكوشة الملكية والمدرج" : "ROYAL STAGE & CATWALK ZONE"}</span>
            </div>
            <span className="text-[9px] text-amber-400 bg-slate-900 px-2.5 py-0.5 rounded-full border border-amber-500/30 font-bold">
              {totalSeats} / 100 {isArabic ? "مقعد متصل" : "connected seats"}
            </span>
          </div>

          {/* Main Seating Canvas */}
          <div 
            className="flex-1 w-full relative select-none touch-none"
            onMouseMove={handleCanvasMouseMove}
            onTouchMove={handleCanvasTouchMove}
            onMouseUp={handleDragEnd}
            onMouseLeave={handleDragEnd}
            onTouchEnd={handleDragEnd}
            onTouchCancel={handleDragEnd}
          >
            {/* Alignment Guideline Crosshair when dragging */}
            {draggingTableId !== null && (() => {
              const draggingTable = tables.find(t => t.id === draggingTableId);
              if (!draggingTable) return null;
              return (
                <>
                  <div 
                    className="absolute inset-x-0 border-t border-dashed border-amber-400/40 pointer-events-none z-0"
                    style={{ top: `${draggingTable.y}%` }}
                  />
                  <div 
                    className="absolute inset-y-0 border-l border-dashed border-amber-400/40 pointer-events-none z-0"
                    style={{ left: `${draggingTable.x}%` }}
                  />
                  <div 
                    className="absolute bg-amber-500 text-slate-950 font-black font-mono text-[9px] px-2 py-0.5 rounded-full shadow-lg pointer-events-none z-40 transform -translate-x-1/2 -translate-y-8"
                    style={{ left: `${draggingTable.x}%`, top: `${draggingTable.y}%` }}
                  >
                    X:{draggingTable.x}% Y:{draggingTable.y}%
                  </div>
                </>
              );
            })()}

            {tables.map((t) => {
              const isSelected = selectedTableId === t.id;
              const isDraggingThis = draggingTableId === t.id;
              let cursorStyle = "cursor-pointer";
              
              let elementStyle = "";
              let iconElement = null;
              let childrenDecoration = null;

              if (t.type === "kousha") {
                elementStyle = "bg-gradient-to-r from-amber-400 via-amber-300 to-amber-400 text-slate-950 border border-amber-100 w-36 sm:w-44 h-9 sm:h-11 rounded-xl font-black flex flex-col items-center justify-center shadow-[0_0_20px_rgba(245,158,11,0.5)] z-20 border-b-2 border-b-amber-600";
                iconElement = <Sparkles className="w-3.5 h-3.5 text-slate-950 mb-0.5" />;
              } else if (t.type === "aisle") {
                elementStyle = "bg-gradient-to-b from-amber-300/25 via-indigo-400/15 to-amber-300/25 border-x-2 border-dashed border-amber-400/70 w-12 sm:w-16 h-[130px] sm:h-[180px] rounded-xl flex flex-col items-center justify-center shadow-[0_0_15px_rgba(245,158,11,0.15)] z-0 backdrop-blur-xs";
                childrenDecoration = (
                  <>
                    <div className="absolute inset-y-0 left-1 flex flex-col justify-between py-4 opacity-70 pointer-events-none">
                      <span className="w-1 h-1 bg-amber-300 rounded-full"></span>
                      <span className="w-1 h-1 bg-amber-400 rounded-full"></span>
                      <span className="w-1 h-1 bg-amber-300 rounded-full"></span>
                    </div>
                    <div className="absolute inset-y-0 right-1 flex flex-col justify-between py-4 opacity-70 pointer-events-none">
                      <span className="w-1 h-1 bg-amber-300 rounded-full"></span>
                      <span className="w-1 h-1 bg-amber-400 rounded-full"></span>
                      <span className="w-1 h-1 bg-amber-300 rounded-full"></span>
                    </div>
                  </>
                );
              } else if (t.type === "entrance") {
                elementStyle = "bg-slate-900 border border-emerald-400/80 w-32 sm:w-40 h-8 sm:h-9 rounded-full flex items-center justify-center text-[10px] text-emerald-300 font-bold shadow-md shadow-emerald-500/10 backdrop-blur-md";
              } else if (t.type === "buffet") {
                elementStyle = "bg-gradient-to-b from-amber-900 via-amber-950 to-slate-900 border border-amber-400/80 w-10 sm:w-12 h-[120px] sm:h-[160px] rounded-xl flex flex-col items-center justify-center shadow-lg z-10 backdrop-blur-md";
                childrenDecoration = (
                  <div className="absolute inset-y-0 flex flex-col justify-between py-2.5 items-center pointer-events-none opacity-70">
                    <span className="w-2 h-2 rounded-full border border-amber-300 bg-amber-400/40"></span>
                    <span className="w-2 h-2 rounded-full border border-amber-300 bg-amber-400/40"></span>
                    <span className="w-2 h-2 rounded-full border border-amber-300 bg-amber-400/40"></span>
                  </div>
                );
              } else if (t.type === "couch") {
                elementStyle = "bg-slate-900 border border-purple-400/80 w-24 sm:w-30 h-[48px] sm:h-[56px] rounded-xl flex flex-col items-center justify-center p-1 text-center shadow-lg hover:border-purple-300 backdrop-blur-md z-10";
                iconElement = <Sofa className="w-3.5 h-3.5 text-purple-300 mb-0.5" />;
              } else {
                // Regular tables - Ivory & Gold Luxury Styling
                cursorStyle = draggingTableId === t.id ? "cursor-grabbing" : "cursor-grab";
                elementStyle = `w-11 h-11 sm:w-13 sm:h-13 rounded-full border flex flex-col items-center justify-center text-center shadow-lg transition-all ${
                  isSelected
                    ? "bg-gradient-to-br from-amber-400 via-amber-300 to-amber-500 text-slate-950 font-black border-2 border-white scale-110 shadow-[0_0_20px_rgba(245,158,11,0.7)] ring-4 ring-amber-400/40 z-30"
                    : "bg-gradient-to-br from-amber-50 via-white to-amber-100 text-slate-950 font-black border-2 border-amber-500/80 hover:border-amber-300 hover:scale-105 shadow-md"
                }`;
                childrenDecoration = (
                  <div className="absolute w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full border border-amber-500/40 bg-amber-500/15 flex items-center justify-center pointer-events-none">
                    <span className="w-1.5 h-1.5 bg-amber-600 rounded-full"></span>
                  </div>
                );
              }

              return (
                <motion.div
                  key={t.id}
                  id={`hall-element-${t.id}`}
                  onMouseDown={(e) => {
                    if (t.type === "round" || t.type === "square") {
                      handleStartDrag(e, t.id);
                    } else {
                      handleTableClick(t);
                    }
                  }}
                  onTouchStart={(e) => {
                    if (t.type === "round" || t.type === "square") {
                      handleStartDrag(e, t.id);
                    } else {
                      handleTableClick(t);
                    }
                  }}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleTableClick(t);
                  }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 select-none ${elementStyle} ${cursorStyle}`}
                  animate={{ 
                    left: `${t.x}%`, 
                    top: `${t.y}%`,
                    scale: isSelected ? 1.08 : 1
                  }}
                  transition={isDraggingThis ? { duration: 0 } : { type: "spring", stiffness: 120, damping: 16 }}
                  style={{ 
                    zIndex: isDraggingThis ? 40 : (t.type === "kousha" ? 20 : 10)
                  }}
                >
                  {/* Custom structures inside special items */}
                  {childrenDecoration}

                  {/* Napoleon Chairs (Golden Chairs) clearly rendered around tables */}
                  {(t.type === "round" || t.type === "square") && (
                    <div className="absolute inset-0 pointer-events-none">
                      {Array.from({ length: t.seats || 0 }).map((_, idx) => {
                        const angle = (idx * 360) / (t.seats || 1);
                        const radius = 23; // Ring radius
                        const dotX = Math.cos((angle * Math.PI) / 180) * radius + 22;
                        const dotY = Math.sin((angle * Math.PI) / 180) * radius + 22;
                        return (
                          <span
                            key={idx}
                            className={`absolute w-2 h-2 rounded-full border transition-all duration-200 ${
                              isSelected 
                                ? "bg-amber-400 border-white shadow-[0_0_8px_rgba(245,158,11,1)] scale-110 z-10" 
                                : "bg-amber-500 border-amber-800 shadow-xs"
                            }`}
                            style={{ 
                              left: `${dotX}px`, 
                              top: `${dotY}px`,
                              transform: `translate(-50%, -50%) rotate(${angle + 90}deg)`,
                              transformOrigin: "center"
                            }}
                          ></span>
                        );
                      })}
                    </div>
                  )}

                  {/* Text inside the element */}
                  {iconElement}
                  <span className={`font-black tracking-tight leading-tight text-center ${
                    t.type === "kousha" 
                      ? "text-[12px] sm:text-xs text-slate-950" 
                      : (t.type === "round" || t.type === "square")
                      ? "text-[9px] sm:text-[10px] text-slate-950 font-black drop-shadow-xs"
                      : "text-[9px] sm:text-[10px]"
                  } ${t.type === "buffet" ? "transform -rotate-90 whitespace-nowrap text-amber-200" : ""}`}>
                    {getTableDisplayLabel(t.label, isArabic)}
                  </span>
                  {(t.type === "round" || t.type === "square") && (
                    <span className="text-[8px] sm:text-[9px] font-mono font-black text-amber-900 leading-none mt-0.5">
                      {t.seats} {isArabic ? "مقاعد" : "seats"}
                    </span>
                  )}
                </motion.div>
              );
            })}
          </div>

          {/* Bottom indicators Bar & Visual Key */}
          <div className="bg-slate-950 p-3 sm:p-4 border-t border-slate-800 flex flex-wrap justify-between items-center text-[10px] sm:text-xs text-slate-300 font-sans gap-2 z-20">
            <span className="flex items-center gap-1.5 text-amber-300 font-bold">
              <span className="animate-pulse">✨</span>
              <span>{isArabic ? "انقر على أي طاولة لمعاينة الرؤية الحية وإسناد أسماء الضيوف" : "Click table for live seat preview & guest list"}</span>
            </span>
            <div className="flex flex-wrap items-center gap-2 sm:gap-3 font-bold text-[10px]">
              <span className="flex items-center gap-1 text-slate-200 bg-slate-900 border border-amber-500/30 px-2 py-0.5 rounded-full">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-100 border border-amber-500 inline-block"></span>
                {isArabic ? "طاولة الضيوف" : "Guest Table"}
              </span>
              <span className="flex items-center gap-1 text-slate-200 bg-slate-900 border border-amber-500/30 px-2 py-0.5 rounded-full">
                <span className="w-2.5 h-2.5 rounded-sm bg-amber-400 border border-amber-200 inline-block"></span>
                {isArabic ? "الكوشة" : "Kousha Stage"}
              </span>
              <span className="flex items-center gap-1 text-slate-200 bg-slate-900 border border-amber-500/30 px-2 py-0.5 rounded-full">
                <span className="w-2.5 h-2.5 rounded-sm bg-indigo-500/50 border border-indigo-300 inline-block"></span>
                {isArabic ? "الممر المضيء" : "Catwalk"}
              </span>
            </div>
          </div>
        </div>

        {/* Configuration Panel - 4 Cols */}
        <div className="lg:col-span-4 bg-slate-900 border border-slate-800 rounded-3xl p-5 sm:p-6 shadow-xl flex flex-col justify-between min-h-[480px]">
          <div className="space-y-5">
            <div className="border-b border-slate-800 pb-3.5 flex justify-between items-start">
              <div>
                <h4 className="font-bold text-base text-white font-serif flex items-center gap-2">
                  <TableProperties className="w-4.5 h-4.5 text-amber-400" />
                  <span>{isArabic ? "تحليل ومؤشر السعة (100 فرد)" : "100-Guest Capacity Gauge"}</span>
                </h4>
                <p className="text-xs text-slate-400 mt-0.5">
                  {isArabic ? "بيانات وقدرة استيعاب القاعة الفعليه" : "Real-time layout metrics for Al-Yaqout Hall"}
                </p>
              </div>
            </div>

            {/* General Stats Badges */}
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-slate-950 p-3.5 rounded-2xl border border-slate-800 text-center shadow-inner">
                <span className="text-slate-400 text-[10px] block uppercase tracking-wider font-mono font-bold">
                  {isArabic ? "عدد الطاولات" : "Total Tables"}
                </span>
                <span className="text-2xl font-black font-mono text-white mt-1 block">
                  {totalTablesCount}
                </span>
              </div>
              <div className="bg-slate-950 p-3.5 rounded-2xl border border-slate-800 text-center shadow-inner">
                <span className="text-slate-400 text-[10px] block uppercase tracking-wider font-mono font-bold">
                  {isArabic ? "السعة الحالية" : "Current Capacity"}
                </span>
                <span className="text-2xl font-black font-mono text-amber-400 mt-1 block">
                  {totalSeats} / 100
                </span>
              </div>
            </div>

            {/* Live 100 Capacity Gauge Card */}
            <div className="bg-slate-950/90 border border-amber-500/30 p-4 rounded-2xl space-y-3 shadow-inner">
              <div className="flex justify-between items-center text-xs">
                <span className="font-bold text-slate-200 flex items-center gap-1.5">
                  <Crown className="w-4 h-4 text-amber-400" />
                  <span>{isArabic ? "نسبة استيعاب الـ 100 ضيف:" : "100 Guests Goal:"}</span>
                </span>
                {totalSeats >= 100 ? (
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black bg-emerald-500/20 border border-emerald-400 text-emerald-300 flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" />
                    {isArabic ? "مكتملة 100% لـ 100 ضيف" : "100% Full Target"}
                  </span>
                ) : (
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/20 border border-amber-400 text-amber-300">
                    {isArabic ? `متبقي ${100 - totalSeats} مقاعد` : `${100 - totalSeats} seats left`}
                  </span>
                )}
              </div>

              {/* Progress bar */}
              <div className="relative w-full h-3 bg-slate-900 rounded-full overflow-hidden border border-slate-800 shadow-inner">
                <div 
                  className={`absolute inset-y-0 left-0 rounded-full transition-all duration-500 ${
                    totalSeats >= 100 
                      ? "bg-gradient-to-r from-amber-400 via-emerald-400 to-emerald-500" 
                      : "bg-gradient-to-r from-amber-500 to-amber-400"
                  }`}
                  style={{ width: `${Math.min(100, (totalSeats / 100) * 100)}%` }}
                />
              </div>

              {totalSeats < 100 && (
                <button
                  onClick={() => applyPreset("hundred")}
                  className="w-full py-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-black text-xs rounded-xl transition shadow-md flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Crown className="w-3.5 h-3.5 fill-current" />
                  <span>{isArabic ? "ضبط القاعة لـ 100 ضيف بنقرة واحدة" : "Auto-Set 100 Seats in 1 Click"}</span>
                </button>
              )}
            </div>

            {/* Table Editing Area */}
            {activeTable ? (
              activeTable.type === "round" || activeTable.type === "square" ? (
                <div className="bg-slate-950 border border-amber-500/40 rounded-2xl p-4 space-y-3.5 shadow-inner">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-amber-300 flex items-center gap-1">
                      <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                      <span>{isArabic ? `إعدادات ${getTableDisplayLabel(activeTable.label, isArabic)}` : "Edit Selected Table"}</span>
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleDuplicateTable(activeTable.id)}
                        className="text-[10px] text-amber-400 hover:text-amber-300 transition flex items-center gap-1 cursor-pointer"
                        title={isArabic ? "تكرار الطاولة" : "Duplicate Table"}
                      >
                        <Copy className="w-3 h-3" />
                        <span>{isArabic ? "تكرار" : "Copy"}</span>
                      </button>
                      <button
                        id="planner-delete-table-btn"
                        onClick={() => removeTable(activeTable.id)}
                        className="text-[10px] text-rose-400 hover:text-rose-300 transition flex items-center gap-1 cursor-pointer"
                        title={isArabic ? "حذف الطاولة" : "Delete Table"}
                      >
                        <Trash2 className="w-3 h-3" />
                        <span>{isArabic ? "حذف" : "Delete"}</span>
                      </button>
                    </div>
                  </div>

                  {/* Input label */}
                  <div className="space-y-1">
                    <label className="text-[10px] text-slate-400 block">{isArabic ? "مسمى الطاولة:" : "Table Label:"}</label>
                    <div className="flex gap-2">
                      <input
                        id="planner-edit-label-input"
                        type="text"
                        value={editingLabel}
                        onChange={(e) => setEditingLabel(e.target.value)}
                        className="flex-1 bg-slate-900 border border-slate-700 focus:border-amber-400 text-xs text-white rounded-xl px-3 py-1.5 outline-none font-medium"
                      />
                      <button
                        id="planner-save-label-btn"
                        onClick={saveLabel}
                        className="px-3 bg-amber-500 text-slate-950 text-xs font-extrabold rounded-xl hover:bg-amber-400 transition cursor-pointer"
                      >
                        {isArabic ? "حفظ" : "Save"}
                      </button>
                    </div>
                  </div>

                  {/* Seats modifier */}
                  <div className="flex items-center justify-between">
                    <label className="text-[10px] text-slate-400 block">{isArabic ? "عدد المقاعد:" : "Seats Count:"}</label>
                    <div className="flex items-center gap-3 bg-slate-900 border border-slate-800 p-1 rounded-xl w-fit shadow-sm">
                      <button
                        id="planner-decrement-seats-btn"
                        onClick={() => updateSeats(activeTable.id, -1)}
                        className="p-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition cursor-pointer border border-slate-700"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="text-xs font-bold font-mono text-amber-300 min-w-[20px] text-center">
                        {activeTable.seats}
                      </span>
                      <button
                        id="planner-increment-seats-btn"
                        onClick={() => updateSeats(activeTable.id, 1)}
                        className="p-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition cursor-pointer border border-slate-700"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Live Perspective Preview Button */}
                  <button
                    onClick={() => setSeatViewModalTable(activeTable)}
                    className="w-full py-2 bg-slate-900 hover:bg-amber-500/20 text-amber-300 hover:text-amber-200 border border-amber-500/40 rounded-xl transition text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer shadow-sm"
                  >
                    <Eye className="w-3.5 h-3.5 text-amber-400" />
                    <span>{isArabic ? "معاينة زاوية الرؤية من هذه الطاولة" : "Preview Seat View Perspective"}</span>
                  </button>
                </div>
              ) : (
                <div className="bg-slate-950 border border-amber-500/30 rounded-2xl p-4 space-y-2 text-slate-300 shadow-inner">
                  <div className="flex items-center gap-1.5 text-amber-300 font-bold text-xs">
                    <Sparkles className="w-4 h-4 text-amber-400 animate-pulse" />
                    <span>{getLocalizedLabel(activeTable.label, isArabic)}</span>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed font-sans">
                    {activeTable.type === "kousha" && (
                      isArabic 
                        ? "منصة الكوشة الملكية مجهزة بديكور ذهبي فاخر وإضاءات مسرحية خافتة ومزدانة بالورود الطبيعية لتكون محط الأنظار." 
                        : "The Royal Kousha Stage is fully equipped with grand gold ornaments, theater spotlights, and premium flower arches."
                    )}
                    {activeTable.type === "aisle" && (
                      isArabic 
                        ? "الممر المضيء (ممر زفة العروسة) مرصع بالمرايا والإضاءة السفلية ليعطي زفة ساحرة ومثالية للتصوير." 
                        : "The illuminated mirrored aisle provides a magical bridal catwalk with floor up-lighting perfect for photography."
                    )}
                    {activeTable.type === "entrance" && (
                      isArabic 
                        ? "بوابة الدخول الرئيسية للقاعة ترحب بضيوفكم الكرام بمدخل فاخر وممر استقبال مجهز للضيافة." 
                        : "The grand main entrance welcomes your honorable guests with a wide decorative lobby and welcome refreshments."
                    )}
                    {activeTable.type === "buffet" && (
                      isArabic 
                        ? "طاولة البوفيه الماسي المفتوح تمتد لتقديم أرقى المأكولات الساخنة والباردة والمقبلات المتنوعة للضيوف." 
                        : "The Diamond Open Buffet Table is dedicated to presenting our elite selection of hot mains, grills, and salads."
                    )}
                    {activeTable.type === "couch" && (
                      isArabic 
                        ? "جناح مجهز ومكيف بخصوصية تامة لراحة الخريجين أو العروسة، يحتوي على مرايا كاملة وكنب مريح للاستراحة." 
                        : "A fully air-conditioned private suite with premium couches, mirrors, and privacy for graduates or brides."
                    )}
                  </p>
                </div>
              )
            ) : (
              <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 border-dashed text-center">
                <p className="text-xs text-slate-400 italic">
                  {isArabic
                    ? "انقر على أي طاولة لمعاينة زاوية رؤيتها، وسحب الطاولات لتوزيع القاعة بسهولة."
                    : "Click any table to preview sightlines and configure guest seating assignments."}
                </p>
              </div>
            )}
          </div>

          {/* Quick WhatsApp Export Chart Button */}
          <div className="mt-4 pt-3 border-t border-slate-800">
            <button
              onClick={handleExportSeatingChartWhatsApp}
              className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs rounded-xl transition flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-emerald-600/20"
            >
              <Share2 className="w-4 h-4" />
              <span>{isArabic ? "مشاركة كشف طاولات الضيوف عبر الواتساب" : "Share Seating Chart on WhatsApp"}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Interactive Guest Seating & Family Chart Manager (100 Guests) */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-5 md:p-6 space-y-4 shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
          <div>
            <span className="text-[10px] font-mono text-amber-400 font-bold uppercase tracking-widest flex items-center gap-1.5">
              <UserCheck className="w-4 h-4 text-amber-400" />
              {isArabic ? "إدارة وتوزيع الضيوف والعوائل (100 ضيف)" : "100-GUEST SEATING & FAMILY ASSIGNMENT"}
            </span>
            <h4 className="text-base font-bold text-white font-serif mt-0.5">
              {isArabic ? "جدول أسماء وتصنيف طاولات الضيوف:" : "Interactive Guest Assignment Chart:"}
            </h4>
          </div>
          <button
            onClick={handleExportSeatingChartWhatsApp}
            className="px-3.5 py-1.5 bg-slate-800 hover:bg-amber-500 hover:text-slate-950 text-amber-300 font-bold text-xs rounded-xl transition border border-amber-500/30 flex items-center gap-1.5 cursor-pointer shadow-sm"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>{isArabic ? "نسخ كشف الأسماء" : "Copy Guest Chart"}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {tables
            .filter(t => t.type === "round" || t.type === "square")
            .map(t => {
              const assignment = tableAssignments[t.id] || { guestNames: "", familyTag: "ضيوف", isVIP: false };
              return (
                <div 
                  key={t.id} 
                  className={`p-3 rounded-2xl border transition-all space-y-2 ${
                    assignment.isVIP 
                      ? "bg-slate-950 border-amber-500/60 shadow-md shadow-amber-500/5" 
                      : "bg-slate-950/70 border-slate-800"
                  }`}
                >
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-white flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-amber-400"></span>
                      <span>{getTableDisplayLabel(t.label, isArabic)}</span>
                    </span>
                    <span className="text-[10px] font-mono font-bold text-amber-400 bg-slate-900 px-2 py-0.5 rounded-md border border-slate-800">
                      {t.seats} {isArabic ? "مقاعد" : "seats"}
                    </span>
                  </div>

                  <input
                    type="text"
                    placeholder={isArabic ? "اسم العائلة / قائمة الضيوف..." : "Guest names / family..."}
                    value={assignment.guestNames}
                    onChange={(e) => handleUpdateAssignment(t.id, e.target.value, assignment.familyTag, assignment.isVIP)}
                    className="w-full bg-slate-900 border border-slate-800 focus:border-amber-400 text-xs text-slate-200 rounded-xl px-2.5 py-1.5 outline-none font-medium"
                  />

                  <div className="flex items-center justify-between gap-2 pt-1">
                    <select
                      value={assignment.familyTag}
                      onChange={(e) => handleUpdateAssignment(t.id, assignment.guestNames, e.target.value, assignment.isVIP)}
                      className="bg-slate-900 border border-slate-800 text-[10px] text-slate-300 rounded-lg px-2 py-1 outline-none"
                    >
                      <option value="كبار الشخصيات VIP">VIP / شرف</option>
                      <option value="عائلة العروسة">عائلة العروسة</option>
                      <option value="عائلة العريس">عائلة العريس</option>
                      <option value="أقارب">أقارب</option>
                      <option value="صديقات">صديقات / خريجات</option>
                      <option value="ضيوف">ضيوف عامين</option>
                    </select>

                    <button
                      onClick={() => handleUpdateAssignment(t.id, assignment.guestNames, assignment.familyTag, !assignment.isVIP)}
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-lg border transition cursor-pointer ${
                        assignment.isVIP
                          ? "bg-amber-500 text-slate-950 border-amber-400 font-black"
                          : "bg-slate-900 text-slate-400 border-slate-800 hover:text-white"
                      }`}
                    >
                      {assignment.isVIP ? "VIP ★" : "+ VIP"}
                    </button>
                  </div>
                </div>
              );
            })}
        </div>
      </div>

      {/* Table Seat View Angle Modal */}
      <AnimatePresence>
        {seatViewModalTable && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-950/95 z-50 flex items-center justify-center p-4"
            onClick={() => setSeatViewModalTable(null)}
          >
            <div 
              className="bg-slate-900 border border-amber-500/40 rounded-3xl p-5 md:p-6 max-w-2xl w-full space-y-4 shadow-2xl relative"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-center border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2">
                  <Eye className="w-5 h-5 text-amber-400" />
                  <div>
                    <h4 className="font-bold text-base text-white">
                      {isArabic 
                        ? `معاينة الرؤية الحية من ${getTableDisplayLabel(seatViewModalTable.label, isArabic)}`
                        : `Live View Sightline from ${seatViewModalTable.label}`}
                    </h4>
                    <p className="text-[10px] text-amber-400 font-mono">
                      {isArabic ? "زاوية الرؤية المباشرة نحو الكوشة والممر المضيء" : "Direct sightline towards Kousha stage & Runway"}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setSeatViewModalTable(null)}
                  className="p-1.5 rounded-xl bg-slate-800 text-slate-400 hover:text-white transition cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Realistic Photo View */}
              <div className="relative rounded-2xl overflow-hidden h-64 border border-slate-800 bg-slate-950 shadow-inner">
                <img
                  src={GALLERY_ITEMS[0]?.image || "https://lh3.googleusercontent.com/d/1SED2cQu6gvqI-SWjEsTotPeLbNU1DcVj"}
                  alt="View from Seat"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80" />
                
                {/* HUD Overlay Stats */}
                <div className="absolute bottom-3 left-3 right-3 flex justify-between items-center text-[10px] text-white font-mono bg-slate-950/80 backdrop-blur-md p-2.5 rounded-xl border border-slate-800">
                  <span className="flex items-center gap-1 text-amber-300">
                    <Crown className="w-3.5 h-3.5" />
                    <span>{isArabic ? "المسافة للعروسة/الكوشة: ٦٫٥ متر" : "Distance to Stage: 6.5m"}</span>
                  </span>
                  <span className="text-emerald-400 font-bold">
                    {isArabic ? "رؤية مباشرة ١٨٠°" : "180° Clear Sightline"}
                  </span>
                </div>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed bg-slate-950 p-3 rounded-xl border border-slate-800">
                {isArabic
                  ? "تتميز هذه الطاولة برؤية كاشفة ومباشرة لممر زفة العروسة والكوشة مع مسافة خدمة مريحة جداً للبوفيه المفتوح، ومحيطة بتغطية صوتية متوازنة من سماعات الدي جي."
                  : "This seat provides a direct panoramic view of the illuminated runway and Kousha stage with comfortable service access."}
              </p>

              <div className="flex justify-end">
                <button
                  onClick={() => setSeatViewModalTable(null)}
                  className="px-4 py-2 bg-amber-500 text-slate-950 font-bold text-xs rounded-xl hover:bg-amber-400 transition cursor-pointer"
                >
                  {isArabic ? "إغلاق المعاينة" : "Close Preview"}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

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
              className="bg-slate-900/90 backdrop-blur-md border-b border-slate-800 py-3.5 px-6 flex items-center justify-between relative z-50"
              onClick={(e) => e.stopPropagation()}
            >
              <div>
                <h4 className="text-sm md:text-base font-bold text-white">
                  {isArabic ? lightboxItem.title : lightboxItem.titleEn}
                </h4>
                <p className="text-[10px] text-amber-400 font-mono uppercase mt-0.5">
                  {isArabic ? "معاينة حية من تجهيزات قاعة الياقوت" : "Al-Yaqout Live Equipment Preview"}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setUseIframe(!useIframe)}
                  className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-amber-500 text-slate-950 transition hover:bg-amber-400 cursor-pointer"
                >
                  {useIframe ? <Play className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  <span>{useIframe ? (isArabic ? "مشغل تفاعلي" : "Interactive Player") : (isArabic ? "عرض سريع" : "Static View")}</span>
                </button>

                <a
                  href={lightboxItem.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-slate-800 text-slate-200 hover:bg-slate-700 p-2 rounded-xl transition border border-slate-700"
                  onClick={(e) => e.stopPropagation()}
                >
                  <ExternalLink className="w-4 h-4" />
                </a>

                <button
                  onClick={() => setLightboxItem(null)}
                  className="bg-slate-800 text-slate-300 hover:bg-rose-600 hover:text-white p-2 rounded-xl transition cursor-pointer border border-slate-700"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Main Stage */}
            <div className="flex-1 relative flex items-center justify-center p-4">
              <div 
                className="w-full max-w-4xl h-[65vh] rounded-3xl overflow-hidden bg-slate-900 border border-slate-800 flex items-center justify-center relative shadow-2xl"
                onClick={(e) => e.stopPropagation()}
              >
                {useIframe ? (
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
            <div className="bg-slate-900/90 py-3 px-6 text-center text-xs text-slate-400 font-mono border-t border-slate-800">
              {isArabic 
                ? "يمكنك تحريك الطاولات وتعديل الكراسي من لوحة المخطط لرسم السعة المرغوبة."
                : "You can drag tables and add chairs from the blueprint canvas above."}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
