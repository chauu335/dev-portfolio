import { useEffect, useRef, useState, type ReactNode } from "react";

type Props = { id: string; innerClassName?: string; children: ReactNode };

/** A full-height section that gets the class "seen" the first time it scrolls into view (drives reveals). */
export function Section({ id, innerClassName = "", children }: Props) {
  const ref = useRef<HTMLElement>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section id={id} ref={ref} className={seen ? "seen" : undefined}>
      <div className={`inner ${innerClassName}`.trim()}>{children}</div>
    </section>
  );
}
