'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';

export default function AssetMedia({ src, alt = '', className = '', fallback = null, type = 'image', width = 88, height = 88 }) {
  const [available, setAvailable] = useState(false);

  useEffect(() => {
    let cancelled = false;
    if (!src) return undefined;
    fetch(src, { method: 'HEAD' })
      .then((response) => {
        if (!cancelled) setAvailable(response.ok);
      })
      .catch(() => {
        if (!cancelled) setAvailable(false);
      });
    return () => {
      cancelled = true;
    };
  }, [src]);

  if (!src || !available) return fallback;

  if (type === 'video') {
    return (
      <video className={className} src={src} muted loop playsInline autoPlay onError={() => setAvailable(false)} />
    );
  }

  return <Image className={className} src={src} alt={alt} width={width} height={height} />;
}
