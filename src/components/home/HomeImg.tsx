import Image, { getImageProps } from "next/image";
import { preload } from "react-dom";
import { HOME_IMAGES, homeMedia, type HomeImageKey } from "@/lib/home-media";

// Dithers are drawn as exact 4 px dots, and the chain still must match its live layers pixel for pixel, so they skip the image optimizer.
const EXACT = /^(dz-|top-|cd-chain)/;

/** Where the 1440 board shows; below it the phone layout hides the board-only pictures. */
const WIDE = "(min-width: 1000px)";
const NARROW = "(max-width: 999.98px)";
const BLANK = "data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==";

/**
 * A picture of the homepage at its size on the 1440 board. The files are 2x, so the optimizer serves 1x and 2x copies of
 * the board size. The class sets the layout size; width and height here only reserve the space and pick the copies.
 * wide: a picture only the board shows. Below 1000 px it resolves to a blank pixel, and its preload (with priority) is
 * for wide windows only, so phones never download it. narrow: with wide, the phone layout shows the picture too, at these
 * sizes and from its own copies (with priority, its own preload for narrow windows), instead of the blank pixel.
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
  /** With narrow: the phone layout's own picture in place of this one (the same size and proportions). */
  narrowSrc?: string;
  narrowLate?: boolean;
  layer?: string;
  charm?: string;
  hidden?: boolean;
}) {
  const exact = EXACT.test(k);
  const common = {
    src: homeMedia(HOME_IMAGES[k].path),
    width: w,
    height: h,
    unoptimized: exact,
    quality: exact ? undefined : 90,
  };
  const attrs = {
    className,
    draggable: false,
    "data-layer": layer,
    "data-charm": charm,
    "aria-hidden": hidden || undefined,
  };
  if (!wide) return <Image {...common} {...attrs} alt={alt} preload={priority} />;

  const { props } = getImageProps({ ...common, alt, loading: priority ? "eager" : "lazy", fetchPriority: priority && !narrowLate ? "high" : undefined });
  const phone = narrow ? getImageProps({ ...common, ...(narrowSrc ? { src: narrowSrc } : {}), alt, sizes: narrow }).props : null;
  if (priority) {
    preload(props.src, { as: "image", imageSrcSet: props.srcSet, imageSizes: props.sizes, fetchPriority: "high", media: WIDE });
    if (phone && !narrowLate) preload(phone.src, { as: "image", imageSrcSet: phone.srcSet, imageSizes: phone.sizes, fetchPriority: "high", media: NARROW });
  }
  return (
    <picture>
      <source media={NARROW} srcSet={phone?.srcSet ?? BLANK} sizes={phone?.sizes} />
      <img {...props} {...attrs} alt={alt} />
    </picture>
  );
}
