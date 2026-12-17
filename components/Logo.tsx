/**
 * LOGO — files live in /public/logo. Replace them with the official artwork using the SAME filenames:
 *   logo-navy.svg (ivory/white backgrounds), logo-light.svg (navy backgrounds),
 *   kv-monogram-navy.svg / kv-monogram.svg (square marks).
 * Height is fixed and width is auto, so the logo is never stretched.
 */
export function Logo({ variant = "navy", className = "h-11" }: { variant?: "navy" | "light"; className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={variant === "navy" ? "/logo/logo-navy.svg" : "/logo/logo-light.svg"}
      alt="Kharal's Ventures"
      width={360}
      height={120}
      className={`${className} w-auto`}
      style={{ objectFit: "contain" }}
    />
  );
}
