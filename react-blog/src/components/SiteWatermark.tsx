import { WATERMARK_IMAGE_SRC } from "@/lib/utils";

/** Subtle full-viewport eagle watermark blended lightly into the white canvas. */
export default function SiteWatermark() {
  return (
    <div
      className="fixed inset-0 pointer-events-none select-none z-0 flex items-center justify-center overflow-hidden"
      aria-hidden="true"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={WATERMARK_IMAGE_SRC}
        alt=""
        className="w-[clamp(220px,34vw,380px)] max-h-[42vh] object-contain"
        style={{
          opacity: 0.09,
          filter: "saturate(78%) sepia(12%)",
        }}
      />
    </div>
  );
}
