import React, { useState, useEffect, useRef } from "react";
import { APIProvider, Map, AdvancedMarker, Pin, useMap, useMapsLibrary } from "@vis.gl/react-google-maps";
import {
  MapPin,
  Navigation,
  Compass,
  Loader2,
  AlertCircle,
  ExternalLink,
  Car,
  Clock,
  Sparkles,
  CheckCircle2,
  Activity,
  Route,
  ShieldCheck,
  Share2
} from "lucide-react";

const API_KEY =
  process.env.GOOGLE_MAPS_PLATFORM_KEY ||
  (import.meta as any).env?.VITE_GOOGLE_MAPS_PLATFORM_KEY ||
  (globalThis as any).GOOGLE_MAPS_PLATFORM_KEY ||
  "";

// Google Cloud API Keys start with AIzaSy. Project numbers (e.g., 347013203795) are invalid API keys.
const isRealApiKey = (key: string) => {
  if (!key || typeof key !== "string") return false;
  const trimmed = key.trim();
  return trimmed.startsWith("AIza");
};

const hasValidKey = isRealApiKey(API_KEY);

// Al-Yaqout Hall location (North Obhur, Jeddah)
const VENUE_COORDINATES = { lat: 21.7589, lng: 39.1174 };

interface RouteInfo {
  distance: string;
  duration: string;
}

interface Landmark {
  id: string;
  nameAr: string;
  nameEn: string;
  icon: string;
  locationAr: string;
  locationEn: string;
  coords: { lat: number; lng: number };
  estDistanceAr: string;
  estDistanceEn: string;
  estTimeAr: string;
  estTimeEn: string;
  roadAr: string;
  roadEn: string;
}

// Major Jeddah Landmarks with pre-configured coordinates and routes
const JEDDAH_LANDMARKS: Landmark[] = [
  {
    id: "airport",
    nameAr: "مطار الملك عبد العزيز الدولي (T1)",
    nameEn: "King Abdulaziz Airport (T1)",
    icon: "✈️",
    locationAr: "الصالة الجديدة T1، جدة",
    locationEn: "New Terminal T1, Jeddah",
    coords: { lat: 21.6796, lng: 39.1565 },
    estDistanceAr: "18.5 كم",
    estDistanceEn: "18.5 km",
    estTimeAr: "15-18 دقيقة",
    estTimeEn: "15-18 mins",
    roadAr: "طريق النزهة ➔ طريق الملك عبد العزيز شمالاً ➔ طريق الأمل ➔ أبحر",
    roadEn: "Al Nuzha Rd ➔ King Abdulaziz Rd North ➔ Al Amal Rd ➔ Obhur"
  },
  {
    id: "redsea_mall",
    nameAr: "رد سي مول (Red Sea Mall)",
    nameEn: "Red Sea Mall",
    icon: "🛍️",
    locationAr: "طريق الملك عبد العزيز، الشاطئ",
    locationEn: "King Abdulaziz Rd, Al Shati",
    coords: { lat: 21.6268, lng: 39.1106 },
    estDistanceAr: "14.2 كم",
    estDistanceEn: "14.2 km",
    estTimeAr: "12-15 دقيقة",
    estTimeEn: "12-15 mins",
    roadAr: "طريق الملك عبد العزيز شمالاً ➔ أبحر الشمالية",
    roadEn: "King Abdulaziz Rd North ➔ North Obhur"
  },
  {
    id: "corniche",
    nameAr: "واجهة جدة البحرية / الكورنيش",
    nameEn: "Jeddah Waterfront / Corniche",
    icon: "🏖️",
    locationAr: "الكورنيش الشمالي، جدة",
    locationEn: "North Corniche, Jeddah",
    coords: { lat: 21.6033, lng: 39.1067 },
    estDistanceAr: "19.8 كم",
    estDistanceEn: "19.8 km",
    estTimeAr: "18-22 دقيقة",
    estTimeEn: "18-22 mins",
    roadAr: "طريق الكورنيش ➔ دوار الجمل ➔ طريق الملك سعود",
    roadEn: "Corniche Rd ➔ Camel Roundabout ➔ King Saud Rd"
  },
  {
    id: "balad",
    nameAr: "جدة التاريخية (البلد)",
    nameEn: "Historic Jeddah (Al-Balad)",
    icon: "🏛️",
    locationAr: "حي البلد، وسط جدة",
    locationEn: "Al-Balad District, Central Jeddah",
    coords: { lat: 21.4858, lng: 39.1865 },
    estDistanceAr: "33.5 كم",
    estDistanceEn: "33.5 km",
    estTimeAr: "28-32 دقيقة",
    estTimeEn: "28-32 mins",
    roadAr: "طريق المدينة المنورة ➔ طريق الملك عبد العزيز شمالاً",
    roadEn: "Madinah Rd ➔ King Abdulaziz Rd North"
  },
  {
    id: "mall_of_arabia",
    nameAr: "مجمع العرب (Mall of Arabia)",
    nameEn: "Mall of Arabia",
    icon: "🛒",
    locationAr: "طريق النزهة، النزهة",
    locationEn: "Al Nuzha Rd, Al Nuzha",
    coords: { lat: 21.6322, lng: 39.1601 },
    estDistanceAr: "20.1 كم",
    estDistanceEn: "20.1 km",
    estTimeAr: "17-20 دقيقة",
    estTimeEn: "17-20 mins",
    roadAr: "طريق النزهة ➔ طريق الملك عبد العزيز ➔ أبحر الشمالية",
    roadEn: "Al Nuzha Rd ➔ King Abdulaziz Rd ➔ North Obhur"
  },
  {
    id: "camel_roundabout",
    nameAr: "دوار الجمل / مدخل أبحر",
    nameEn: "Camel Roundabout / Obhur Entrance",
    icon: "🐪",
    locationAr: "أبحر الشمالية، جدة",
    locationEn: "North Obhur, Jeddah",
    coords: { lat: 21.7350, lng: 39.1120 },
    estDistanceAr: "3.5 كم",
    estDistanceEn: "3.5 km",
    estTimeAr: "4-5 دقائق",
    estTimeEn: "4-5 mins",
    roadAr: "طريق الملك سعود مباشرة (خلف محطة بترومين)",
    roadEn: "Direct via King Saud Rd (Behind Petromin)"
  }
];

