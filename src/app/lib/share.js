export const shareCopy = {
  title: "Seth Riley | Director of Data Engineering & AI Solutions",
  text: "Seth Riley builds reliable data platforms and is open to SRE and platform work in Austin or Bastrop.",
};

export function lookUrl(look) {
  const url = new URL("https://seth-riley.com/");
  if (look && look !== "clean") url.searchParams.set("theme", look);
  return url.toString();
}

export function ogImage(look) {
  if (look === "cinematic") return "https://seth-riley.com/og-cinematic.jpg";
  if (look === "console") return "https://seth-riley.com/og-console.jpg";
  return "https://seth-riley.com/og.jpg";
}
