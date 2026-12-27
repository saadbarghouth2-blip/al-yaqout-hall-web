export interface ServiceOffer {
 id: number;
 name: string;
 nameAr: string;
 tagline: string;
 priceMidWeek: number;
 priceWeekend: number;
 features: string[];
 featuresAr: string[];
 buffetLength?: number; // in meters
 cakeTiers?: number;
 hasSweetsAndSavory: boolean;
 hasJuices: boolean;
}

export interface ChatMessage {
 id: string;
 role: "user" | "assistant";
 content: string;
 timestamp: Date;
}

export interface ReservationQuote {
 customerName: string;
 phone: string;
 eventDate: string;
 dayOfWeek: "midweek" | "weekend";
 selectedPackageId: number;
 guestCount: number;
 customBuffetItems: string[];
 totalPrice: number;
 notes?: string;
}

export interface BuffetItem {
 id: string;
 name: string;
 nameAr: string;
 category: "grills" | "mains" | "appetizers" | "desserts" | "beverages";
 description?: string;
 descriptionAr?: string;
 image?: string;
 subCategory?: string;
}

export interface SeatingTable {
 id: number;
 x: number; // percentage of planner width 0-100
 y: number; // percentage of planner height 0-100
 seats: number;
 label: string;
 type: "round" | "square" | "couch" | "kousha" | "buffet" | "entrance" | "aisle";
}

export interface GalleryItem {
 id: number;
 title: string;
 titleEn: string;
 image: string;
 category: string;
 driveId?: string;
 link?: string;
 videoEmbedUrl?: string;
 isVideo?: boolean;
 hasTextDetails?: boolean;
}