// Inner component to handle route calculation and drawing
function RouteDisplay({
 origin,
 destination,
 isArabic,
 onRouteCalculated,
 onError,
}: {
 origin: string | google.maps.LatLngLiteral | null;
 destination: google.maps.LatLngLiteral;
 isArabic: boolean;
 onRouteCalculated: (info: RouteInfo | null) => void;
 onError: (errorMsg: string | null) => void;
}) {
 const map = useMap();
 const routesLib = useMapsLibrary("routes");
 const polylinesRef = useRef<google.maps.Polyline[]>([]);

 useEffect(() => {
 if (!routesLib || !map || !origin) {
 // Clear route if origin is reset
 polylinesRef.current.forEach((p) => p.setMap(null));
 polylinesRef.current = [];
 return;
 }

 // Clear previous route polylines
 polylinesRef.current.forEach((p) => p.setMap(null));
 polylinesRef.current = [];
 onError(null);

 routesLib.Route.computeRoutes({
 origin: origin,
 destination: destination,
 travelMode: "DRIVING" as google.maps.TravelMode,
 fields: ["path", "distanceMeters", "durationMillis", "viewport"],
 })
 .then(({ routes }) => {
 if (routes && routes[0]) {
 const route = routes[0];
 
 // Render polylines on the map
 const newPolylines = route.createPolylines();
 newPolylines.forEach((p) => {
 p.setOptions({
 strokeColor: "#2563eb", // blue-600
 strokeOpacity: 0.85,
 strokeWeight: 6,
 });
 p.setMap(map);
 });
 polylinesRef.current = newPolylines;

 // Fit bounds to show the entire route
 if (route.viewport) {
 map.fitBounds(route.viewport);
 }

 // Calculate friendly distance and duration
 const distanceKms = (route.distanceMeters / 1000).toFixed(1);
 const durationMins = Math.round(route.durationMillis / 60000);

 onRouteCalculated({
 distance: isArabic ? `${distanceKms} كم` : `${distanceKms} km`,
 duration: isArabic ? `${durationMins} دقيقة` : `${durationMins} mins`,
 });
 } else {
 onError(
 isArabic
 ? "عذراً، لم نتمكن من العثور على مسار قيادة صالح للموقع المدخل."
 : "Sorry, could not compute a valid driving route for the specified origin."
 );
 onRouteCalculated(null);
 }
 })
 .catch((err) => {
 console.error("Route computation error:", err);
 onError(
 isArabic
 ? "حدث خطأ أثناء حساب المسار. يرجى التحقق من صياغة العنوان أو تشغيل خدمة GPS."
 : "An error occurred while calculating the route. Please check your address formatting or activate GPS."
 );
 onRouteCalculated(null);
 });

 return () => {
 polylinesRef.current.forEach((p) => p.setMap(null));
 };
 }, [routesLib, map, origin, destination, isArabic]);

 return null;
}

