import React from "react";
import { getImageSrcSet } from "../utils/imageUtils";

interface SapphireLogoProps {
 className?: string;
 size?: number;
 glow?: boolean;
}

export default function SapphireLogo({ className = "", size = 44, glow = true }: SapphireLogoProps) {
 const logoUrl = "https://lh3.googleusercontent.com/d/1a1xlzySf8wnkcg0oilqq43hSWBKZoCNA";

 return (
 <div className={`relative flex items-center justify-center shrink-0 ${className}`} style={{ width: size, height: size }}>
 {/* Soft Ambient Sapphire & Gold Glow */}
 {glow && (
 <span className="absolute inset-0 bg-gradient-to-tr from-amber-500/20 via-blue-500/20 to-amber-400/20 rounded-full blur-md animate-pulse"></span>
 )}
 
 {/* Custom User Brand Logo Image */}
 <img
 src={logoUrl}
 srcSet={getImageSrcSet(logoUrl)}
 sizes={`${size}px`}
 loading="lazy"
 decoding="async"
 alt="قاعة الياقوت - Al Yaqout Logo"
 referrerPolicy="no-referrer"
 className="w-full h-full object-contain relative z-10 drop-shadow-md hover:scale-105 transition-transform duration-300 ease-out rounded-xl"
 onError={(e) => {
 // Fallback if image load fails
 const target = e.target as HTMLImageElement;
 target.src = "https://lh3.googleusercontent.com/d/1a1xlzySf8wnkcg0oilqq43hSWBKZoCNA";
 }}
 />
 </div>
 );
}
