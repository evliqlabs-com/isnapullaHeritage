"use client";

import Image, { ImageProps } from "next/image";

/**
 * Safely renders local static assets, /uploads/* files, Unsplash URLs,
 * and arbitrary admin-provided image URLs or data URLs without domain errors.
 */
export default function SmartImage({ src, alt, ...props }: ImageProps) {
  const s = typeof src === "string" ? src : "";
  const needsUnoptimized =
    s.startsWith("data:") ||
    s.startsWith("blob:") ||
    s.startsWith("/uploads/") ||
    s.startsWith("/api/uploads/") ||
    (!s.startsWith("/") && !s.includes("images.unsplash.com"));

  return <Image src={src} alt={alt} unoptimized={needsUnoptimized} {...props} />;
}