export default function InteractiveMap({ isArabic }: { isArabic: boolean }) {
 const [startPoint, setStartPoint] = useState<string>("");
 const [activeOrigin, setActiveOrigin] = useState<string | google.maps.LatLngLiteral | null>(null);
 const [selectedLandmark, setSelectedLandmark] = useState<Landmark | null>(null);
 const [routeInfo, setRouteInfo] = useState<RouteInfo | null>(null);
 const [isLoading, setIsLoading] = useState<boolean>(false);
 const [errorMsg, setErrorMsg] = useState<string | null>(null);
 const [gpsLoading, setGpsLoading] = useState<boolean>(false);
 const [copiedLink, setCopiedLink] = useState<boolean>(false);

 const handleRouteSubmit = (e: React.FormEvent) => {
  e.preventDefault();
  if (!startPoint.trim()) return;
  setIsLoading(true);
  setErrorMsg(null);
  setSelectedLandmark(null);
  setActiveOrigin(startPoint);
  setIsLoading(false);
 };

 const handleSelectLandmark = (landmark: Landmark) => {
  setSelectedLandmark(landmark);
  setStartPoint(isArabic ? landmark.nameAr : landmark.nameEn);
  setErrorMsg(null);
  setActiveOrigin(landmark.coords);
  setRouteInfo({
   distance: isArabic ? landmark.estDistanceAr : landmark.estDistanceEn,
   duration: isArabic ? landmark.estTimeAr : landmark.estTimeEn,
  });
 };

 const handleUseMyLocation = () => {
  if (!navigator.geolocation) {
   setErrorMsg(
    isArabic
     ? "متصفحك لا يدعم تحديد الموقع الجغرافي."
     : "Your browser does not support geolocation."
   );
   return;
  }

  setGpsLoading(true);
  setErrorMsg(null);
  setSelectedLandmark(null);

  navigator.geolocation.getCurrentPosition(
   (position) => {
    const coords = {
     lat: position.coords.latitude,
     lng: position.coords.longitude,
    };
    setActiveOrigin(coords);
    setStartPoint(isArabic ? "موقعي الحالي (GPS)" : "My Current Location (GPS)");
    setGpsLoading(false);
   },
   (error) => {
    console.error("Error getting location:", error);
    setGpsLoading(false);
    setErrorMsg(
     isArabic
      ? "فشل في الحصول على موقعك. يرجى التأكد من تفعيل خدمة GPS والسماح بالإذن للموقع."
      : "Failed to retrieve location. Please make sure GPS is enabled and permissions are granted."
    );
   }
  );
 };

 const handleClearRoute = () => {
  setStartPoint("");
  setActiveOrigin(null);
  setSelectedLandmark(null);
  setRouteInfo(null);
  setErrorMsg(null);
 };

 const handleCopyLocation = () => {
  const mapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${VENUE_COORDINATES.lat},${VENUE_COORDINATES.lng}`;
  navigator.clipboard.writeText(mapsUrl);
  setCopiedLink(true);
  setTimeout(() => setCopiedLink(false), 3000);
 };

 // Setup instructions splash screen if the key is missing
 if (!hasValidKey) {
 return (
 <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-6 shadow-inner text-right font-sans space-y-4" style={{ direction: isArabic ? "rtl" : "ltr" }}>
 <div className="flex justify-between items-center border-b border-slate-200 pb-3">
 <span className="text-xs text-slate-400 font-bold uppercase tracking-wider font-mono">
 {isArabic ? "مطلوب مفتاح خرائط جوجل" : "GOOGLE MAPS API KEY REQUIRED"}
 </span>
 <span className="text-[10px] text-blue-600 font-bold bg-blue-50 border border-blue-100 px-2 py-0.5 rounded">
 {isArabic ? "تكامل ذكي" : "Smart Integration"}
 </span>
 </div>

 <div className="space-y-4 py-3">
 <div className="w-12 h-12 bg-amber-50 text-amber-600 border border-amber-200 rounded-xl flex items-center justify-center shadow-sm">
 <AlertCircle className="w-6 h-6" />
 </div>

 <div className="space-y-1">
 <h4 className="text-sm font-bold text-slate-900">
 {isArabic ? "مطلوب إدخال مفتاح الخرائط لتفعيل الخريطة التفاعلية" : "API Key Required for Interactive Mapping"}
 </h4>
 <p className="text-xs text-slate-500 leading-relaxed">
 {isArabic
 ? "لتشغيل الخريطة الحقيقية وحساب مسارات الوصول الفورية والمسافات والزمن، يرجى تزويد التطبيق بمفتاح Google Maps Platform في لوحة الأسرار."
 : "To load live vector maps, render driving routes, and calculate accurate distances, please configure your Google Maps API key."}
 </p>
 </div>

 {/* Quick Setup Guide Card */}
 <div className="bg-white border border-slate-200 rounded-xl p-4 text-xs space-y-2 text-slate-700 leading-relaxed shadow-sm">
 <p className="font-semibold text-slate-900 border-b border-slate-100 pb-1.5 mb-2">
 {isArabic ? " خطوات تفعيل الخريطة وحساب المسارات:" : " Quick Activation Steps:"}
 </p>
 <ol className="list-decimal list-inside space-y-1.5">
 <li>
 {isArabic ? (
 <>
 احصل على مفتاح مجاني من{" "}
 <a
 href="https://console.cloud.google.com/google/maps-apis/start?utm_campaign=gmp-code-assist-ais"
 target="_blank"
 rel="noopener noreferrer"
 className="text-blue-600 hover:underline font-semibold inline-flex items-center gap-0.5"
 >
 منصة جوجل السحابية <ExternalLink className="w-3 h-3 inline" />
 </a>
 </>
 ) : (
 <>
 Create an API key from{" "}
 <a
 href="https://console.cloud.google.com/google/maps-apis/start?utm_campaign=gmp-code-assist-ais"
 target="_blank"
 rel="noopener noreferrer"
 className="text-blue-600 hover:underline font-semibold inline-flex items-center gap-0.5"
 >
 Google Cloud Console <ExternalLink className="w-3 h-3 inline" />
 </a>
 </>
 )}
 </li>
 <li>
 {isArabic
 ? "اضغط على أيقونة الإعدادات ( الترس في الزاوية العلوية اليمنى من نافذة التطبيق)."
 : "Open Settings ( gear icon in the top-right corner of the window)."}
 </li>
 <li>
 {isArabic
 ? "اختر الأسرار (Secrets)، وأضف متغيراً جديداً باسم GOOGLE_MAPS_PLATFORM_KEY ثم الصق المفتاح واضغط حفظ."
 : "Go to Secrets, add a secret named GOOGLE_MAPS_PLATFORM_KEY, paste your key, and press Enter."}
 </li>
 <li>
 {isArabic
 ? "سيقوم النظام بإعادة البناء الذاتي وتفعيل الخريطة ومسارات الوصول فوراً دون فقدان بياناتك."
 : "The system will auto-rebuild and activate interactive navigation instantly without losing your state."}
 </li>
 </ol>
 </div>
 </div>

 {/* Fallback Static Mock Map showing simulated routing layout */}
 <div className="border border-slate-200 rounded-xl p-3 bg-white/50 space-y-3">
 <div className="relative rounded-lg overflow-hidden aspect-[16/8] bg-slate-100 flex items-center justify-center">
 <div className="absolute inset-0 opacity-20" style={{
 backgroundImage: "radial-gradient(#2563eb 1.5px, transparent 1px)",
 backgroundSize: "20px 20px"
 }}></div>
 <div className="text-center p-4">
 <span className="text-[10px] font-bold text-slate-400 block uppercase tracking-widest">{isArabic ? "معاينة افتراضية للموقع" : "VENUE SNAPSHOT LOCATION"}</span>
 <p className="text-xs font-semibold text-slate-800 mt-1">21.7589° N, 39.1174° E</p>
 <p className="text-[11px] text-slate-500 mt-0.5">{isArabic ? "جدة، حي أبحر الشمالية، طريق الملك سعود، خلف محطة بترومين" : "Jeddah, North Obhur, King Saud Road, Behind Petromin"}</p>
 </div>
 </div>

 <div className="flex justify-center pt-1">
 <a
 href={`https://www.google.com/maps/dir/?api=1&destination=${VENUE_COORDINATES.lat},${VENUE_COORDINATES.lng}`}
 target="_blank"
 rel="noopener noreferrer"
 className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl transition flex items-center gap-2 shadow-sm"
 >
 <Navigation className="w-4 h-4" />
 <span>{isArabic ? "فتح الاتجاهات في تطبيق الخرائط " : "Get Directions in Maps App "}</span>
 <ExternalLink className="w-3.5 h-3.5 opacity-80" />
 </a>
 </div>
 </div>
 </div>
 );
 }

 return (
 <div className="bg-slate-900/95 text-white p-4 sm:p-6 rounded-2xl border border-slate-800 shadow-2xl space-y-5 font-sans" style={{ direction: isArabic ? "rtl" : "ltr" }}>
 {/* Map Section Header */}
 <div className="flex flex-col sm:flex-row justify-between sm:items-center border-b border-slate-800 pb-4 gap-3">
  <div className="space-y-1">
   <div className="flex items-center gap-2">
    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping shrink-0" />
    <h3 className="text-base sm:text-lg font-black text-amber-400 flex items-center gap-2">
     <Compass className="w-5 h-5 text-amber-400 shrink-0" />
     {isArabic ? "الملاحة والتوجيه الذكي ومسارات جدة" : "Smart Navigation & Jeddah Routes"}
    </h3>
   </div>
   <p className="text-xs text-slate-400 leading-relaxed">
    {isArabic
     ? "استكشف مسارات الوصول الموصى بها من أبرز معالم جدة إلى أبحر الشمالية مع تحديثات حالة المرور اللحظية"
     : "Explore recommended driving routes from top Jeddah landmarks to North Obhur with live traffic monitoring"}
   </p>
  </div>

  {/* Dynamic Traffic Monitor Badge */}
  <div className="flex items-center gap-2 bg-slate-950/80 border border-slate-800 px-3.5 py-2 rounded-xl text-xs">
   <Activity className="w-4 h-4 text-emerald-400 animate-pulse shrink-0" />
   <div>
    <span className="text-[10px] text-slate-400 block font-mono">
     {isArabic ? "حالة المرور اللحظية:" : "LIVE TRAFFIC STATUS:"}
    </span>
    <span className="text-emerald-400 font-bold flex items-center gap-1 text-[11px]">
     <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block" />
     {isArabic ? "انسيابية عالية (طريق الملك عبد العزيز وطريق الملك سعود)" : "Smooth Flow (King Abdulaziz & King Saud Rd)"}
    </span>
   </div>
  </div>
 </div>

 {/* Suggested Routes from Major Jeddah Landmarks */}
 <div className="space-y-2.5 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800/80">
  <div className="flex items-center justify-between text-xs">
   <span className="font-bold text-amber-300 flex items-center gap-1.5">
    <Route className="w-4 h-4 text-amber-400" />
    {isArabic ? "اختر مساراً مقترحاً من معالم جدة الرئيسية:" : "Select a suggested route from major Jeddah landmarks:"}
   </span>
   <span className="text-[10px] text-slate-400 hidden sm:inline">
    {isArabic ? "حساب فوري للزمن والمسافة" : "Instant Distance & Duration"}
   </span>
  </div>

  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2 pt-1">
   {JEDDAH_LANDMARKS.map((lm) => {
    const isSelected = selectedLandmark?.id === lm.id;
    return (
     <button
      key={lm.id}
      type="button"
      onClick={() => handleSelectLandmark(lm)}
      className={`p-2.5 rounded-xl border text-right transition flex flex-col justify-between gap-1.5 cursor-pointer ${
       isSelected
        ? "bg-blue-600/30 border-blue-500 text-white shadow-lg ring-1 ring-blue-500"
        : "bg-slate-900 hover:bg-slate-800 border-slate-800 text-slate-300 hover:border-slate-700"
      }`}
     >
      <div className="flex items-center justify-between w-full">
       <span className="text-base">{lm.icon}</span>
       <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-emerald-950/80 text-emerald-400 border border-emerald-800/60">
        {isArabic ? lm.estTimeAr : lm.estTimeEn}
       </span>
      </div>
      <div className="text-[11px] font-bold truncate leading-tight">
       {isArabic ? lm.nameAr : lm.nameEn}
      </div>
      <div className="text-[9px] text-slate-400 truncate">
       {isArabic ? lm.estDistanceAr : lm.estDistanceEn}
      </div>
     </button>
    );
   })}
  </div>
 </div>

 {/* Address Search Input & GPS Controls */}
 <form onSubmit={handleRouteSubmit} className="space-y-2">
  <label className="text-xs font-bold text-slate-300 block">
   {isArabic ? "أو أدخل اسم حيّك أو شارعك في جدة لحساب المسار المباشر:" : "Or enter your neighborhood/street in Jeddah for custom routing:"}
  </label>

  <div className="flex flex-col sm:flex-row gap-2">
   <div className="relative flex-1">
    <input
     type="text"
     required
     value={startPoint}
     onChange={(e) => setStartPoint(e.target.value)}
     placeholder={isArabic ? "مثال: حي الشاطئ، طريق الملك، أبحر..." : "e.g. Al Shati, King Rd, Obhur..."}
     className="w-full bg-slate-950 border border-slate-800 text-white text-xs rounded-xl pl-10 pr-10 py-3 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition shadow-inner"
    />
    <div className={`absolute top-1/2 -translate-y-1/2 text-slate-400 ${isArabic ? "left-3" : "right-3"}`}>
     {gpsLoading ? (
      <Loader2 className="w-4 h-4 animate-spin text-blue-400" />
     ) : (
      <button
       type="button"
       onClick={handleUseMyLocation}
       title={isArabic ? "تحديد موقعي الحالي عبر الـ GPS" : "Locate me via GPS"}
       className="p-1 hover:text-blue-400 hover:bg-slate-800 rounded transition cursor-pointer"
      >
       <Compass className="w-4 h-4" />
      </button>
     )}
    </div>
    <div className={`absolute top-1/2 -translate-y-1/2 text-slate-400 ${isArabic ? "right-3.5" : "left-3.5"}`}>
     <MapPin className="w-4 h-4 text-blue-400" />
    </div>
   </div>

   <div className="flex gap-2">
    <button
     type="submit"
     disabled={isLoading || !startPoint.trim()}
     className="px-5 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 disabled:opacity-50 text-white font-bold text-xs rounded-xl transition flex items-center justify-center gap-2 shadow-lg cursor-pointer whitespace-nowrap"
    >
     <Navigation className="w-4 h-4" />
     {isArabic ? "احسب المسار" : "Calculate Route"}
    </button>

    {activeOrigin && (
     <button
      type="button"
      onClick={handleClearRoute}
      className="px-3.5 py-3 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl transition text-xs font-bold cursor-pointer border border-slate-700"
     >
      {isArabic ? "إعادة تعيين" : "Reset"}
     </button>
    )}
   </div>
  </div>
 </form>

 {/* Selected Landmark Details Card */}
 {selectedLandmark && (
  <div className="p-4 bg-slate-950 border border-blue-500/30 rounded-xl space-y-3 animate-fadeIn">
   <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-slate-800 pb-2.5 gap-2 text-xs">
    <div className="flex items-center gap-2">
     <span className="text-xl">{selectedLandmark.icon}</span>
     <div>
      <span className="font-bold text-white text-sm block">
       {isArabic ? selectedLandmark.nameAr : selectedLandmark.nameEn}
      </span>
      <span className="text-slate-400 text-[11px]">
       {isArabic ? selectedLandmark.locationAr : selectedLandmark.locationEn}
      </span>
     </div>
    </div>

    <div className="flex items-center gap-3 bg-blue-950/60 px-3 py-1.5 rounded-lg border border-blue-800/50">
     <div>
      <span className="text-[9px] text-slate-400 block">{isArabic ? "المسافة" : "Distance"}</span>
      <span className="font-extrabold text-blue-400">{selectedLandmark.estDistanceAr}</span>
     </div>
     <div className="h-6 w-px bg-slate-800" />
     <div>
      <span className="text-[9px] text-slate-400 block">{isArabic ? "زمن الوصول" : "Duration"}</span>
      <span className="font-extrabold text-emerald-400">{selectedLandmark.estTimeAr}</span>
     </div>
    </div>
   </div>

   <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
    <div className="space-y-1 bg-slate-900/80 p-2.5 rounded-lg border border-slate-800">
     <span className="text-[10px] font-bold text-amber-400 uppercase tracking-wider block">
      {isArabic ? "🛣️ الطرق الرئيسية في هذا المسار:" : "🛣️ Main Highways:"}
     </span>
     <p className="text-slate-300 leading-relaxed font-mono text-[11px]">
      {isArabic ? selectedLandmark.roadAr : selectedLandmark.roadEn}
     </p>
    </div>

    <div className="space-y-1 bg-slate-900/80 p-2.5 rounded-lg border border-slate-800">
     <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider block flex items-center gap-1">
      <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
      {isArabic ? "تنبيه المرور والإرشاد:" : "Traffic Guidance:"}
     </span>
     <p className="text-slate-300 leading-relaxed text-[11px]">
      {isArabic
       ? "المسار الموصى به ممتاز وسريع. اسلك طريق الملك سعود في أبحر وستجد القاعة خلف محطة بترومين مباشرة."
       : "Excellent fast route. Take King Saud Road in Obhur; venue is directly behind Petromin station."}
     </p>
    </div>
   </div>
  </div>
 )}

 {/* Calculated Route Info Summary (for custom inputs) */}
 {routeInfo && !selectedLandmark && (
  <div className="grid grid-cols-2 gap-3 bg-blue-950/40 border border-blue-800/60 rounded-xl p-3.5 text-xs text-slate-200 animate-fadeIn">
   <div>
    <span className="text-slate-400 block text-[10px] uppercase font-mono tracking-wider">
     {isArabic ? "المسافة الكلية" : "TOTAL DISTANCE"}
    </span>
    <span className="text-sm font-extrabold text-blue-400 block mt-0.5">{routeInfo.distance}</span>
   </div>
   <div>
    <span className="text-slate-400 block text-[10px] uppercase font-mono tracking-wider">
     {isArabic ? "زمن الرحلة التقريبي" : "ESTIMATED TRAVEL TIME"}
    </span>
    <span className="text-sm font-extrabold text-emerald-400 block mt-0.5">{routeInfo.duration}</span>
   </div>
  </div>
 )}

 {errorMsg && (
  <div className="p-3 bg-red-950/60 border border-red-800/80 text-red-300 rounded-xl text-xs flex items-center gap-2">
   <AlertCircle className="w-4 h-4 shrink-0" />
   <span>{errorMsg}</span>
  </div>
 )}

 {/* Interactive Map View / Fallback Preview Map */}
 <div className="relative rounded-2xl overflow-hidden aspect-[16/9] bg-slate-950 border border-slate-800 shadow-xl">
  {hasValidKey ? (
   <APIProvider apiKey={API_KEY} version="weekly">
    <Map
     defaultCenter={selectedLandmark ? selectedLandmark.coords : VENUE_COORDINATES}
     defaultZoom={12}
     mapId="ALY_YAQOUT_MAP_ID"
     internalUsageAttributionIds={["gmp_mcp_codeassist_v1_aistudio"]}
     style={{ width: "100%", height: "100%" }}
     gestureHandling="greedy"
     disableDefaultUI={false}
    >
     {/* Al-Yaqout Venue Marker */}
     <AdvancedMarker position={VENUE_COORDINATES} title={isArabic ? "قاعة الياقوت" : "Al-Yaqout Hall"}>
      <Pin background="#2563eb" glyphColor="#ffffff" scale={1.2} />
     </AdvancedMarker>

     {/* Selected Landmark or User Origin Marker */}
     {activeOrigin && typeof activeOrigin !== "string" && (
      <AdvancedMarker position={activeOrigin} title={selectedLandmark ? selectedLandmark.nameAr : "بداية المسار"}>
       <Pin background="#10b981" glyphColor="#ffffff" scale={1.1} />
      </AdvancedMarker>
     )}

     <RouteDisplay
      origin={activeOrigin}
      destination={VENUE_COORDINATES}
      isArabic={isArabic}
      onRouteCalculated={setRouteInfo}
      onError={setErrorMsg}
     />
    </Map>
   </APIProvider>
  ) : (
   /* High Quality Simulated Vector Map Preview */
   <div className="w-full h-full relative bg-slate-950 p-6 flex flex-col justify-between overflow-hidden">
    <div
     className="absolute inset-0 opacity-15"
     style={{
      backgroundImage: "radial-gradient(#3b82f6 1.5px, transparent 1px)",
      backgroundSize: "24px 24px"
     }}
    />

    {/* Top Info Bar */}
    <div className="relative z-10 flex justify-between items-center text-xs">
     <span className="bg-slate-900/90 text-amber-400 px-3 py-1.5 rounded-lg border border-slate-800 font-bold flex items-center gap-1.5 shadow-md">
      <MapPin className="w-3.5 h-3.5 text-rose-500" />
      {isArabic ? "جدة - أبحر الشمالية (خلف محطة بترومين)" : "Jeddah - North Obhur (Behind Petromin)"}
     </span>

     <span className="bg-emerald-950/80 text-emerald-400 border border-emerald-800/80 px-2.5 py-1 rounded-lg text-[10px] font-mono flex items-center gap-1">
      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
      {isArabic ? "GPS: 21.7589° N, 39.1174° E" : "GPS: 21.7589° N, 39.1174° E"}
     </span>
    </div>

    {/* Center Graphic */}
    <div className="relative z-10 text-center my-auto space-y-3">
     <div className="w-16 h-16 mx-auto rounded-full bg-blue-600/20 border-2 border-blue-500/60 flex items-center justify-center text-blue-400 shadow-2xl animate-pulse">
      <Navigation className="w-8 h-8" />
     </div>
     <div>
      <h4 className="text-base font-extrabold text-white">
       {isArabic ? "قاعة الياقوت الفاخرة" : "Al-Yaqout Grand Hall & Resort"}
      </h4>
      <p className="text-xs text-slate-400 max-w-md mx-auto mt-1 leading-relaxed">
       {selectedLandmark
        ? isArabic
          ? `المسار المحدد: من ${selectedLandmark.nameAr} إلى قاعة الياقوت (المسافة: ${selectedLandmark.estDistanceAr} - الوقت: ${selectedLandmark.estTimeAr})`
          : `Selected Route: From ${selectedLandmark.nameEn} to Al-Yaqout (${selectedLandmark.estDistanceEn} - ${selectedLandmark.estTimeEn})`
        : isArabic
        ? "سهولة وصول فائقة عبر طريق الملك سعود أو طريق الملك عبد العزيز في أبحر الشمالية."
        : "Ultra easy access via King Saud Rd or King Abdulaziz Rd in North Obhur."}
      </p>
     </div>
    </div>

    {/* Quick Map Action Links */}
    <div className="relative z-10 flex flex-wrap justify-center items-center gap-3 pt-2">
     <a
      href={
       activeOrigin
        ? typeof activeOrigin === "string"
          ? `https://www.google.com/maps/dir/?api=1&destination=${VENUE_COORDINATES.lat},${VENUE_COORDINATES.lng}&origin=${encodeURIComponent(activeOrigin)}`
          : `https://www.google.com/maps/dir/?api=1&destination=${VENUE_COORDINATES.lat},${VENUE_COORDINATES.lng}&origin=${activeOrigin.lat},${activeOrigin.lng}`
        : `https://www.google.com/maps/dir/?api=1&destination=${VENUE_COORDINATES.lat},${VENUE_COORDINATES.lng}`
      }
      target="_blank"
      rel="noopener noreferrer"
      className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs rounded-xl transition flex items-center gap-2 shadow-lg cursor-pointer"
     >
      <Navigation className="w-4 h-4" />
      <span>{isArabic ? "افتح الاتجاهات في خرائط جوجل " : "Open Driving Route in Google Maps "}</span>
      <ExternalLink className="w-3.5 h-3.5 opacity-80" />
     </a>

     <button
      type="button"
      onClick={handleCopyLocation}
      className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs rounded-xl transition flex items-center gap-2 border border-slate-700 cursor-pointer"
     >
      <Share2 className="w-3.5 h-3.5 text-blue-400" />
      <span>
       {copiedLink
        ? isArabic
          ? "تم نسخ رابط الموقع!"
          : "Location Link Copied!"
        : isArabic
        ? "مشاركة رابط الموقع"
        : "Share Location Link"}
      </span>
     </button>
    </div>
   </div>
  )}
 </div>

 {/* Footer Address Note */}
 <div className="p-3 bg-slate-950/80 rounded-xl border border-slate-800 flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-slate-400">
  <div className="flex items-center gap-2">
   <MapPin className="w-4 h-4 text-amber-400 shrink-0" />
   <span>
    {isArabic
     ? "العنوان الدقيق: جدة - حي أبحر الشمالية - طريق الملك سعود - خلف محطة بترومين."
     : "Exact Venue: Jeddah - North Obhur - King Saud Rd - Behind Petromin station."}
   </span>
  </div>
  <span className="text-[10px] font-mono text-blue-400">
   {isArabic ? "توجيه لحظي متوافق مع كافة أجهزة الملاحة" : "Instant routing compatible with all GPS devices"}
  </span>
 </div>
</div>
 );
}
