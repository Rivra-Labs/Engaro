"use client";

import { useEffect, useRef, useState } from "react";
import { PauseIcon, PlayIcon } from "lucide-react";

/**
 * Video del hero sobre la foto estática (que sigue siendo el LCP y el respaldo): se carga tras el evento load,
 * sin sonido, se pausa fuera de pantalla o con la pestaña oculta y nunca se reanuda si la persona lo pausó.
 * Con movimiento reducido no arranca solo.
 */
export function HeroVideo({ src }: { src: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const userPaused = useRef(false);
  const visible = useRef(true);
  const [playing, setPlaying] = useState(false);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const v = ref.current!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) userPaused.current = true; // solo reproducción explícita
    const resume = () => {
      if (!userPaused.current && visible.current && !document.hidden) v.play().catch(() => {}); // bloqueado: queda la foto
    };
    const load = () => {
      v.src = src;
      resume();
    };
    if (document.readyState === "complete") load();
    else addEventListener("load", load, { once: true });

    const io = new IntersectionObserver(([e]) => {
      visible.current = e.isIntersecting;
      if (e.isIntersecting) resume();
      else v.pause();
    });
    io.observe(v);
    const onVisibility = () => (document.hidden ? v.pause() : resume());
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      removeEventListener("load", load);
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [src]);

  const toggle = () => {
    const v = ref.current!;
    if (playing) {
      userPaused.current = true;
      v.pause();
    } else {
      userPaused.current = false;
      if (!v.src) v.src = src;
      v.play().catch(() => {});
    }
  };

  return (
    <>
      <video
        ref={ref}
        muted
        playsInline
        loop
        preload="none"
        aria-hidden
        onPlaying={() => {
          setPlaying(true);
          setShown(true);
        }}
        onPause={() => setPlaying(false)}
        className={`absolute inset-0 size-full object-cover transition-opacity duration-300 ${shown ? "opacity-100" : "opacity-0"}`}
      />
      <button
        type="button"
        onClick={toggle}
        className="absolute top-3 right-3 z-10 inline-flex min-h-11 min-w-11 items-center gap-2 rounded-full bg-(--color-surface) px-4 text-sm font-medium text-(--color-text) shadow-sm hover:bg-(--color-highlight)"
      >
        {playing ? <PauseIcon aria-hidden className="size-4" /> : <PlayIcon aria-hidden className="size-4" />}
        {playing ? "Pausar video" : "Reproducir video"}
      </button>
    </>
  );
}
