import Image from 'next/image';
import headshot from '@/app/assets/headshot.png';
import { assetSlots } from '@/app/data';
import { publicAssetExists } from '@/app/lib/publicAssets';

const alt = 'Headshot of Seth Riley, Data and Platform Engineer focused on site reliability';

export default function PortraitPhoto() {
  const custom = publicAssetExists(assetSlots.headshot.src);

  if (custom) {
    return (
      <Image
        src={assetSlots.headshot.src}
        alt={alt}
        width={420}
        height={420}
        sizes="(max-width: 899px) 280px, 380px"
        priority
        className="portrait-image"
      />
    );
  }

  return (
    <Image
      src={headshot}
      alt={alt}
      width={420}
      height={420}
      sizes="(max-width: 899px) 280px, 380px"
      priority
      className="portrait-image"
    />
  );
}
