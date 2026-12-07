type Blob = { src: string; x: string; y: string; size: string };

/**
 * Soft, heavily blurred game art glowing behind a section, so the black carries
 * the games' colours. `active` picks which image glows; others fade out.
 * Pass `blobs` instead for a static collage of several glows.
 */
const AmbientArt = ({
  images = [],
  active = null,
  blobs,
  strength = 0.32,
  position = "50% 50%",
}: {
  images?: string[];
  active?: string | null;
  blobs?: Blob[];
  strength?: number;
  position?: string;
}) => {
  const [px, py] = position.split(" ");
  const fade = "radial-gradient(closest-side, #000 35%, transparent 100%)";
  const common = "absolute -translate-x-1/2 -translate-y-1/2 object-cover transition-opacity duration-700 ease-out";
  const filter = "blur(90px) saturate(1.35)";

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {blobs
        ? blobs.map((b, i) => (
            <img
              key={i}
              src={b.src}
              alt=""
              loading="lazy"
              className={common}
              style={{ left: b.x, top: b.y, width: b.size, height: b.size, opacity: strength, filter, WebkitMaskImage: fade, maskImage: fade }}
            />
          ))
        : images.map((src) => (
            <img
              key={src}
              src={src}
              alt=""
              loading="lazy"
              className={common}
              style={{
                left: px,
                top: py,
                width: "min(1100px, 85vw)",
                height: "min(800px, 80vh)",
                opacity: src === active ? strength : 0,
                filter,
                WebkitMaskImage: fade,
                maskImage: fade,
              }}
            />
          ))}
      {/* keep the edges black so sections still blend into each other */}
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,var(--ink),transparent_18%,transparent_82%,var(--ink))]" />
    </div>
  );
};

export default AmbientArt;
