import React, { createContext, useContext, useState, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import { CheckCircle, AlertCircle, Info, AlertTriangle, X } from "lucide-react";

export type ToastType = "success" | "info" | "warning" | "error";

export interface ToastMessage {
 id: string;
 type: ToastType;
 title?: string;
 message: string;
 titleAr?: string;
 messageAr?: string;
 duration?: number;
}

interface ToastContextType {
 showToast: (toast: Omit<ToastMessage, "id">) => void;
 success: (message: string, messageAr?: string, title?: string, titleAr?: string) => void;
 error: (message: string, messageAr?: string, title?: string, titleAr?: string) => void;
 info: (message: string, messageAr?: string, title?: string, titleAr?: string) => void;
 warning: (message: string, messageAr?: string, title?: string, titleAr?: string) => void;
 dismissToast: (id: string) => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export function useToast() {
 const context = useContext(ToastContext);
 if (!context) {
 throw new Error("useToast must be used within a ToastProvider");
 }
 return context;
}

interface ToastProviderProps {
 children: React.ReactNode;
 isArabic: boolean;
}

export function ToastProvider({ children, isArabic }: ToastProviderProps) {
 const [toasts, setToasts] = useState<ToastMessage[]>([]);

 const dismissToast = useCallback((id: string) => {
 setToasts((prev) => prev.filter((t) => t.id !== id));
 }, []);

 const showToast = useCallback((toast: Omit<ToastMessage, "id">) => {
 const id = Math.random().toString(36).substring(2, 9);
 const newToast = { ...toast, id };
 setToasts((prev) => [...prev, newToast]);

 const duration = toast.duration || 4000;
 setTimeout(() => {
 dismissToast(id);
 }, duration);
 }, [dismissToast]);

 const success = useCallback((message: string, messageAr?: string, title?: string, titleAr?: string) => {
 showToast({ type: "success", message, messageAr, title, titleAr });
 }, [showToast]);

 const error = useCallback((message: string, messageAr?: string, title?: string, titleAr?: string) => {
 showToast({ type: "error", message, messageAr, title, titleAr });
 }, [showToast]);

 const info = useCallback((message: string, messageAr?: string, title?: string, titleAr?: string) => {
 showToast({ type: "info", message, messageAr, title, titleAr });
 }, [showToast]);

 const warning = useCallback((message: string, messageAr?: string, title?: string, titleAr?: string) => {
 showToast({ type: "warning", message, messageAr, title, titleAr });
 }, [showToast]);

 return (
 <ToastContext.Provider value={{ showToast, success, error, info, warning, dismissToast }}>
 {children}
 
 {/* Toast container */}
 <div 
 id="toast-container"
 className="fixed bottom-6 z-50 flex flex-col gap-2 max-w-sm w-full px-4"
 style={{
 right: isArabic ? "auto" : "1.5rem",
 left: isArabic ? "1.5rem" : "auto",
 direction: isArabic ? "rtl" : "ltr"
 }}
 >
 <AnimatePresence>
 {toasts.map((toast) => {
 const displayTitle = isArabic ? (toast.titleAr || toast.title) : (toast.title || toast.titleAr);
 const displayMessage = isArabic ? (toast.messageAr || toast.message) : (toast.message || toast.messageAr);
 
 // Icon color and background styling
 let icon = <Info className="w-5 h-5 text-blue-500" />;
 let bgColor = "bg-white border-slate-200/80 shadow-slate-100";
 let accentBar = "bg-blue-500";
 
 if (toast.type === "success") {
 icon = <CheckCircle className="w-5 h-5 text-emerald-500" />;
 bgColor = "bg-white border-emerald-100 shadow-emerald-50";
 accentBar = "bg-emerald-500";
 } else if (toast.type === "error") {
 icon = <AlertCircle className="w-5 h-5 text-rose-500" />;
 bgColor = "bg-white border-rose-100 shadow-rose-50";
 accentBar = "bg-rose-500";
 } else if (toast.type === "warning") {
 icon = <AlertTriangle className="w-5 h-5 text-amber-500" />;
 bgColor = "bg-white border-amber-100 shadow-amber-50";
 accentBar = "bg-amber-500";
 }

 return (
 <motion.div
 key={toast.id}
 layout
 initial={{ opacity: 0, y: 30, scale: 0.9 }}
 animate={{ opacity: 1, y: 0, scale: 1 }}
 exit={{ opacity: 0, scale: 0.8, y: -20, transition: { duration: 0.2 } }}
 className={`relative flex items-start gap-3 p-4 rounded-xl border ${bgColor} shadow-lg pointer-events-auto overflow-hidden group`}
 >
 {/* Accent line on side */}
 <div className={`absolute top-0 bottom-0 w-1.5 ${accentBar} ${isArabic ? "right-0" : "left-0"}`} />
 
 {/* Left/Right margin for accent bar */}
 <div className={`flex gap-3 ${isArabic ? "pr-2" : "pl-2"} w-full`}>
 <div className="shrink-0 mt-0.5">{icon}</div>
 <div className="flex-1 space-y-0.5">
 {displayTitle && (
 <h5 className="font-bold text-xs text-slate-800 leading-tight">
 {displayTitle}
 </h5>
 )}
 <p className="text-xs text-slate-600 leading-normal">
 {displayMessage}
 </p>
 </div>
 <button
 onClick={() => dismissToast(toast.id)}
 className="shrink-0 text-slate-400 hover:text-slate-600 p-0.5 rounded-lg transition"
 >
 <X className="w-3.5 h-3.5" />
 </button>
 </div>
 </motion.div>
 );
 })}
 </AnimatePresence>
 </div>
 </ToastContext.Provider>
 );
}
