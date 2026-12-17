"use client";
import { useRef, useState, useEffect } from "react";
import { projects } from "@/lib/data";
import { ProjectCard } from "../ProjectCard";
import { Icon } from "../Icon";

/** Horizontal scroll-snap carousel of new projects with prev/next buttons. */
export function ProjectsCarousel() {
  const track = useRef<HTMLDivElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const on = () => setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 8 });
    on();
    el.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      el.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
    };
  }, []);

  const go = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-slide]");
    el.scrollBy({ left: dir * ((card?.offsetWidth ?? 360) + 24), behavior: "smooth" });
  };

  return (
    <div className="relative">
      <div className="absolute -top-[88px] right-0 hidden gap-2 md:flex">
        <button type="button" onClick={() => go(-1)} disabled={edge.start} aria-label="Previous projects" className="flex h-11 w-11 items-center justify-center rounded-full border border-navy/15 bg-white text-navy transition hover:border-navy disabled:opacity-35">
          <Icon name="chevronLeft" />
        </button>
        <button type="button" onClick={() => go(1)} disabled={edge.end} aria-label="Next projects" className="flex h-11 w-11 items-center justify-center rounded-full bg-navy text-white transition hover:bg-navy-600 disabled:opacity-35">
          <Icon name="chevronRight" />
        </button>
      </div>
      <div ref={track} className="-mx-5 flex snap-x snap-mandatory gap-6 overflow-x-auto px-5 pb-6 [scrollbar-width:none] lg:mx-0 lg:px-0" tabIndex={0} aria-label="New projects carousel" role="region">
        {projects.map((p) => (
          <div key={p.slug} data-slide className="w-[85%] shrink-0 snap-start sm:w-[60%] lg:w-[calc((100%-48px)/3)]">
            <ProjectCard project={p} />
          </div>
        ))}
      </div>
    </div>
  );
}
