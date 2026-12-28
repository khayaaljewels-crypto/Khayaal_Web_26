// Single source of truth for the "Khayaal" brand mark.
//
// The artwork is public/images/khayaal-logo-transparent.png — the original
// logo with its beige background genuinely removed (real alpha channel, see
// tools/remove_logo_background.py; the untouched source lives in
// assets/branding/khayaal-logo-original.jpg). It already bakes in "Khayaal",
// "JEWELS MANIFESTED" and the TM mark, so callers never add separate text.
//
// WebP renditions (480w / 913w) are offered through <picture> so a navbar
// logo downloads ~32 KB instead of the full-size PNG, which stays as the
// universal fallback. width/height reserve the box (no layout shift) — the
// callers' h-*/w-auto classes override the displayed size, the attributes
// only supply the aspect ratio.
//
// `invert` renders a pure-white silhouette via a CSS filter (brightness-0
// + invert), for dark/transparent backgrounds — e.g. the admin sidebar.
//
// `sizes` is the CSS width the logo is displayed at; it lets the browser pick
// the 480w or 913w rendition for the screen's pixel density.
export const LOGO_SRC = '/images/khayaal-logo-transparent.png';
export const LOGO_WEBP_SRCSET =
  '/images/khayaal-logo-transparent-480.webp 480w, /images/khayaal-logo-transparent-913.webp 913w';

export default function Logo({
  className = 'h-10 w-auto',
  invert = false,
  alt = 'Khayaal Jewels',
  priority = false,
  sizes = '100px',
}) {
  return (
    <picture>
      <source type="image/webp" srcSet={LOGO_WEBP_SRCSET} sizes={sizes} />
      <img
        src={LOGO_SRC}
        alt={alt}
        width={913}
        height={471}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        decoding="async"
        className={`${className} object-contain ${invert ? 'brightness-0 invert' : ''}`}
      />
    </picture>
  );
}
