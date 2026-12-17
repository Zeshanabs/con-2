"use client";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Icon } from "../Icon";

/** Photo gallery (1 large + thumbnails) with a keyboard-accessible lightbox. */
export function Gallery({ images, title }: { images: string[]; title: string }) {
  const [open, setOpen] = useState<number | null>(null);
  const [dir, setDir] = useState(0);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const lastTrigger = useRef<HTMLElement | null>(null);

  const show = (i: number, e?: React.MouseEvent<HTMLElement>) => {
    lastTrigger.current = (e?.currentTarget as HTMLElement) ?? null;
    setOpen(i);
  };
  const close = useCallback(() => {
    setOpen(null);
    lastTrigger.current?.focus();
  }, []);
  const step = useCallback((d: number) => {
    setDir(d);
    setOpen((o) => (o === null ? o : (o + d + images.length) % images.length));
  }, [images.length]);

  useEffect(() => {
    if (open === null) return;
    closeBtn.current?.focus();
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, close, step]);

  const thumbs = images.slice(1, 5);
  return (
    <>
      <div className={`grid gap-2 overflow-hidden rounded-[18px] ${thumbs.length ? "md:grid-cols-[1.6fr_1fr]" : ""}`}>
        <button type="button" onClick={(e) => show(0, e)} className="group relative aspect-[4/3] overflow-hidden md:aspect-auto md:h-[460px]" aria-label="Open photo 1 in full screen">
          <Image src={images[0]} alt={title} fill priority sizes="(min-width:768px) 60vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
        </button>
        {thumbs.length > 0 && (
          <div className="hidden grid-cols-2 gap-2 md:grid">
            {thumbs.map((src, i) => (
              <button key={src} type="button" onClick={(e) => show(i + 1, e)} className={`group relative overflow-hidden ${thumbs.length < 3 ? "col-span-2" : ""} ${thumbs.length === 3 && i === 0 ? "col-span-2" : ""}`} aria-label={`Open photo ${i + 2}`}>
                <Image src={src} alt="" fill sizes="20vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                {i === thumbs.length - 1 && images.length > 1 && (
                  <span className="absolute inset-0 flex items-center justify-center bg-navy/45 text-sm font-semibold text-white">
                    <Icon name="expand" size={18} className="mr-2" /> All {images.length} photos
                  </span>
                )}
              </button>
            ))}
          </div>
        )}
      </div>
      <button type="button" onClick={(e) => show(0, e)} className="btn-outline mt-3 w-full md:hidden">
        <Icon name="expand" size={16} /> View all {images.length} photos
      </button>

      <AnimatePresence>
        {open !== null && (
          <motion.div role="dialog" aria-modal="true" aria-label={`Photo ${open + 1} of ${images.length}`} className="fixed inset-0 z-[1200] flex flex-col bg-navy-900/95 backdrop-blur" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="flex items-center justify-between px-4 py-3 text-white">
              <p className="text-sm font-medium text-white/80">{open + 1} / {images.length}</p>
              <button ref={closeBtn} type="button" onClick={close} aria-label="Close gallery" className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 hover:bg-white/20">
                <Icon name="x" />
              </button>
            </div>
            <div className="relative flex-1 overflow-hidden">
              <AnimatePresence initial={false} custom={dir} mode="popLayout">
                <motion.div
                  key={open}
                  custom={dir}
                  initial={{ opacity: 0, x: dir * 80 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: dir * -80 }}
                  transition={{ duration: 0.35, ease: [0.2, 0.7, 0.2, 1] }}
                  className="absolute inset-4 md:inset-x-20"
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  onDragEnd={(_, info) => {
                    if (info.offset.x < -60) step(1);
                    if (info.offset.x > 60) step(-1);
                  }}
                >
                  <Image src={images[open]} alt={`${title} — photo ${open + 1}`} fill sizes="100vw" className="object-contain" />
                </motion.div>
              </AnimatePresence>
              <button type="button" onClick={() => step(-1)} aria-label="Previous photo" className="absolute left-3 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20">
                <Icon name="chevronLeft" />
              </button>
              <button type="button" onClick={() => step(1)} aria-label="Next photo" className="absolute right-3 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20">
                <Icon name="chevronRight" />
              </button>
            </div>
            <div className="flex justify-center gap-2 overflow-x-auto px-4 py-4">
              {images.map((src, i) => (
                <button key={src} type="button" onClick={() => { setDir(i > open ? 1 : -1); setOpen(i); }} aria-label={`Show photo ${i + 1}`} aria-current={i === open} className={`relative h-14 w-20 shrink-0 overflow-hidden rounded-lg transition ${i === open ? "ring-2 ring-bronze" : "opacity-50 hover:opacity-90"}`}>
                  <Image src={src} alt="" fill sizes="80px" className="object-cover" />
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
