export default function manifest() {
  return {
    name: "Seth Riley",
    short_name: "Seth Riley",
    description:
      "Seth Riley is Director of Data Engineering & AI Solutions. He builds reliable data platforms and is open to SRE and platform roles in Austin or Bastrop.",
    start_url: "/",
    display: "browser",
    background_color: "#fafafa",
    theme_color: "#fafafa",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icons/icon-512-maskable.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
