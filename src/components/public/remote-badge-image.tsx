"use client";

import { useEffect, useRef, useState } from "react";

/**
 * A third-party badge image that removes itself if it fails to load.
 *
 * Verification badges have to be served from the issuer's own URL, and their
 * CDN sits behind a bot check that can refuse the request. Without this the
 * visitor would see a broken-image box with alt text spilling out of it; with
 * it the card simply shows its caption. The check on mount covers an image that
 * failed before React hydrated, when `onError` has already been missed.
 */
export default function RemoteBadgeImage({ src, alt, className }: { src: string; alt: string; className?: string }) {
  const ref = useRef<HTMLImageElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const img = ref.current;
    if (img && img.complete && img.naturalWidth === 0) setFailed(true);
  }, []);

  if (failed) return null;
  return (
    // eslint-disable-next-line @next/next/no-img-element -- the issuer's verifier looks for this exact image URL
    <img ref={ref} src={src} alt={alt} loading="lazy" decoding="async" onError={() => setFailed(true)} className={className} />
  );
}
