import { getImageProps } from "next/image";
import { preload } from "react-dom";
import { askSizes, boardSizes, homeImage, narrowSizes, type HomeImageKey } from "@/lib/home-media";

/** Where the 1440 board shows; below it the phone layout hides the board-only pictures. */
const WIDE = "(min-width: 1000px)";
const NARROW = "(max-width: 999.98px)";
const BLANK = "data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==";
/**
 * The chain's still: its live layers are taken at whichever of its two sizes the screen picked (motion/apps.ts), and the 4x
 * one is for where 2x falls short only, so its sizes ask for exactly what is drawn.
 */
const EXACT: HomeImageKey = "cd-chain-photos-dk";

/**
 * A picture of the homepage at its size on the 1440 board, from its set (lib/home-media HOME_IMAGES): the screen picks the
 * file for its size and density from sizes, straight from R2, no optimizer pass. The class sets the layout size; width and
 * height here reserve the space and give the board size.
 * narrow: how wide the phone layout draws it (sizes below 1000 px; the board size when absent).
 * wide: a picture only the board shows. Below 1000 px it resolves to a blank pixel, and its preload (with priority) is for
 * wide windows only, so phones never download it. With narrow, the phone layout shows the picture too, at those sizes (from
 * narrowSrc, its own picture, when given), with its own preload for narrow windows.
 * narrowLate: with priority, the phone layout's copy is not on the phone's first screen, so it gets no preload and no high
 * priority there (the board's preload keeps both); it loads after what the first screen needs.
 */
export default function HomeImg({
  k,
  w,
  h,
  className,
  alt = "",
  priority = false,
  wide = false,
  narrow,
  narrowSrc,
  narrowLate = false,
  layer,
  charm,
  hidden = false,
}: {
  k: HomeImageKey;
  w: number;
  h: number;
  className?: string;
  alt?: string;
  priority?: boolean;
  wide?: boolean;
  narrow?: string;
  /** With wide and narrow: the phone layout's own picture in place of this one (the same proportions), through the optimizer. */
  narrowSrc?: string;
  narrowLate?: boolean;
  layer?: string;
  charm?: string;
  hidden?: boolean;
}) {
  const { src, srcSet } = homeImage(k);
  const attrs = {
    className,
    width: w,
    height: h,
    draggable: false,
    decoding: "async" as const,
    "data-layer": layer,
    "data-charm": charm,
    "aria-hidden": hidden || undefined,
  };
  if (!wide) {
    const drawn = `${narrowSizes(narrow ?? `${w}px`)}, ${boardSizes(w)}`;
    const sizes = k === EXACT ? drawn : askSizes(drawn);
    if (priority) preload(src, { as: "image", imageSrcSet: srcSet, imageSizes: sizes });
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img {...attrs} alt={alt} src={src} srcSet={srcSet} sizes={sizes} loading={priority ? undefined : "lazy"} />
    );
  }

  const sizes = askSizes(boardSizes(w));
  const phone = !narrow
    ? null
    : narrowSrc
      ? getImageProps({ src: narrowSrc, width: w, height: h, quality: 90, alt, sizes: narrow }).props
      : { src, srcSet, sizes: askSizes(narrow) };
  if (priority) {
    preload(src, { as: "image", imageSrcSet: srcSet, imageSizes: sizes, fetchPriority: "high", media: WIDE });
    if (phone && !narrowLate) preload(phone.src, { as: "image", imageSrcSet: phone.srcSet, imageSizes: phone.sizes, fetchPriority: "high", media: NARROW });
  }
  return (
    <picture>
      <source media={NARROW} srcSet={phone?.srcSet ?? BLANK} sizes={phone?.sizes} />
      <img {...attrs} alt={alt} src={src} srcSet={srcSet} sizes={sizes} loading={priority ? "eager" : "lazy"} fetchPriority={priority && !narrowLate ? "high" : undefined} />
    </picture>
  );
}
