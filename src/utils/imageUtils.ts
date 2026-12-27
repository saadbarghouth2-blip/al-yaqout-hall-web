/**
 * Utility functions for optimized image loading with srcset, sizes, and lazy loading.
 */

// Generates responsive srcset for CDN-hosted images (Google Drive, Unsplash)
export function getImageSrcSet(src: string): string | undefined {
 if (!src || typeof src !== "string") return undefined;

 // Google Drive CDN URLs: https://lh3.googleusercontent.com/d/{FILE_ID}
 if (src.includes("lh3.googleusercontent.com")) {
 const baseUrl = src.split("=")[0];
 return `${baseUrl}=w400 400w, ${baseUrl}=w800 800w, ${baseUrl}=w1200 1200w, ${baseUrl}=w1600 1600w`;
 }

 // Unsplash CDN URLs
 if (src.includes("images.unsplash.com")) {
 const baseUrl = src.split("&w=")[0].split("?w=")[0];
 const separator = baseUrl.includes("?") ? "&" : "?";
 return `${baseUrl}${separator}w=400 400w, ${baseUrl}${separator}w=800 800w, ${baseUrl}${separator}w=1200 1200w, ${baseUrl}${separator}w=1600 1600w`;
 }

 return undefined;
}

export function getVideoStreamUrl(driveId: string): string {
  if (!driveId) return "";
  return `https://drive.usercontent.google.com/download?id=${driveId}&export=download`;
}

export function getOptimizedImageProps(
 src: string,
 options: {
 sizes?: string;
 loading?: "lazy" | "eager";
 decoding?: "async" | "sync" | "auto";
 } = {}
) {
 const {
 sizes = "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 1200px",
 loading = "lazy",
 decoding = "async",
 } = options;

 const srcSet = getImageSrcSet(src);

 return {
 src,
 srcSet,
 sizes: srcSet ? sizes : undefined,
 loading,
 decoding,
 referrerPolicy: "no-referrer" as const,
 };
}
