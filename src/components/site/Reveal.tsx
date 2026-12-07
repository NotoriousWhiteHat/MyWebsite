import { useEffect, useRef, type ReactNode } from "react";

/** Fades/rises children in the first time they scroll into view. */
const Reveal = ({
  children,
  className = "",
  delay = 0,
  onHover,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  onHover?: (on: boolean) => void;
}) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("is-visible");
          io.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal ${className}`}
      style={{ animationDelay: `${delay}ms` }}
      onMouseEnter={onHover ? () => onHover(true) : undefined}
      onMouseLeave={onHover ? () => onHover(false) : undefined}
    >
      {children}
    </div>
  );
};

export default Reveal;
