import type { StaticImageData } from "next/image";

// Photos fill the screen height on desktop and the screen width below 900px.
export function imageSizes(img: StaticImageData) {
  const desktopWidth = Math.round((img.width / img.height) * 100);
  return `(max-width: 900px) 100vw, ${desktopWidth}vh`;
}
