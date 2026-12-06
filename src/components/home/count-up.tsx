"use client";

import { useEffect, useRef, useState } from "react";

const fmt = new Intl.NumberFormat("es-MX");

/**
 * Cifra que cuenta una sola vez al entrar en pantalla. El HTML inicial y los lectores de pantalla
 * reciben siempre el valor final; con movimiento reducido o ya visible al cargar, no se anima.
 */
export function CountUp({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(value);

  useEffect(() => {
    const el = ref.current!;
    if (!value || matchMedia("(prefers-reduced-motion: reduce)").matches || el.getBoundingClientRect().top < innerHeight) return;
    let frame = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const tick = (t: number) => {
        const p = Math.min(1, (t - t0) / 900);
        setShown(Math.round(value * (1 - (1 - p) ** 3)));
        if (p < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    });
    setShown(0);
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
      setShown(value);
    };
  }, [value]);

  return (
    <>
      <span className="sr-only">{fmt.format(value)}</span>
      <span ref={ref} aria-hidden className="tabular-nums">
        {fmt.format(shown)}
      </span>
    </>
  );
}
