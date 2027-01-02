'use client';

export function OptionalImage({ src, available, alt, width, height, className, fallback }) {
  if (!available || !src) return fallback ?? null;

  return (
    // Optional drop-in assets live in /public/assets and may be absent.
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt={alt} width={width} height={height} className={className} />
  );
}

export function OptionalVideo({ src, available, poster, className, fallback }) {
  if (!available || !src) return fallback ?? null;

  return (
    <video className={className} src={src} poster={poster} muted loop playsInline autoPlay />
  );
}
