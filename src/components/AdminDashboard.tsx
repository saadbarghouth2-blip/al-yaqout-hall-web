import React, { useState, useEffect } from "react";
import { getImageSrcSet } from "../utils/imageUtils";
import { 
 Database, TrendingUp, ShieldCheck, CheckCircle2, Trash2, 
 PlusCircle, Edit3, Save, XCircle, HelpCircle, RefreshCw, Sparkles, Check, Download, Eye,
 Image as ImageIcon, Utensils, MessageSquare, Plus, Layers, Flame, FileText, Phone, MapPin, Tag, Globe, Sliders,
 Search, Calendar, Users, DollarSign, Filter, PhoneCall, ExternalLink, Clock, AlertCircle, X
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { OFFERS, CONTACT_INFO, GALLERY_ITEMS, BUFFET_ITEMS } from "../data";
import { useToast } from "../context/ToastContext";
import { ServiceOffer, GalleryItem, BuffetItem } from "../types";

interface AdminDashboardProps {
 isArabic: boolean;
 onNavigate: (page: string) => void;
 onRefreshGlobalData?: () => void;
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
 status?: "confirmed" | "pending" | "cancelled";
 notes?: string;
 depositAmount?: number;
 totalPrice?: number;
}

interface ContactData {
 phone: string;
 phoneFormatted: string;
 whatsapp: string;
 coordinateLink: string;
 locationAr?: string;
 locationEn?: string;
 capacityTextAr?: string;
 capacityTextEn?: string;
}

interface FAQData {
 id: string;
 category: "parking" | "policies" | "amenities";
 qAr: string;
 qEn: string;
 aAr: string;
 aEn: string;
}

export default function AdminDashboard({ isArabic, onNavigate, onRefreshGlobalData }: AdminDashboardProps) {
 const toast = useToast();

 // Active Tab: bookings | packages | gallery | buffet | contact | faqs
 const [activeTab, setActiveTab] = useState<"bookings" | "packages" | "gallery" | "buffet" | "contact" | "faqs">("bookings");

 // 1. Bookings State
 const [bookings, setBookings] = useState<BookingData[]>([]);
 const [editingBooking, setEditingBooking] = useState<BookingData | null>(null);
 const [showAddBooking, setShowAddBooking] = useState(false);
 const [bookingSearch, setBookingSearch] = useState("");
 const [bookingStatusFilter, setBookingStatusFilter] = useState<"all" | "confirmed" | "pending" | "cancelled">("all");
 const [newBooking, setNewBooking] = useState<Omit<BookingData, "ref" | "timestamp">>({
 name: "",
 phone: "",
 date: "",
 offerId: 3,
 guestsCount: 100,
 isConfirmed: false,
 status: "pending",
 notes: "",
 depositAmount: 0,
 totalPrice: 0
 });

 // 2. Packages State
 const [offers, setOffers] = useState<ServiceOffer[]>([]);
 const [editingOffer, setEditingOffer] = useState<ServiceOffer | null>(null);
 const [newFeatureAr, setNewFeatureAr] = useState("");
 const [showAddOffer, setShowAddOffer] = useState(false);
 const [newOffer, setNewOffer] = useState<Partial<ServiceOffer>>({
 nameAr: "",
 name: "",
 tagline: "",
 priceMidWeek: 3000,
 priceWeekend: 3800,
 featuresAr: ["كوشة فخمة", "مشرفة قاعة", "مباشرات ضيافة"],
 features: ["Kousha decor", "Hall supervisor", "Female servers"],
 buffetLength: 5,
 cakeTiers: 2,
 hasSweetsAndSavory: true,
 hasJuices: true
 });

 // 3. Gallery State
 const [galleryItems, setGalleryItems] = useState<GalleryItem[]>([]);
 const [showAddGallery, setShowAddGallery] = useState(false);
 const [editingGalleryItem, setEditingGalleryItem] = useState<GalleryItem | null>(null);
 const [newGallery, setNewGallery] = useState<Partial<GalleryItem>>({
 title: "",
 titleEn: "",
 image: "",
 category: "interior"
 });

 // 4. Buffet Items State
 const [buffetItems, setBuffetItems] = useState<BuffetItem[]>([]);
 const [showAddBuffet, setShowAddBuffet] = useState(false);
 const [editingBuffetItem, setEditingBuffetItem] = useState<BuffetItem | null>(null);
 const [newBuffet, setNewBuffet] = useState<Partial<BuffetItem>>({
 nameAr: "",
 name: "",
 category: "grills",
 descriptionAr: ""
 });

 // 5. Contact Info State
 const [contact, setContact] = useState<ContactData>({
 phone: "",
 phoneFormatted: "",
 whatsapp: "",
 coordinateLink: "",
 locationAr: "",
 locationEn: "",
 capacityTextAr: "",
 capacityTextEn: ""
 });

 // 6. FAQs State
 const [faqs, setFaqs] = useState<FAQData[]>([]);
 const [showAddFaq, setShowAddFaq] = useState(false);
 const [editingFaq, setEditingFaq] = useState<FAQData | null>(null);
 const [newFaq, setNewFaq] = useState<Partial<FAQData>>({
 qAr: "",
 qEn: "",
 aAr: "",
 aEn: "",
 category: "amenities"
 });

 // Default initial FAQs
 const defaultFaqsList: FAQData[] = [
 {
 id: "capacity",
 category: "amenities",
 qAr: "كم تبلغ الطاقة الاستيعابية القصوى لقاعة الياقوت؟",
 qEn: "What is the maximum guest capacity of Al-Yaqout Hall?",
 aAr: "تتسع القاعة بشكل مالي ومريح جداً من 50 إلى 80 شخصاً كحد أقصى.",
 aEn: "The hall accommodates between 50 to 80 guests comfortably."
 },
 {
 id: "parking-spaces",
 category: "parking",
 qAr: "هل تتوفر مواقف سيارات خاصة ومحمية لضيوف القاعة؟",
 qEn: "Are there private and secure parking spaces for guests?",
 aAr: "نعم توفر القاعة مواقف سيارات خاصة تتسع لأكثر من 40 سيارة أمام الفيلا والقاعة.",
 aEn: "Yes, the venue features a spacious parking zone for over 40 vehicles."
 }
 ];

 // Load all configurations on mount
 useEffect(() => {
 // 1. Bookings
 const savedBookings = localStorage.getItem("alyoqut_bookings");
 let bookingsList: BookingData[] = savedBookings ? JSON.parse(savedBookings) : [];
 if (bookingsList.length === 0) {
 bookingsList = [
 {
 ref: "YAQ-100223",
 name: isArabic ? "صالح المطيري" : "Saleh Al-Mutairi",
 phone: "0554433221",
 date: new Date(Date.now() + 86400000 * 3).toISOString().split("T")[0],
 offerId: 3,
 guestsCount: 120,
 timestamp: new Date().toISOString(),
 isConfirmed: true
 },
 {
 ref: "YAQ-994412",
 name: isArabic ? "نورة عبد العزيز" : "Noura Abdulaziz",
 phone: "0566778899",
 date: new Date(Date.now() + 86400000 * 7).toISOString().split("T")[0],
 offerId: 4,
 guestsCount: 150,
 timestamp: new Date().toISOString(),
 isConfirmed: false
 }
 ];
 localStorage.setItem("alyoqut_bookings", JSON.stringify(bookingsList));
 }
 setBookings(bookingsList);

 // 2. Offers
 const savedOffers = localStorage.getItem("alyoqut_offers");
 setOffers(savedOffers ? JSON.parse(savedOffers) : OFFERS);

 // 3. Gallery
 const savedGallery = localStorage.getItem("alyoqut_gallery");
 setGalleryItems(savedGallery ? JSON.parse(savedGallery) : GALLERY_ITEMS);

 // 4. Buffet
 const savedBuffet = localStorage.getItem("alyoqut_buffet");
 setBuffetItems(savedBuffet ? JSON.parse(savedBuffet) : BUFFET_ITEMS);

 // 5. Contact
 const savedContact = localStorage.getItem("alyoqut_contact");
 setContact(savedContact ? JSON.parse(savedContact) : CONTACT_INFO);

 // 6. FAQs
 const savedFaqs = localStorage.getItem("alyoqut_faqs");
 setFaqs(savedFaqs ? JSON.parse(savedFaqs) : defaultFaqsList);
 }, [isArabic]);

 // Helper Persistence Methods
 const notifyChanges = () => {
 if (onRefreshGlobalData) onRefreshGlobalData();
 window.dispatchEvent(new Event("storage"));
 };

 const saveBookingsList = (data: BookingData[]) => {
 setBookings(data);
 localStorage.setItem("alyoqut_bookings", JSON.stringify(data));
 notifyChanges();
 };

 const saveOffersList = (data: ServiceOffer[]) => {
 setOffers(data);
 localStorage.setItem("alyoqut_offers", JSON.stringify(data));
 notifyChanges();
 };

 const saveGalleryList = (data: GalleryItem[]) => {
 setGalleryItems(data);
 localStorage.setItem("alyoqut_gallery", JSON.stringify(data));
 notifyChanges();
 };

 const saveBuffetList = (data: BuffetItem[]) => {
 setBuffetItems(data);
 localStorage.setItem("alyoqut_buffet", JSON.stringify(data));
 notifyChanges();
 };

 const saveContactData = (data: ContactData) => {
 setContact(data);
 localStorage.setItem("alyoqut_contact", JSON.stringify(data));
 notifyChanges();
 };

 const saveFaqsList = (data: FAQData[]) => {
 setFaqs(data);
 localStorage.setItem("alyoqut_faqs", JSON.stringify(data));
 notifyChanges();
 };

 // Restores all app options to factory defaults
 const handleRestoreAllDefaults = () => {
 if (window.confirm(isArabic ? "هل تريد حقاً استعادة الإعدادات الأولية لجميع الأقسام والصور والأسعار؟" : "Reset all data to default system values?")) {
 localStorage.removeItem("alyoqut_bookings");
 localStorage.removeItem("alyoqut_offers");
 localStorage.removeItem("alyoqut_gallery");
 localStorage.removeItem("alyoqut_buffet");
 localStorage.removeItem("alyoqut_contact");
 localStorage.removeItem("alyoqut_faqs");
 
 setOffers(OFFERS);
 setGalleryItems(GALLERY_ITEMS);
 setBuffetItems(BUFFET_ITEMS);
 setContact(CONTACT_INFO);
 setFaqs(defaultFaqsList);

 notifyChanges();
 toast.success(
 "Factory default settings restored across all sections.",
 "تمت استعادة كافة البيانات الافتراضية بنجاح.",
 "Restored",
 "تمت الاستعادة"
 );
 }
 };

 // --- HANDLERS: BOOKINGS ---
 const handleToggleConfirmBooking = (ref: string, targetStatus?: "confirmed" | "pending" | "cancelled") => {
 const updated = bookings.map(b => {
 if (b.ref === ref) {
 const nextStatus = targetStatus || (b.isConfirmed ? "pending" : "confirmed");
 return {
 ...b,
 status: nextStatus,
 isConfirmed: nextStatus === "confirmed"
 };
 }
 return b;
 });
 saveBookingsList(updated);
 toast.success("Status Updated", "تم تعديل حالة الحجز بنجاح");
 };

 const handleOpenEditBookingModal = (booking: BookingData) => {
 setEditingBooking({
 ...booking,
 status: booking.status || (booking.isConfirmed ? "confirmed" : "pending"),
 notes: booking.notes || "",
 depositAmount: booking.depositAmount || 0,
 totalPrice: booking.totalPrice || 0
 });
 };

 const handleSaveEditedBooking = (e: React.FormEvent) => {
 e.preventDefault();
 if (!editingBooking) return;

 const finalStatus = editingBooking.status || "pending";
 const updatedBooking: BookingData = {
 ...editingBooking,
 status: finalStatus,
 isConfirmed: finalStatus === "confirmed"
 };

 const updatedList = bookings.map(b => b.ref === editingBooking.ref ? updatedBooking : b);
 saveBookingsList(updatedList);
 setEditingBooking(null);
 toast.success("Booking Updated", "تم تحديث كافة بيانات وتفاصيل الحجز بنجاح");
 };

 const handleDeleteBooking = (ref: string) => {
 if (window.confirm(isArabic ? "حذف هذا الحجز نهائياً؟" : "Delete booking?")) {
 const updated = bookings.filter(b => b.ref !== ref);
 saveBookingsList(updated);
 toast.success("Deleted", "تم حذف الحجز بنجاح");
 }
 };

 const handleAddBookingSubmit = (e: React.FormEvent) => {
 e.preventDefault();
 if (!newBooking.name || !newBooking.phone || !newBooking.date) {
 toast.error("Missing fields", "يرجى تعبئة الحقول المطلوبة");
 return;
 }
 const addedStatus = newBooking.status || (newBooking.isConfirmed ? "confirmed" : "pending");
 const added: BookingData = {
 ...newBooking,
 ref: "YAQ-" + Math.floor(100000 + Math.random() * 900000),
 timestamp: new Date().toISOString(),
 status: addedStatus,
 isConfirmed: addedStatus === "confirmed"
 };
 saveBookingsList([added, ...bookings]);
 setShowAddBooking(false);
 setNewBooking({
 name: "",
 phone: "",
 date: "",
 offerId: 3,
 guestsCount: 100,
 isConfirmed: false,
 status: "pending",
 notes: "",
 depositAmount: 0,
 totalPrice: 0
 });
 toast.success("Created", "تم تسجيل الحجز بنجاح");
 };

 const getWhatsAppLinkForBooking = (b: BookingData) => {
 const offerObj = offers.find(o => o.id === b.offerId);
 const offerName = offerObj ? offerObj.nameAr : "الباقة المحددة";
 const statusLabel = (b.status === "confirmed" || b.isConfirmed) ? "مؤكد " : b.status === "cancelled" ? "ملغي " : "قيد الانتظار ";
 
 const text = isArabic
 ? `مرحباً أ.${b.name} ، تحية طيبة من إدارة قاعة الياقوت بجدة.\n` +
 `نود التواصل معكم بخصوص حجزكم برقم المرجع (${b.ref}).\n` +
 `• تاريخ المناسبة: ${b.date}\n` +
 `• الباقة المختارة: ${offerName}\n` +
 `• عدد الحضور: ${b.guestsCount} شخص\n` +
 `• حالة الحجز: ${statusLabel}\n` +
 (b.depositAmount ? `• العربون المدفوع: ${b.depositAmount} ريال\n` : "") +
 `\nيسعدنا خدمتكم والإجابة على أي استفسارات.`
 : `Hello ${b.name}, greeting from Al-Yaqout Hall.\nRegarding your booking (${b.ref}) on ${b.date}.`;

 const cleanPhone = b.phone.replace(/[^0-9]/g, "").replace(/^0+/, "");
 return `https://wa.me/966${cleanPhone}?text=${encodeURIComponent(text)}`;
 };

 // --- HANDLERS: PACKAGES / OFFERS ---
 const handleAddFeatureToEditingOffer = () => {
 if (!newFeatureAr.trim() || !editingOffer) return;
 const updated = {
 ...editingOffer,
 featuresAr: [...editingOffer.featuresAr, newFeatureAr.trim()],
 features: [...editingOffer.features, newFeatureAr.trim()]
 };
 setEditingOffer(updated);
 setNewFeatureAr("");
 };

 const handleRemoveFeatureFromEditingOffer = (index: number) => {
 if (!editingOffer) return;
 const updatedAr = editingOffer.featuresAr.filter((_, i) => i !== index);
 const updatedEn = editingOffer.features.filter((_, i) => i !== index);
 setEditingOffer({ ...editingOffer, featuresAr: updatedAr, features: updatedEn });
 };

 const handleSaveOffer = (e: React.FormEvent) => {
 e.preventDefault();
 if (!editingOffer) return;
 const updatedList = offers.map(o => o.id === editingOffer.id ? editingOffer : o);
 saveOffersList(updatedList);
 setEditingOffer(null);
 toast.success("Saved", "تم حفظ وتحديث بيانات الباقة بنجاح");
 };

 const handleCreateNewOffer = (e: React.FormEvent) => {
 e.preventDefault();
 if (!newOffer.nameAr || !newOffer.priceMidWeek) {
 toast.error("Error", "يرجى إدخال اسم وسعر الباقة الجديدة");
 return;
 }
 const createdOffer: ServiceOffer = {
 id: Date.now(),
 name: newOffer.name || newOffer.nameAr!,
 nameAr: newOffer.nameAr!,
 tagline: newOffer.tagline || "",
 priceMidWeek: Number(newOffer.priceMidWeek),
 priceWeekend: Number(newOffer.priceWeekend),
 featuresAr: newOffer.featuresAr || [],
 features: newOffer.features || [],
 buffetLength: newOffer.buffetLength || 5,
 cakeTiers: newOffer.cakeTiers || 2,
 hasSweetsAndSavory: !!newOffer.hasSweetsAndSavory,
 hasJuices: !!newOffer.hasJuices
 };
 saveOffersList([...offers, createdOffer]);
 setShowAddOffer(false);
 toast.success("Package Created", "تمت إضافة الباقة الجديدة للموقع بنجاح");
 };

 const handleDeleteOffer = (id: number) => {
 if (window.confirm(isArabic ? "هل أنت متأكد من حذف هذه الباقة؟" : "Delete this package?")) {
 saveOffersList(offers.filter(o => o.id !== id));
 toast.success("Deleted", "تم حذف الباقة بنجاح");
 }
 };

 // --- HANDLERS: GALLERY ---
 const handleAddGallerySubmit = (e: React.FormEvent) => {
 e.preventDefault();
 if (!newGallery.image || !newGallery.title) {
 toast.error("Error", "يرجى أدخل رابط الصورة وعنوانها");
 return;
 }
 const newItem: GalleryItem = {
 id: Date.now(),
 title: newGallery.title!,
 titleEn: newGallery.titleEn || newGallery.title!,
 image: newGallery.image!,
 category: newGallery.category || "interior"
 };
 saveGalleryList([newItem, ...galleryItems]);
 setShowAddGallery(false);
 setNewGallery({ title: "", titleEn: "", image: "", category: "interior" });
 toast.success("Added", "تمت إضافة الصورة بنجاح إلى المعرض");
 };

 const handleDeleteGallery = (id: number) => {
 if (window.confirm(isArabic ? "حذف هذه الصورة من المعرض؟" : "Delete photo from gallery?")) {
 saveGalleryList(galleryItems.filter(g => g.id !== id));
 toast.success("Deleted", "تمت إزالة الصورة");
 }
 };

 // --- HANDLERS: BUFFET ---
 const handleAddBuffetSubmit = (e: React.FormEvent) => {
 e.preventDefault();
 if (!newBuffet.nameAr) {
 toast.error("Error", "يرجى أدخل اسم الطبق");
 return;
 }
 const newItem: BuffetItem = {
 id: "b_" + Date.now(),
 nameAr: newBuffet.nameAr!,
 name: newBuffet.name || newBuffet.nameAr!,
 category: (newBuffet.category as any) || "mains",
 descriptionAr: newBuffet.descriptionAr || ""
 };
 saveBuffetList([...buffetItems, newItem]);
 setShowAddBuffet(false);
 setNewBuffet({ nameAr: "", name: "", category: "grills", descriptionAr: "" });
 toast.success("Added", "تمت إضافة الطبق إلى المنيو بنجاح");
 };

 const handleDeleteBuffet = (id: string) => {
 if (window.confirm(isArabic ? "حذف هذا الطبق من البوفيه؟" : "Delete this dish?")) {
 saveBuffetList(buffetItems.filter(b => b.id !== id));
 toast.success("Deleted", "تم مسح الطبق");
 }
 };

 // --- HANDLERS: CONTACT ---
 const handleSaveContact = (e: React.FormEvent) => {
 e.preventDefault();
 saveContactData(contact);
 toast.success("Saved", "تم تحديث بيانات التواصل والموقع بنجاح");
 };

 // --- HANDLERS: FAQS ---
 const handleAddFaqSubmit = (e: React.FormEvent) => {
 e.preventDefault();
 if (!newFaq.qAr || !newFaq.aAr) {
 toast.error("Error", "يرجى أدخل السؤال والجواب");
 return;
 }
 const created: FAQData = {
 id: "faq_" + Date.now(),
 category: newFaq.category as any || "amenities",
 qAr: newFaq.qAr!,
 qEn: newFaq.qEn || newFaq.qAr!,
 aAr: newFaq.aAr!,
 aEn: newFaq.aEn || newFaq.aAr!
 };
 saveFaqsList([...faqs, created]);
 setShowAddFaq(false);
 setNewFaq({ qAr: "", qEn: "", aAr: "", aEn: "", category: "amenities" });
 toast.success("Added", "تمت إضافة السؤال والجواب بنجاح");
 };

 const handleDeleteFaq = (id: string) => {
 if (window.confirm(isArabic ? "حذف هذا السؤال؟" : "Delete FAQ?")) {
 saveFaqsList(faqs.filter(f => f.id !== id));
 toast.success("Deleted", "تم حذف السؤال");
 }
 };

 // Stats KPI
 const confirmedBookings = bookings.filter(b => b.isConfirmed);
 const pendingBookings = bookings.filter(b => !b.isConfirmed);

 return (
 <div id="admin-hub-container" className="space-y-8" style={{ direction: isArabic ? "rtl" : "ltr" }}>
 
 {/* Top Banner */}
 <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-slate-900 via-slate-950 to-blue-950 text-white p-6 md:p-8 border border-slate-800 shadow-xl">
 <div className="relative flex flex-col md:flex-row justify-between items-start md:items-center gap-6 z-10">
 <div className="space-y-2">
 <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-full text-[10px] font-mono font-bold tracking-wider uppercase">
 <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
 {isArabic ? "لوحة التحكم الشاملة بدون كود" : "No-Code Master Console"}
 </span>
 <h2 className="text-2xl md:text-3xl font-bold font-serif leading-tight">
 {isArabic ? "مركز التعديل والإدارة لقاعة الياقوت" : "Al-Yaqout Admin Control Center"}
 </h2>
 <p className="text-slate-400 text-xs max-w-xl leading-relaxed">
 {isArabic 
 ? "عدّل الباقات والمنتجات، أسعار المناسبات، ألبوم الصور، أطباق البوفيه، الأسئلة الشائعة وبيانات التواصل مباشرة وبدون أي أكواد!" 
 : "Edit products, packages, pricing, gallery photos, buffet dishes, FAQs and contact info visually with zero coding!"}
 </p>
 </div>

 <div className="flex flex-wrap gap-3">
 <button
 onClick={handleRestoreAllDefaults}
 className="py-2 px-4 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-bold rounded-xl transition flex items-center gap-1.5 cursor-pointer text-slate-300"
 >
 <RefreshCw className="w-3.5 h-3.5" />
 <span>{isArabic ? "إعادة ضبط المصنع" : "Reset All Data"}</span>
 </button>

 <button
 onClick={() => onNavigate("home")}
 className="py-2 px-4 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold rounded-xl transition flex items-center gap-1.5 cursor-pointer shadow-md"
 >
 <Eye className="w-3.5 h-3.5" />
 <span>{isArabic ? "معاينة الموقع" : "Preview Live App"}</span>
 </button>
 </div>
 </div>
 </div>

 {/* KPI Stats Panel */}
 <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
 <div className="bg-white border border-slate-200/80 rounded-2xl p-4 shadow-sm">
 <span className="text-[10px] text-slate-400 font-bold uppercase block">{isArabic ? "الحجوزات" : "Bookings"}</span>
 <span className="text-xl font-mono font-black text-slate-900">{bookings.length}</span>
 </div>
 <div className="bg-white border border-slate-200/80 rounded-2xl p-4 shadow-sm">
 <span className="text-[10px] text-slate-400 font-bold uppercase block">{isArabic ? "الباقات" : "Packages"}</span>
 <span className="text-xl font-mono font-black text-blue-600">{offers.length}</span>
 </div>
 <div className="bg-white border border-slate-200/80 rounded-2xl p-4 shadow-sm">
 <span className="text-[10px] text-slate-400 font-bold uppercase block">{isArabic ? "الصور بالمعرض" : "Gallery Items"}</span>
 <span className="text-xl font-mono font-black text-emerald-600">{galleryItems.length}</span>
 </div>
 <div className="bg-white border border-slate-200/80 rounded-2xl p-4 shadow-sm">
 <span className="text-[10px] text-slate-400 font-bold uppercase block">{isArabic ? "أطباق البوفيه" : "Buffet Items"}</span>
 <span className="text-xl font-mono font-black text-amber-600">{buffetItems.length}</span>
 </div>
 <div className="bg-white border border-slate-200/80 rounded-2xl p-4 shadow-sm">
 <span className="text-[10px] text-slate-400 font-bold uppercase block">{isArabic ? "الأسئلة الشائعة" : "FAQs"}</span>
 <span className="text-xl font-mono font-black text-indigo-600">{faqs.length}</span>
 </div>
 <div className="bg-white border border-slate-200/80 rounded-2xl p-4 shadow-sm">
 <span className="text-[10px] text-slate-400 font-bold uppercase block">{isArabic ? "المؤكدة" : "Confirmed"}</span>
 <span className="text-xl font-mono font-black text-emerald-600">{confirmedBookings.length}</span>
 </div>
 </div>

 {/* Main Navigation Tabs */}
 <div className="border-b border-slate-200 flex flex-wrap items-center gap-1">
 {[
 { id: "bookings", nameAr: "الحجوزات والطلبات", nameEn: "Bookings", icon: Database, count: bookings.length },
 { id: "packages", nameAr: "الباقات والأسعار والمنتجات", nameEn: "Packages & Prices", icon: Tag, count: offers.length },
 { id: "gallery", nameAr: "ألبوم الصور والوسائط", nameEn: "Photo Gallery", icon: ImageIcon, count: galleryItems.length },
 { id: "buffet", nameAr: "قائمة طعام البوفيه", nameEn: "Buffet Menu", icon: Utensils, count: buffetItems.length },
 { id: "contact", nameAr: "بيانات التواصل والموقع", nameEn: "Contact & Location", icon: Phone },
 { id: "faqs", nameAr: "الأسئلة الشائعة", nameEn: "FAQs", icon: HelpCircle, count: faqs.length }
 ].map((tab) => {
 const Icon = tab.icon;
 const isActive = activeTab === tab.id;
 return (
 <button
 key={tab.id}
 onClick={() => setActiveTab(tab.id as any)}
 className={`pb-3 px-4 font-bold text-xs sm:text-sm transition flex items-center gap-2 cursor-pointer ${
 isActive ? "text-blue-600 border-b-2 border-blue-600" : "text-slate-500 hover:text-slate-900"
 }`}
 >
 <Icon className="w-4 h-4" />
 <span>{isArabic ? tab.nameAr : tab.nameEn}</span>
 {tab.count !== undefined && (
 <span className="px-1.5 py-0.5 bg-slate-100 text-[10px] font-mono text-slate-600 rounded-full">
 {tab.count}
 </span>
 )}
 </button>
 );
 })}
 </div>

 {/* Dynamic Tab Container */}
 <div className="bg-white border border-slate-200/80 rounded-3xl p-6 shadow-sm">
 
 {/* --- TAB 1: BOOKINGS --- */}
 {activeTab === "bookings" && (
 <div className="space-y-6">
 <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 border-b border-slate-100 pb-4">
 <div>
 <h3 className="font-bold text-slate-950 text-base sm:text-lg flex items-center gap-2">
 <Database className="w-5 h-5 text-blue-600" />
 <span>{isArabic ? "جدول تعديل وإدارة الحجوزات" : "Customer Bookings & Reservations"}</span>
 </h3>
 <p className="text-xs text-slate-500 mt-1">
 {isArabic ? "تعديل تفاصيل العميل، تغيير المواعيد والباقات، تحديث المبالغ وحالة الحجز ومراسلة العميل مباشرة." : "Edit customer details, dates, packages, deposit amounts and statuses easily."}
 </p>
 </div>

 <button
 onClick={() => setShowAddBooking(true)}
 className="py-2.5 px-4 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-xl transition flex items-center justify-center gap-2 cursor-pointer shadow-md hover:shadow-lg"
 >
 <PlusCircle className="w-4 h-4" />
 <span>{isArabic ? "إضافة حجز جديد" : "Add New Booking"}</span>
 </button>
 </div>

 {/* Search and Filter Toolbar */}
 <div className="flex flex-col md:flex-row justify-between items-stretch md:items-center gap-3 bg-slate-50 p-3.5 rounded-2xl border border-slate-200/80">
 {/* Search Bar */}
 <div className="relative flex-1">
 <Search className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
 <input
 type="text"
 placeholder={isArabic ? "ابحث باسم العميل، رقم الهاتف، أو رقم المرجع (YAQ-)..." : "Search by name, phone or ref code..."}
 value={bookingSearch}
 onChange={(e) => setBookingSearch(e.target.value)}
 className="w-full pl-3 pr-9 py-2 bg-white border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition outline-none"
 />
 {bookingSearch && (
 <button
 onClick={() => setBookingSearch("")}
 className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
 >
 <X className="w-3.5 h-3.5" />
 </button>
 )}
 </div>

 {/* Status Filters */}
 <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0">
 <span className="text-[11px] font-bold text-slate-400 ml-1 flex items-center gap-1 hidden sm:flex">
 <Filter className="w-3.5 h-3.5" />
 {isArabic ? "التصفية:" : "Filter:"}
 </span>

 {[
 { id: "all", nameAr: "الكل", nameEn: "All", count: bookings.length },
 { 
 id: "confirmed", 
 nameAr: "مؤكد", 
 nameEn: "Confirmed", 
 count: bookings.filter(b => b.status === "confirmed" || (b.isConfirmed && b.status !== "cancelled")).length,
 color: "bg-emerald-50 text-emerald-700 border-emerald-200"
 },
 { 
 id: "pending", 
 nameAr: "قيد الانتظار", 
 nameEn: "Pending", 
 count: bookings.filter(b => b.status === "pending" || (!b.isConfirmed && b.status !== "cancelled")).length,
 color: "bg-amber-50 text-amber-700 border-amber-200"
 },
 { 
 id: "cancelled", 
 nameAr: "ملغي", 
 nameEn: "Cancelled", 
 count: bookings.filter(b => b.status === "cancelled").length,
 color: "bg-rose-50 text-rose-700 border-rose-200"
 }
 ].map((filter) => {
 const isActive = bookingStatusFilter === filter.id;
 return (
 <button
 key={filter.id}
 onClick={() => setBookingStatusFilter(filter.id as any)}
 className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer border whitespace-nowrap ${
 isActive
 ? "bg-slate-900 text-white border-slate-900 shadow-sm"
 : "bg-white text-slate-600 border-slate-200 hover:bg-slate-100"
 }`}
 >
 <span>{isArabic ? filter.nameAr : filter.nameEn}</span>
 <span className={`px-1.5 py-0.2 rounded-full text-[10px] font-mono ${
 isActive ? "bg-slate-800 text-slate-200" : "bg-slate-100 text-slate-600"
 }`}>
 {filter.count}
 </span>
 </button>
 );
 })}
 </div>
 </div>

 {/* Add booking form modal */}
 {showAddBooking && (
 <form onSubmit={handleAddBookingSubmit} className="bg-gradient-to-br from-slate-50 to-blue-50/30 border border-blue-200 rounded-2xl p-5 space-y-4 shadow-sm animate-fadeIn">
 <div className="flex justify-between items-center border-b border-slate-200 pb-2">
 <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
 <PlusCircle className="w-4 h-4 text-emerald-600" />
 <span>{isArabic ? "تسجيل حجز جديد يدويًا" : "Manual Reservation Entry"}</span>
 </h4>
 <button type="button" onClick={() => setShowAddBooking(false)} className="text-slate-400 hover:text-slate-600">
 <X className="w-4 h-4" />
 </button>
 </div>

 <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
 <div>
 <label className="text-[11px] font-bold text-slate-600 block mb-1">{isArabic ? "اسم العميل" : "Customer Name"}</label>
 <input
 type="text"
 required
 placeholder="مثال: سارة أحمد"
 value={newBooking.name}
 onChange={e => setNewBooking({ ...newBooking, name: e.target.value })}
 className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs"
 />
 </div>
 <div>
 <label className="text-[11px] font-bold text-slate-600 block mb-1">{isArabic ? "رقم الجوال" : "Phone Number"}</label>
 <input
 type="tel"
 required
 placeholder="مثال: 0546565410"
 value={newBooking.phone}
 onChange={e => setNewBooking({ ...newBooking, phone: e.target.value })}
 className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs font-mono"
 />
 </div>
 <div>
 <label className="text-[11px] font-bold text-slate-600 block mb-1">{isArabic ? "تاريخ المناسبة" : "Event Date"}</label>
 <input
 type="date"
 required
 value={newBooking.date}
 onChange={e => setNewBooking({ ...newBooking, date: e.target.value })}
 className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs font-mono"
 />
 </div>

 <div>
 <label className="text-[11px] font-bold text-slate-600 block mb-1">{isArabic ? "الباقة المطلوبة" : "Selected Package"}</label>
 <select
 value={newBooking.offerId}
 onChange={e => setNewBooking({ ...newBooking, offerId: Number(e.target.value) })}
 className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold"
 >
 {offers.map(offer => (
 <option key={offer.id} value={offer.id}>
 {offer.nameAr} ({offer.priceMidWeek} ر.س)
 </option>
 ))}
 </select>
 </div>

 <div>
 <label className="text-[11px] font-bold text-slate-600 block mb-1">{isArabic ? "عدد الحضور" : "Guests Count"}</label>
 <input
 type="number"
 min="10"
 max="300"
 value={newBooking.guestsCount}
 onChange={e => setNewBooking({ ...newBooking, guestsCount: Number(e.target.value) })}
 className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs font-mono"
 />
 </div>

 <div>
 <label className="text-[11px] font-bold text-slate-600 block mb-1">{isArabic ? "حالة الحجز" : "Status"}</label>
 <select
 value={newBooking.status || "pending"}
 onChange={e => setNewBooking({ ...newBooking, status: e.target.value as any, isConfirmed: e.target.value === "confirmed" })}
 className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold"
 >
 <option value="pending"> قيد الانتظار (Pending)</option>
 <option value="confirmed"> مؤكد (Confirmed)</option>
 <option value="cancelled"> ملغي (Cancelled)</option>
 </select>
 </div>
 </div>

 <div className="flex justify-end gap-2 pt-2 border-t border-slate-200">
 <button type="button" onClick={() => setShowAddBooking(false)} className="px-4 py-2 text-xs font-bold text-slate-500 hover:bg-slate-200/50 rounded-xl transition">
 {isArabic ? "إلغاء" : "Cancel"}
 </button>
 <button type="submit" className="px-5 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl shadow-sm transition flex items-center gap-1.5">
 <Save className="w-4 h-4" />
 <span>{isArabic ? "حفظ وتأكيد الحجز" : "Save Booking"}</span>
 </button>
 </div>
 </form>
 )}

 {/* Bookings Display Table / Cards */}
 {(() => {
 const query = bookingSearch.toLowerCase().trim();
 const filteredBookings = bookings.filter((b) => {
 const matchesSearch =
 !query ||
 b.name.toLowerCase().includes(query) ||
 b.phone.includes(query) ||
 b.ref.toLowerCase().includes(query);

 const currentStatus = b.status || (b.isConfirmed ? "confirmed" : "pending");
 const matchesStatus =
 bookingStatusFilter === "all" || currentStatus === bookingStatusFilter;

 return matchesSearch && matchesStatus;
 });

 if (filteredBookings.length === 0) {
 return (
 <div className="text-center py-12 bg-slate-50 rounded-2xl border border-dashed border-slate-200 space-y-3">
 <AlertCircle className="w-8 h-8 text-slate-300 mx-auto" />
 <p className="text-xs font-bold text-slate-500">
 {isArabic ? "لا توجد حجوزات مطابقة للبحث حالياً." : "No matching bookings found."}
 </p>
 {bookingSearch && (
 <button
 onClick={() => setBookingSearch("")}
 className="text-xs text-blue-600 underline font-bold"
 >
 {isArabic ? "مسح البحث" : "Clear search"}
 </button>
 )}
 </div>
 );
 }

 return (
 <div className="overflow-x-auto border border-slate-200 rounded-2xl shadow-sm">
 <table className="w-full text-right text-xs">
 <thead>
 <tr className="bg-slate-100/80 text-slate-600 font-bold border-b border-slate-200">
 <th className="p-3.5">{isArabic ? "المرجع" : "Ref"}</th>
 <th className="p-3.5">{isArabic ? "العميل والتواصل" : "Customer & Contact"}</th>
 <th className="p-3.5">{isArabic ? "تاريخ المناسبة" : "Event Date"}</th>
 <th className="p-3.5">{isArabic ? "الباقة والضيوف" : "Package & Guests"}</th>
 <th className="p-3.5">{isArabic ? "حالة الحجز" : "Status"}</th>
 <th className="p-3.5 text-center">{isArabic ? "تعديل وإجراءات" : "Actions"}</th>
 </tr>
 </thead>
 <tbody className="divide-y divide-slate-100 bg-white">
 {filteredBookings.map((b) => {
 const offerObj = offers.find(o => o.id === b.offerId);
 const offerName = offerObj ? offerObj.nameAr : "باقة مخصصة";
 const currentStatus = b.status || (b.isConfirmed ? "confirmed" : "pending");

 return (
 <tr key={b.ref} className="hover:bg-blue-50/30 transition">
 {/* Ref code */}
 <td className="p-3.5">
 <span className="font-mono font-bold text-blue-700 bg-blue-50 border border-blue-200 px-2.5 py-1 rounded-lg text-[11px] inline-block">
 {b.ref}
 </span>
 </td>

 {/* Customer info */}
 <td className="p-3.5 space-y-1">
 <div className="font-bold text-slate-900 text-xs sm:text-sm">{b.name}</div>
 <div className="flex items-center gap-2 text-slate-500 font-mono text-[11px]">
 <Phone className="w-3 h-3 text-slate-400" />
 <span>{b.phone}</span>
 </div>
 </td>

 {/* Event Date */}
 <td className="p-3.5">
 <div className="flex items-center gap-1.5 font-mono font-bold text-slate-800">
 <Calendar className="w-3.5 h-3.5 text-blue-600" />
 <span>{b.date}</span>
 </div>
 </td>

 {/* Package and Guests */}
 <td className="p-3.5 space-y-1">
 <div className="font-bold text-slate-800 text-[11px] truncate max-w-[140px]">{offerName}</div>
 <div className="inline-flex items-center gap-1 px-2 py-0.5 bg-slate-100 text-slate-600 rounded-md text-[10px] font-mono">
 <Users className="w-3 h-3 text-slate-500" />
 <span>{b.guestsCount} {isArabic ? "شخص" : "guests"}</span>
 </div>
 </td>

 {/* Status Pill */}
 <td className="p-3.5">
 <button
 onClick={() => {
 const next = currentStatus === "confirmed" ? "pending" : "confirmed";
 handleToggleConfirmBooking(b.ref, next);
 }}
 title={isArabic ? "اضغط لتغيير السريع للحالة" : "Click to quick toggle status"}
 className={`px-3 py-1 rounded-full text-[11px] font-bold border transition flex items-center gap-1.5 cursor-pointer ${
 currentStatus === "confirmed"
 ? "bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100"
 : currentStatus === "cancelled"
 ? "bg-rose-50 text-rose-700 border-rose-200 hover:bg-rose-100"
 : "bg-amber-50 text-amber-700 border-amber-200 hover:bg-amber-100"
 }`}
 >
 <span className={`w-2 h-2 rounded-full ${
 currentStatus === "confirmed" ? "bg-emerald-500 animate-pulse" : currentStatus === "cancelled" ? "bg-rose-500" : "bg-amber-500 animate-pulse"
 }`} />
 <span>
 {currentStatus === "confirmed"
 ? (isArabic ? "مؤكد" : "Confirmed")
 : currentStatus === "cancelled"
 ? (isArabic ? "ملغي" : "Cancelled")
 : (isArabic ? "قيد الانتظار" : "Pending")}
 </span>
 </button>
 </td>

 {/* Actions */}
 <td className="p-3.5 text-center">
 <div className="flex items-center justify-center gap-1.5">
 {/* EDIT BUTTON */}
 <button
 onClick={() => handleOpenEditBookingModal(b)}
 className="py-1.5 px-3 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-bold transition flex items-center gap-1 cursor-pointer shadow-sm hover:shadow"
 >
 <Edit3 className="w-3.5 h-3.5" />
 <span>{isArabic ? "تعديل" : "Edit"}</span>
 </button>

 {/* WHATSAPP BUTTON */}
 <a
 href={getWhatsAppLinkForBooking(b)}
 target="_blank"
 rel="noopener noreferrer"
 title={isArabic ? "مراسلة العميل عبر الواتساب" : "Chat on WhatsApp"}
 className="p-1.5 bg-emerald-100 hover:bg-emerald-200 text-emerald-700 rounded-xl transition cursor-pointer"
 >
 <MessageSquare className="w-4 h-4" />
 </a>

 {/* DELETE BUTTON */}
 <button
 onClick={() => handleDeleteBooking(b.ref)}
 title={isArabic ? "حذف الحجز" : "Delete Booking"}
 className="p-1.5 bg-slate-100 hover:bg-rose-100 text-slate-500 hover:text-rose-600 rounded-xl transition cursor-pointer"
 >
 <Trash2 className="w-4 h-4" />
 </button>
 </div>
 </td>
 </tr>
 );
 })}
 </tbody>
 </table>
 </div>
 );
 })()}

 {/* FULL EDIT RESERVATION MODAL OVERLAY */}
 <AnimatePresence>
 {editingBooking && (
 <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm overflow-y-auto">
 <motion.div
 initial={{ opacity: 0, scale: 0.95, y: 10 }}
 animate={{ opacity: 1, scale: 1, y: 0 }}
 exit={{ opacity: 0, scale: 0.95, y: 10 }}
 className="bg-white rounded-3xl border border-slate-200 shadow-2xl max-w-xl w-full p-6 space-y-5 my-8 relative overflow-hidden"
 >
 {/* Top Decorative accent */}
 <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-blue-600 via-indigo-600 to-emerald-500" />

 {/* Modal Header */}
 <div className="flex justify-between items-start pt-2 border-b border-slate-100 pb-3">
 <div>
 <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-blue-50 border border-blue-200 text-blue-700 rounded-lg text-xs font-mono font-bold mb-1">
 <Sparkles className="w-3.5 h-3.5" />
 <span>{editingBooking.ref}</span>
 </div>
 <h3 className="text-lg font-bold text-slate-900">
 {isArabic ? "تعديل تفاصيل وحالة الحجز" : "Edit Booking Details"}
 </h3>
 </div>

 <button
 onClick={() => setEditingBooking(null)}
 className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-full transition cursor-pointer"
 >
 <X className="w-5 h-5" />
 </button>
 </div>

 {/* Modal Form Body */}
 <form onSubmit={handleSaveEditedBooking} className="space-y-4 text-xs">
 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
 {/* Name */}
 <div>
 <label className="font-bold text-slate-700 block mb-1">{isArabic ? "اسم العميل" : "Customer Name"}</label>
 <input
 type="text"
 required
 value={editingBooking.name}
 onChange={(e) => setEditingBooking({ ...editingBooking, name: e.target.value })}
 className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 font-medium text-slate-900 focus:bg-white focus:ring-2 focus:ring-blue-500/20 outline-none"
 />
 </div>

 {/* Phone */}
 <div>
 <label className="font-bold text-slate-700 block mb-1">{isArabic ? "رقم الهاتف / الجوال" : "Phone Number"}</label>
 <input
 type="tel"
 required
 value={editingBooking.phone}
 onChange={(e) => setEditingBooking({ ...editingBooking, phone: e.target.value })}
 className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 font-mono text-slate-900 focus:bg-white focus:ring-2 focus:ring-blue-500/20 outline-none"
 />
 </div>

 {/* Date */}
 <div>
 <label className="font-bold text-slate-700 block mb-1">{isArabic ? "تاريخ الحجز والمناسبة" : "Booking Date"}</label>
 <input
 type="date"
 required
 value={editingBooking.date}
 onChange={(e) => setEditingBooking({ ...editingBooking, date: e.target.value })}
 className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 font-mono text-slate-900 focus:bg-white focus:ring-2 focus:ring-blue-500/20 outline-none"
 />
 </div>

 {/* Package Selection */}
 <div>
 <label className="font-bold text-slate-700 block mb-1">{isArabic ? "الباقة / العرض" : "Selected Package"}</label>
 <select
 value={editingBooking.offerId}
 onChange={(e) => setEditingBooking({ ...editingBooking, offerId: Number(e.target.value) })}
 className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 font-bold text-slate-900 focus:bg-white focus:ring-2 focus:ring-blue-500/20 outline-none"
 >
 {offers.map((offer) => (
 <option key={offer.id} value={offer.id}>
 {offer.nameAr} ({offer.priceMidWeek} ر.س)
 </option>
 ))}
 </select>
 </div>
 </div>

 {/* Guests count */}
 <div>
 <div className="flex justify-between items-center mb-1">
 <label className="font-bold text-slate-700">{isArabic ? "عدد الحضور والضيوف المتوقع:" : "Guests Count:"}</label>
 <span className="font-mono font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-md">
 {editingBooking.guestsCount} {isArabic ? "شخص" : "guests"}
 </span>
 </div>
 <input
 type="range"
 min="10"
 max="250"
 step="5"
 value={editingBooking.guestsCount}
 onChange={(e) => setEditingBooking({ ...editingBooking, guestsCount: Number(e.target.value) })}
 className="w-full accent-blue-600 cursor-pointer"
 />
 </div>

 {/* Status Choices */}
 <div>
 <label className="font-bold text-slate-700 block mb-1.5">{isArabic ? "حالة الحجز:" : "Booking Status:"}</label>
 <div className="grid grid-cols-3 gap-2">
 {[
 { id: "confirmed", nameAr: "مؤكد ", nameEn: "Confirmed", bg: "bg-emerald-600 text-white" },
 { id: "pending", nameAr: "قيد الانتظار ", nameEn: "Pending", bg: "bg-amber-500 text-white" },
 { id: "cancelled", nameAr: "ملغي ", nameEn: "Cancelled", bg: "bg-rose-600 text-white" }
 ].map((st) => {
 const isSel = (editingBooking.status || (editingBooking.isConfirmed ? "confirmed" : "pending")) === st.id;
 return (
 <button
 key={st.id}
 type="button"
 onClick={() => setEditingBooking({ 
 ...editingBooking, 
 status: st.id as any,
 isConfirmed: st.id === "confirmed"
 })}
 className={`py-2 px-3 rounded-xl font-bold transition text-center cursor-pointer border ${
 isSel ? `${st.bg} border-transparent shadow-md` : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100"
 }`}
 >
 {isArabic ? st.nameAr : st.nameEn}
 </button>
 );
 })}
 </div>
 </div>

 {/* Financials & Notes */}
 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
 <div>
 <label className="font-bold text-slate-700 block mb-1">{isArabic ? "العربون المدفوع (ر.س)" : "Deposit Amount (SAR)"}</label>
 <input
 type="number"
 value={editingBooking.depositAmount || 0}
 onChange={(e) => setEditingBooking({ ...editingBooking, depositAmount: Number(e.target.value) })}
 className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 font-mono text-slate-900 focus:bg-white focus:ring-2 focus:ring-blue-500/20 outline-none"
 />
 </div>

 <div>
 <label className="font-bold text-slate-700 block mb-1">{isArabic ? "إجمالي المبلغ المتوقع (ر.س)" : "Total Price (SAR)"}</label>
 <input
 type="number"
 value={editingBooking.totalPrice || 0}
 onChange={(e) => setEditingBooking({ ...editingBooking, totalPrice: Number(e.target.value) })}
 className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 font-mono text-slate-900 focus:bg-white focus:ring-2 focus:ring-blue-500/20 outline-none"
 />
 </div>
 </div>

 {/* Notes */}
 <div>
 <label className="font-bold text-slate-700 block mb-1">{isArabic ? "ملاحظات وتجهيزات خاصة" : "Special Notes"}</label>
 <textarea
 rows={2}
 placeholder={isArabic ? "أضف أي ملاحظات أو طلبات خاصة بالحفل..." : "Add custom notes or event instructions..."}
 value={editingBooking.notes || ""}
 onChange={(e) => setEditingBooking({ ...editingBooking, notes: e.target.value })}
 className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-slate-900 focus:bg-white focus:ring-2 focus:ring-blue-500/20 outline-none"
 />
 </div>

 {/* Footer Actions */}
 <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100">
 <a
 href={getWhatsAppLinkForBooking(editingBooking)}
 target="_blank"
 rel="noopener noreferrer"
 className="py-2.5 px-4 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 font-bold rounded-xl transition flex items-center gap-1.5 cursor-pointer border border-emerald-200"
 >
 <MessageSquare className="w-4 h-4" />
 <span>{isArabic ? "مراسلة عبر الواتساب" : "WhatsApp"}</span>
 </a>

 <div className="flex items-center gap-2">
 <button
 type="button"
 onClick={() => setEditingBooking(null)}
 className="py-2.5 px-4 bg-slate-100 hover:bg-slate-200 text-slate-600 font-bold rounded-xl transition cursor-pointer"
 >
 {isArabic ? "إلغاء" : "Cancel"}
 </button>

 <button
 type="submit"
 className="py-2.5 px-6 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl transition cursor-pointer shadow-md flex items-center gap-2"
 >
 <Save className="w-4 h-4" />
 <span>{isArabic ? "حفظ التعديلات" : "Save Changes"}</span>
 </button>
 </div>
 </div>
 </form>
 </motion.div>
 </div>
 )}
 </AnimatePresence>
 </div>
 )}

 {/* --- TAB 2: PACKAGES & PRODUCTS --- */}
 {activeTab === "packages" && (
 <div className="space-y-6">
 <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3">
 <div>
 <h3 className="font-bold text-slate-950 text-sm sm:text-base">
 {isArabic ? "إدارة الباقات والمنتجات والأسعار" : "Manage Packages, Products & Pricing"}
 </h3>
 <p className="text-xs text-slate-400">
 {isArabic ? "يمكنك إضافة باقة جديدة، تعديل المميزات، أو تغيير أسعار وسط الأسبوع ونهاية الأسبوع بضغطة زر." : "Add or edit offers, pricing and features dynamically."}
 </p>
 </div>

 <button
 onClick={() => setShowAddOffer(true)}
 className="py-2 px-4 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold rounded-xl transition flex items-center justify-center gap-2 cursor-pointer shadow-sm"
 >
 <PlusCircle className="w-4 h-4" />
 <span>{isArabic ? "إضافة باقة / منتج جديد" : "Add New Package"}</span>
 </button>
 </div>

 {/* Modal for adding a new offer */}
 {showAddOffer && (
 <form onSubmit={handleCreateNewOffer} className="bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-4">
 <h4 className="text-xs font-bold text-slate-900 border-b pb-2">{isArabic ? "إنشاء باقة / عرض جديد" : "Create New Package"}</h4>
 <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
 <div>
 <label className="text-[10px] font-bold text-slate-500 block mb-1">{isArabic ? "اسم الباقة (عربي)" : "Name (AR)"}</label>
 <input
 type="text"
 required
 placeholder="باقة الياقوت الخصوصية"
 value={newOffer.nameAr}
 onChange={e => setNewOffer({ ...newOffer, nameAr: e.target.value })}
 className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs"
 />
 </div>
 <div>
 <label className="text-[10px] font-bold text-slate-500 block mb-1">{isArabic ? "وصف مختصر (Tagline)" : "Tagline"}</label>
 <input
 type="text"
 placeholder="أرقى خدمات الحفلات العائلية"
 value={newOffer.tagline}
 onChange={e => setNewOffer({ ...newOffer, tagline: e.target.value })}
 className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs"
 />
 </div>
 <div>
 <label className="text-[10px] font-bold text-slate-500 block mb-1">{isArabic ? "سعر وسط الأسبوع (ر.س)" : "Midweek Price (SAR)"}</label>
 <input
 type="number"
 required
 value={newOffer.priceMidWeek}
 onChange={e => setNewOffer({ ...newOffer, priceMidWeek: Number(e.target.value) })}
 className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs font-mono"
 />
 </div>
 <div>
 <label className="text-[10px] font-bold text-slate-500 block mb-1">{isArabic ? "سعر نهاية الأسبوع (ر.س)" : "Weekend Price (SAR)"}</label>
 <input
 type="number"
 required
 value={newOffer.priceWeekend}
 onChange={e => setNewOffer({ ...newOffer, priceWeekend: Number(e.target.value) })}
 className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs font-mono"
 />
 </div>
 </div>

 <div className="flex justify-end gap-2 pt-2">
 <button type="button" onClick={() => setShowAddOffer(false)} className="px-3 py-1.5 text-xs text-slate-500">{isArabic ? "إلغاء" : "Cancel"}</button>
 <button type="submit" className="px-4 py-1.5 bg-blue-600 text-white font-bold text-xs rounded-xl">{isArabic ? "إنشاء الباقة" : "Create Package"}</button>
 </div>
 </form>
 )}

 {/* List of packages with full Feature Editing Modal */}
 <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
 {offers.map((offer) => (
 <div key={offer.id} className="bg-slate-50 border border-slate-200/90 rounded-2xl p-5 space-y-4">
 <div className="flex justify-between items-start gap-2">
 <div>
 <span className="text-[10px] font-mono text-blue-600 font-bold bg-blue-50 px-2 py-0.5 rounded-md border border-blue-100">
 Package #{offer.id}
 </span>
 <h4 className="text-base font-bold text-slate-900 mt-1">{isArabic ? offer.nameAr : offer.name}</h4>
 <p className="text-xs text-slate-500">{offer.tagline}</p>
 </div>

 <div className="flex items-center gap-1">
 <button
 onClick={() => setEditingOffer(offer)}
 className="px-3 py-1.5 bg-blue-600 text-white text-xs font-bold rounded-xl hover:bg-blue-500 transition flex items-center gap-1 cursor-pointer"
 >
 <Edit3 className="w-3.5 h-3.5" />
 <span>{isArabic ? "تعديل التفاصيل والمميزات" : "Edit Features"}</span>
 </button>
 <button
 onClick={() => handleDeleteOffer(offer.id)}
 className="p-1.5 text-red-500 hover:bg-red-100 rounded-xl transition cursor-pointer"
 title="Delete"
 >
 <Trash2 className="w-4 h-4" />
 </button>
 </div>
 </div>

 <div className="grid grid-cols-2 gap-2 bg-white p-3 rounded-xl border border-slate-200/60 text-xs">
 <div>
 <span className="text-[10px] text-slate-400 block">{isArabic ? "سعر وسط الأسبوع:" : "MidWeek:"}</span>
 <span className="font-mono font-bold text-emerald-600 text-sm">{offer.priceMidWeek} SAR</span>
 </div>
 <div>
 <span className="text-[10px] text-slate-400 block">{isArabic ? "سعر نهاية الأسبوع:" : "Weekend:"}</span>
 <span className="font-mono font-bold text-blue-600 text-sm">{offer.priceWeekend} SAR</span>
 </div>
 </div>

 <div className="space-y-1">
 <span className="text-[11px] font-bold text-slate-700 block">{isArabic ? "المميزات والخدمات المشمولة:" : "Included Features:"}</span>
 <ul className="text-xs space-y-1 text-slate-600 list-disc list-inside bg-white p-3 rounded-xl border border-slate-200/60 max-h-36 overflow-y-auto">
 {(isArabic ? offer.featuresAr : offer.features).map((feat, i) => (
 <li key={i} className="truncate">{feat}</li>
 ))}
 </ul>
 </div>
 </div>
 ))}
 </div>

 {/* Editing Offer Modal */}
 {editingOffer && (
 <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
 <div className="bg-white rounded-3xl p-6 max-w-2xl w-full border border-slate-200 shadow-2xl space-y-4 my-8">
 <div className="flex justify-between items-center border-b pb-3">
 <h3 className="font-bold text-slate-900 text-base">
 {isArabic ? `تعديل باقة: ${editingOffer.nameAr}` : `Edit Package: ${editingOffer.name}`}
 </h3>
 <button onClick={() => setEditingOffer(null)} className="p-1 text-slate-400 hover:text-slate-600"><XCircle className="w-5 h-5" /></button>
 </div>

 <form onSubmit={handleSaveOffer} className="space-y-4">
 <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
 <div>
 <label className="text-xs font-bold text-slate-700 block mb-1">{isArabic ? "اسم الباقة باللعربية" : "Name (AR)"}</label>
 <input
 type="text"
 value={editingOffer.nameAr}
 onChange={e => setEditingOffer({ ...editingOffer, nameAr: e.target.value })}
 className="w-full border border-slate-200 rounded-xl p-2 text-xs"
 />
 </div>
 <div>
 <label className="text-xs font-bold text-slate-700 block mb-1">{isArabic ? "الوصف المختصر" : "Tagline"}</label>
 <input
 type="text"
 value={editingOffer.tagline}
 onChange={e => setEditingOffer({ ...editingOffer, tagline: e.target.value })}
 className="w-full border border-slate-200 rounded-xl p-2 text-xs"
 />
 </div>
 <div>
 <label className="text-xs font-bold text-slate-700 block mb-1">{isArabic ? "سعر وسط الأسبوع" : "Midweek Price"}</label>
 <input
 type="number"
 value={editingOffer.priceMidWeek}
 onChange={e => setEditingOffer({ ...editingOffer, priceMidWeek: Number(e.target.value) })}
 className="w-full border border-slate-200 rounded-xl p-2 text-xs font-mono"
 />
 </div>
 <div>
 <label className="text-xs font-bold text-slate-700 block mb-1">{isArabic ? "سعر نهاية الأسبوع" : "Weekend Price"}</label>
 <input
 type="number"
 value={editingOffer.priceWeekend}
 onChange={e => setEditingOffer({ ...editingOffer, priceWeekend: Number(e.target.value) })}
 className="w-full border border-slate-200 rounded-xl p-2 text-xs font-mono"
 />
 </div>
 </div>

 {/* Features list management */}
 <div className="space-y-2 border-t pt-3">
 <label className="text-xs font-bold text-slate-900 block">{isArabic ? "إدارة بنود ومميزات الباقة:" : "Manage Included Features List:"}</label>
 <div className="flex gap-2">
 <input
 type="text"
 placeholder={isArabic ? "أدخل ميزة جديدة للباقة..." : "Add new feature..."}
 value={newFeatureAr}
 onChange={e => setNewFeatureAr(e.target.value)}
 className="flex-1 border border-slate-200 rounded-xl p-2 text-xs"
 />
 <button
 type="button"
 onClick={handleAddFeatureToEditingOffer}
 className="px-4 py-2 bg-emerald-600 text-white font-bold text-xs rounded-xl hover:bg-emerald-500 cursor-pointer"
 >
 {isArabic ? "إضافة بند" : "Add Line"}
 </button>
 </div>

 <div className="space-y-1.5 max-h-48 overflow-y-auto pt-2">
 {editingOffer.featuresAr.map((feat, idx) => (
 <div key={idx} className="flex items-center justify-between gap-2 bg-slate-50 p-2 rounded-xl border border-slate-200 text-xs">
 <input
 type="text"
 value={feat}
 onChange={e => {
 const updatedAr = [...editingOffer.featuresAr];
 updatedAr[idx] = e.target.value;
 setEditingOffer({ ...editingOffer, featuresAr: updatedAr });
 }}
 className="flex-1 bg-transparent border-none outline-none font-medium text-slate-800"
 />
 <button
 type="button"
 onClick={() => handleRemoveFeatureFromEditingOffer(idx)}
 className="text-red-500 hover:text-red-700 p-1 cursor-pointer"
 >
 <Trash2 className="w-3.5 h-3.5" />
 </button>
 </div>
 ))}
 </div>
 </div>

 <div className="flex justify-end gap-2 border-t pt-3">
 <button type="button" onClick={() => setEditingOffer(null)} className="px-4 py-2 text-xs font-bold text-slate-500">{isArabic ? "إلغاء" : "Cancel"}</button>
 <button type="submit" className="px-5 py-2 bg-blue-600 text-white font-bold text-xs rounded-xl shadow-md hover:bg-blue-500">{isArabic ? "حفظ التغييرات" : "Save Changes"}</button>
 </div>
 </form>
 </div>
 </div>
 )}
 </div>
 )}

 {/* --- TAB 3: GALLERY & MEDIA --- */}
 {activeTab === "gallery" && (
 <div className="space-y-6">
 <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3">
 <div>
 <h3 className="font-bold text-slate-950 text-sm sm:text-base">
 {isArabic ? "إدارة ألبوم الصور والمعرض" : "Manage Photo Gallery"}
 </h3>
 <p className="text-xs text-slate-400">
 {isArabic ? "أضف صوراً جديدة بروابط حقيقية أو روابط Google Drive، واحذف أو عدّل الصور الحالية." : "Upload or update gallery images."}
 </p>
 </div>

 <button
 onClick={() => setShowAddGallery(true)}
 className="py-2 px-4 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold rounded-xl transition flex items-center justify-center gap-2 cursor-pointer shadow-sm"
 >
 <PlusCircle className="w-4 h-4" />
 <span>{isArabic ? "إضافة صورة جديدة المعرض" : "Add New Image"}</span>
 </button>
 </div>

 {/* Modal for adding gallery item */}
 {showAddGallery && (
 <form onSubmit={handleAddGallerySubmit} className="bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-3">
 <h4 className="text-xs font-bold text-slate-900">{isArabic ? "إضافة صورة جديدة" : "Add Image"}</h4>
 <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
 <input
 type="text"
 required
 placeholder={isArabic ? "عنوان الصورة (بالعربية)" : "Image Title (AR)"}
 value={newGallery.title}
 onChange={e => setNewGallery({ ...newGallery, title: e.target.value })}
 className="bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs"
 />
 <input
 type="url"
 required
 placeholder={isArabic ? "رابط الصورة المباشر (URL / Google Drive)" : "Image URL"}
 value={newGallery.image}
 onChange={e => setNewGallery({ ...newGallery, image: e.target.value })}
 className="bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs"
 />
 <select
 value={newGallery.category}
 onChange={e => setNewGallery({ ...newGallery, category: e.target.value })}
 className="bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs"
 >
 <option value="interior">{isArabic ? "القاعة والتصميم الداخلي" : "Interior"}</option>
 <option value="decor">{isArabic ? "الكوشة والديكور" : "Decor & Kousha"}</option>
 <option value="catering">{isArabic ? "البوفيه الماسي والضيافة" : "Catering"}</option>
 <option value="exterior">{isArabic ? "الفيلا والمدخل الخارجي" : "Exterior"}</option>
 </select>
 </div>
 <div className="flex justify-end gap-2 pt-2">
 <button type="button" onClick={() => setShowAddGallery(false)} className="px-3 py-1.5 text-xs text-slate-500">{isArabic ? "إلغاء" : "Cancel"}</button>
 <button type="submit" className="px-4 py-1.5 bg-emerald-600 text-white font-bold text-xs rounded-xl">{isArabic ? "إضافة للمعرض" : "Add to Gallery"}</button>
 </div>
 </form>
 )}

 {/* Gallery Grid */}
 <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
 {galleryItems.map((item) => (
 <div key={item.id} className="bg-slate-50 border border-slate-200/80 rounded-2xl overflow-hidden group space-y-2 p-2">
 <div className="aspect-video bg-slate-200 rounded-xl overflow-hidden relative">
 <img 
 src={item.image} 
 srcSet={getImageSrcSet(item.image)} 
 sizes="(max-width: 640px) 50vw, 300px" 
 loading="lazy" 
 decoding="async" 
 alt={item.title} 
 referrerPolicy="no-referrer"
 className="w-full h-full object-cover" 
 />
 <button
 onClick={() => handleDeleteGallery(item.id)}
 className="absolute top-2 right-2 p-1.5 bg-red-600 text-white rounded-lg opacity-0 group-hover:opacity-100 transition shadow cursor-pointer"
 title="Delete"
 >
 <Trash2 className="w-3.5 h-3.5" />
 </button>
 </div>
 <div className="px-1">
 <span className="text-[9px] uppercase font-mono font-bold text-blue-600 bg-blue-50 px-1.5 py-0.5 rounded">
 {item.category}
 </span>
 <h5 className="text-xs font-bold text-slate-800 truncate mt-1">{item.title}</h5>
 </div>
 </div>
 ))}
 </div>
 </div>
 )}

 {/* --- TAB 4: BUFFET MENU --- */}
 {activeTab === "buffet" && (
 <div className="space-y-6">
 <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3">
 <div>
 <h3 className="font-bold text-slate-950 text-sm sm:text-base">
 {isArabic ? "إدارة أطباق وقائمة البوفيه الماسي" : "Manage Diamond Buffet Menu Items"}
 </h3>
 <p className="text-xs text-slate-400">
 {isArabic ? "أضف أطباقاً جديدة للبوفيه، المشويات، الحلويات، والمشروبات." : "Add or remove dishes from buffet."}
 </p>
 </div>

 <button
 onClick={() => setShowAddBuffet(true)}
 className="py-2 px-4 bg-amber-600 hover:bg-amber-500 text-white text-xs font-bold rounded-xl transition flex items-center justify-center gap-2 cursor-pointer shadow-sm"
 >
 <PlusCircle className="w-4 h-4" />
 <span>{isArabic ? "إضافة طبق جديد" : "Add New Dish"}</span>
 </button>
 </div>

 {showAddBuffet && (
 <form onSubmit={handleAddBuffetSubmit} className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-3">
 <h4 className="text-xs font-bold text-slate-900">{isArabic ? "إضافة طبق جديد للمنيو" : "Add Dish"}</h4>
 <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
 <input
 type="text"
 required
 placeholder={isArabic ? "اسم الطبق (بالعربية)" : "Dish Name (AR)"}
 value={newBuffet.nameAr}
 onChange={e => setNewBuffet({ ...newBuffet, nameAr: e.target.value })}
 className="bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs"
 />
 <select
 value={newBuffet.category}
 onChange={e => setNewBuffet({ ...newBuffet, category: e.target.value as any })}
 className="bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs"
 >
 <option value="grills">{isArabic ? "المشويات والساخن" : "Grills"}</option>
 <option value="mains">{isArabic ? "الأطباق الرئيسية" : "Mains"}</option>
 <option value="appetizers">{isArabic ? "المقبلات والسلطات" : "Appetizers"}</option>
 <option value="desserts">{isArabic ? "الحلويات والفواكه" : "Desserts"}</option>
 <option value="beverages">{isArabic ? "المشروبات والضيافة" : "Beverages"}</option>
 </select>
 <input
 type="text"
 placeholder={isArabic ? "وصف الطبق (مكونات أو نكهة)" : "Description"}
 value={newBuffet.descriptionAr}
 onChange={e => setNewBuffet({ ...newBuffet, descriptionAr: e.target.value })}
 className="bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs"
 />
 </div>
 <div className="flex justify-end gap-2 pt-2">
 <button type="button" onClick={() => setShowAddBuffet(false)} className="px-3 py-1.5 text-xs text-slate-500">{isArabic ? "إلغاء" : "Cancel"}</button>
 <button type="submit" className="px-4 py-1.5 bg-amber-600 text-white font-bold text-xs rounded-xl">{isArabic ? "إضافة للمنيو" : "Save Dish"}</button>
 </div>
 </form>
 )}

 {/* Dishes list */}
 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
 {buffetItems.map((item) => (
 <div key={item.id} className="bg-slate-50 border border-slate-200 rounded-xl p-3 flex justify-between items-start gap-2">
 <div>
 <span className="text-[9px] font-mono font-bold text-amber-700 bg-amber-100 px-1.5 py-0.5 rounded">
 {item.category}
 </span>
 <h5 className="text-xs font-bold text-slate-900 mt-1">{item.nameAr}</h5>
 {item.descriptionAr && <p className="text-[11px] text-slate-500">{item.descriptionAr}</p>}
 </div>
 <button
 onClick={() => handleDeleteBuffet(item.id)}
 className="p-1 text-red-500 hover:bg-red-50 rounded cursor-pointer shrink-0"
 >
 <Trash2 className="w-3.5 h-3.5" />
 </button>
 </div>
 ))}
 </div>
 </div>
 )}

 {/* --- TAB 5: CONTACT & LOCATION --- */}
 {activeTab === "contact" && (
 <form onSubmit={handleSaveContact} className="space-y-6">
 <div>
 <h3 className="font-bold text-slate-950 text-sm sm:text-base">
 {isArabic ? "تعديل أرقام التواصل والموقع الجغرافي" : "Update Contact Info & Map Settings"}
 </h3>
 <p className="text-xs text-slate-400">
 {isArabic ? "عدل رقم الجوال والواتساب ورابط موقع قاعة الياقوت على الخريطة فوراً." : "Change official contact parameters dynamically."}
 </p>
 </div>

 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
 <div>
 <label className="text-xs font-bold text-slate-700 block mb-1">{isArabic ? "رقم الهاتف الموحد:" : "Phone Number:"}</label>
 <input
 type="text"
 value={contact.phone}
 onChange={e => setContact({ ...contact, phone: e.target.value })}
 className="w-full border border-slate-200 rounded-xl p-2.5 text-xs font-mono"
 />
 </div>

 <div>
 <label className="text-xs font-bold text-slate-700 block mb-1">{isArabic ? "رقم الهاتف المنسق للواجهة:" : "Formatted Phone:"}</label>
 <input
 type="text"
 value={contact.phoneFormatted}
 onChange={e => setContact({ ...contact, phoneFormatted: e.target.value })}
 className="w-full border border-slate-200 rounded-xl p-2.5 text-xs font-mono"
 />
 </div>

 <div>
 <label className="text-xs font-bold text-slate-700 block mb-1">{isArabic ? "رابط الواتساب المباشر:" : "WhatsApp Link:"}</label>
 <input
 type="text"
 value={contact.whatsapp}
 onChange={e => setContact({ ...contact, whatsapp: e.target.value })}
 className="w-full border border-slate-200 rounded-xl p-2.5 text-xs font-mono"
 />
 </div>

 <div>
 <label className="text-xs font-bold text-slate-700 block mb-1">{isArabic ? "رابط موقع خرائط جوجل:" : "Google Maps Link:"}</label>
 <input
 type="text"
 value={contact.coordinateLink}
 onChange={e => setContact({ ...contact, coordinateLink: e.target.value })}
 className="w-full border border-slate-200 rounded-xl p-2.5 text-xs font-mono"
 />
 </div>

 <div className="sm:col-span-2">
 <label className="text-xs font-bold text-slate-700 block mb-1">{isArabic ? "عنوان الموقع بالعربية:" : "Location Text (AR):"}</label>
 <input
 type="text"
 value={contact.locationAr}
 onChange={e => setContact({ ...contact, locationAr: e.target.value })}
 className="w-full border border-slate-200 rounded-xl p-2.5 text-xs"
 />
 </div>
 </div>

 <div className="flex justify-end pt-2">
 <button type="submit" className="px-6 py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs rounded-xl shadow-md cursor-pointer">
 {isArabic ? "حفظ التغييرات" : "Save Settings"}
 </button>
 </div>
 </form>
 )}

 {/* --- TAB 6: FAQS --- */}
 {activeTab === "faqs" && (
 <div className="space-y-6">
 <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3">
 <div>
 <h3 className="font-bold text-slate-950 text-sm sm:text-base">
 {isArabic ? "إدارة الأسئلة الشائعة والإجابات" : "Manage FAQs & Answers"}
 </h3>
 <p className="text-xs text-slate-400">
 {isArabic ? "أضف أسئلة جديدة لخدمة زوار الموقع والرد الآلي." : "Manage FAQ knowledge base."}
 </p>
 </div>

 <button
 onClick={() => setShowAddFaq(true)}
 className="py-2 px-4 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-xl transition flex items-center justify-center gap-2 cursor-pointer shadow-sm"
 >
 <PlusCircle className="w-4 h-4" />
 <span>{isArabic ? "إضافة سؤال وجواب جديد" : "Add New FAQ"}</span>
 </button>
 </div>

 {showAddFaq && (
 <form onSubmit={handleAddFaqSubmit} className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-3">
 <h4 className="text-xs font-bold text-slate-900">{isArabic ? "إضافة سؤال جديد" : "Add FAQ"}</h4>
 <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
 <input
 type="text"
 required
 placeholder={isArabic ? "السؤال بالعربية" : "Question (AR)"}
 value={newFaq.qAr}
 onChange={e => setNewFaq({ ...newFaq, qAr: e.target.value })}
 className="bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs"
 />
 <select
 value={newFaq.category}
 onChange={e => setNewFaq({ ...newFaq, category: e.target.value as any })}
 className="bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs"
 >
 <option value="amenities">{isArabic ? "الخدمات والتسهيلات" : "Amenities"}</option>
 <option value="parking">{isArabic ? "المواقف والموقع" : "Parking & Route"}</option>
 <option value="policies">{isArabic ? "السياسات والعربون" : "Policies"}</option>
 </select>
 <textarea
 required
 rows={2}
 placeholder={isArabic ? "الإجابة التفصيلية بالعربية" : "Answer (AR)"}
 value={newFaq.aAr}
 onChange={e => setNewFaq({ ...newFaq, aAr: e.target.value })}
 className="sm:col-span-2 bg-white border border-slate-200 rounded-xl p-2.5 text-xs"
 ></textarea>
 </div>
 <div className="flex justify-end gap-2 pt-2">
 <button type="button" onClick={() => setShowAddFaq(false)} className="px-3 py-1.5 text-xs text-slate-500">{isArabic ? "إلغاء" : "Cancel"}</button>
 <button type="submit" className="px-4 py-1.5 bg-indigo-600 text-white font-bold text-xs rounded-xl">{isArabic ? "حفظ السؤال" : "Save FAQ"}</button>
 </div>
 </form>
 )}

 {/* List of FAQs */}
 <div className="space-y-3">
 {faqs.map((f) => (
 <div key={f.id} className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex justify-between items-start gap-3">
 <div className="space-y-1">
 <span className="text-[9px] font-mono font-bold text-indigo-700 bg-indigo-100 px-1.5 py-0.5 rounded">
 {f.category}
 </span>
 <h5 className="text-xs font-bold text-slate-900">{f.qAr}</h5>
 <p className="text-xs text-slate-600 leading-relaxed">{f.aAr}</p>
 </div>
 <button
 onClick={() => handleDeleteFaq(f.id)}
 className="p-1 text-red-500 hover:bg-red-50 rounded cursor-pointer shrink-0"
 >
 <Trash2 className="w-4 h-4" />
 </button>
 </div>
 ))}
 </div>
 </div>
 )}

 </div>
 </div>
 );
}
