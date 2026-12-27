import React, { useState, useRef, useEffect } from "react";
import { ZoomIn, ZoomOut, RotateCcw, Move, Sparkles } from "lucide-react";
import { motion } from "motion/react";
import { getImageSrcSet } from "../utils/imageUtils";

interface ZoomableImageProps {
  src: string;
  alt: string;
  isArabic: boolean;
}

export default function ZoomableImage({ src, alt, isArabic }: ZoomableImageProps) {
  const [scale, setScale] = useState<number>(1);
  const [position, setPosition] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const dragStartRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);
  const clickStartRef = useRef<{ x: number; y: number; time: number }>({ x: 0, y: 0, time: 0 });

  // Reset zoom and pan whenever src changes
  useEffect(() => {
    setScale(1);
    setPosition({ x: 0, y: 0 });
    setIsDragging(false);
  }, [src]);

  // Handle Zoom In
  const handleZoomIn = () => {
    setScale((prev) => Math.min(prev + 0.5, 5));
  };

  // Handle Zoom Out
  const handleZoomOut = () => {
    setScale((prev) => {
      const next = Math.max(prev - 0.5, 1);
      if (next === 1) {
        setPosition({ x: 0, y: 0 });
      }
      return next;
    });
  };

  // Handle Reset Zoom & Pan
  const handleReset = () => {
    setScale(1);
    setPosition({ x: 0, y: 0 });
    setIsDragging(false);
  };

  // Handle Mouse Wheel Zoom
  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    e.preventDefault();
    const zoomIntensity = 0.15;
    setScale((prev) => {
      const direction = e.deltaY < 0 ? 1 : -1;
      const next = Math.min(Math.max(prev + direction * zoomIntensity, 1), 5);
      if (next === 1) {
        setPosition({ x: 0, y: 0 });
      }
      return next;
    });
  };

  // Start dragging / click tracking
  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    clickStartRef.current = { x: e.clientX, y: e.clientY, time: Date.now() };
    if (scale <= 1) return;
    e.preventDefault();
    setIsDragging(true);
    dragStartRef.current = {
      x: e.clientX - position.x,
      y: e.clientY - position.y,
    };
  };

  // Dragging / Panning
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging || scale <= 1) return;
    e.preventDefault();

    const newX = e.clientX - dragStartRef.current.x;
    const newY = e.clientY - dragStartRef.current.y;

    const maxOffset = (scale - 1) * 250;
    const boundedX = Math.min(Math.max(newX, -maxOffset), maxOffset);
    const boundedY = Math.min(Math.max(newY, -maxOffset), maxOffset);

    setPosition({ x: boundedX, y: boundedY });
  };

  // Stop dragging or detect simple click-to-zoom
  const handleMouseUp = (e: React.MouseEvent<HTMLDivElement>) => {
    const dist = Math.hypot(e.clientX - clickStartRef.current.x, e.clientY - clickStartRef.current.y);
    const duration = Date.now() - clickStartRef.current.time;

    // If user clicked without dragging (short click distance & duration)
    if (dist < 8 && duration < 300) {
      if (scale === 1) {
        setScale(2.5);
      } else {
        setScale(1);
        setPosition({ x: 0, y: 0 });
      }
    }

    setIsDragging(false);
  };

  // Touch support for mobile devices
  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length === 1) {
      const touch = e.touches[0];
      clickStartRef.current = { x: touch.clientX, y: touch.clientY, time: Date.now() };
      if (scale > 1) {
        setIsDragging(true);
        dragStartRef.current = {
          x: touch.clientX - position.x,
          y: touch.clientY - position.y,
        };
      }
    }
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (isDragging && scale > 1 && e.touches.length === 1) {
      const touch = e.touches[0];
      const newX = touch.clientX - dragStartRef.current.x;
      const newY = touch.clientY - dragStartRef.current.y;
      const maxOffset = (scale - 1) * 250;
      setPosition({
        x: Math.min(Math.max(newX, -maxOffset), maxOffset),
        y: Math.min(Math.max(newY, -maxOffset), maxOffset),
      });
    }
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.changedTouches.length === 1) {
      const touch = e.changedTouches[0];
      const dist = Math.hypot(touch.clientX - clickStartRef.current.x, touch.clientY - clickStartRef.current.y);
      const duration = Date.now() - clickStartRef.current.time;

      if (dist < 10 && duration < 300) {
        if (scale === 1) {
          setScale(2.5);
        } else {
          setScale(1);
          setPosition({ x: 0, y: 0 });
        }
      }
    }
    setIsDragging(false);
  };

  return (
    <div
      className="w-full h-full relative overflow-hidden flex items-center justify-center select-none bg-slate-950/80 rounded-2xl"
      ref={containerRef}
      onWheel={handleWheel}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={() => setIsDragging(false)}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      {/* Zoomed State Indicator Badge */}
      <div className="absolute top-3 left-3 z-30 flex items-center gap-1.5 px-3 py-1 bg-slate-900/90 backdrop-blur border border-slate-700/80 rounded-full text-[10px] font-mono text-amber-300 font-black shadow-xl">
        <Sparkles className="w-3 h-3 text-amber-400 animate-pulse" />
        <span>ZOOM: {Math.round(scale * 100)}%</span>
      </div>

      {/* Floating Dark Control Bar for Precise Zooming */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2 px-3.5 py-2 bg-slate-900/90 backdrop-blur-md border border-slate-700/80 rounded-2xl shadow-2xl">
        <button
          onClick={(e) => { e.stopPropagation(); handleZoomIn(); }}
          disabled={scale >= 5}
          className="p-1.5 text-slate-300 hover:text-white hover:bg-slate-800 disabled:opacity-30 disabled:hover:bg-transparent rounded-xl transition cursor-pointer"
          title={isArabic ? "تكبير الصورة (+)" : "Zoom In (+)"}
        >
          <ZoomIn className="w-4 h-4 text-amber-400" />
        </button>

        <span className="text-[10px] font-bold font-mono text-amber-300 w-12 text-center border-x border-slate-700/80">
          {scale.toFixed(1)}x
        </span>

        <button
          onClick={(e) => { e.stopPropagation(); handleZoomOut(); }}
          disabled={scale <= 1}
          className="p-1.5 text-slate-300 hover:text-white hover:bg-slate-800 disabled:opacity-30 disabled:hover:bg-transparent rounded-xl transition cursor-pointer"
          title={isArabic ? "تصغير الصورة (-)" : "Zoom Out (-)"}
        >
          <ZoomOut className="w-4 h-4 text-amber-400" />
        </button>

        {scale > 1 && (
          <button
            onClick={(e) => { e.stopPropagation(); handleReset(); }}
            className="p-1.5 text-blue-400 hover:text-blue-300 hover:bg-blue-900/40 rounded-xl transition cursor-pointer border-l border-slate-700/80 pl-2 ml-0.5"
            title={isArabic ? "إعادة تعيين الأبعاد" : "Reset Zoom"}
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Helper Floating Hint */}
      <div className="absolute top-3 right-3 z-30 px-3 py-1 bg-slate-900/90 backdrop-blur-md rounded-full border border-slate-700/80 text-[10px] text-slate-300 flex items-center gap-1.5 shadow-lg">
        {scale > 1 ? (
          <>
            <Move className="w-3 h-3 text-amber-400" />
            <span>{isArabic ? "اسحب للتنقل في التفاصيل" : "Drag to pan detail view"}</span>
          </>
        ) : (
          <>
            <ZoomIn className="w-3 h-3 text-amber-400" />
            <span>{isArabic ? "انقر على الصورة للتكبير HD" : "Click image to zoom HD"}</span>
          </>
        )}
      </div>

      {/* Interactive Main Image Container */}
      <div
        className="w-full h-full flex items-center justify-center transition-transform duration-150 ease-out p-2"
        style={{
          transform: `translate3d(${position.x}px, ${position.y}px, 0px) scale3d(${scale}, ${scale}, 1)`,
          cursor: scale <= 1 ? "zoom-in" : isDragging ? "grabbing" : "grab",
        }}
      >
        <motion.img
          key={src}
          src={src}
          srcSet={getImageSrcSet(src)}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 1200px"
          loading="lazy"
          decoding="async"
          alt={alt}
          referrerPolicy="no-referrer"
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="max-w-full max-h-full object-contain pointer-events-none rounded-xl shadow-2xl border border-slate-800/80"
        />
      </div>
    </div>
  );
}
