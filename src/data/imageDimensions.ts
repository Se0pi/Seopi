// Intrinsic pixel sizes of public logo and mark files, read from the shipped assets.
// Used for explicit <img> width and height attributes so layout does not shift while images load.
export interface ImageDimensions { width: number; height: number }

export const imageDimensions: Readonly<Record<string, ImageDimensions>> = {
  '/assets/juwon-mark.svg': { width: 128, height: 128 },
  '/assets/luxeret-logo.png': { width: 512, height: 512 },
  '/assets/rofolder-logo.png': { width: 414, height: 414 },
  '/assets/limited-logo.png': { width: 2048, height: 2048 },
  '/assets/cokform-logo.png': { width: 2048, height: 546 },
  '/assets/roblox-gallery-logo.webp': { width: 1080, height: 1080 },
};

export function getImageDimensions(src: string | undefined): ImageDimensions | undefined {
  return src ? imageDimensions[src] : undefined;
}
