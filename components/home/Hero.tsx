"use client";
import Image from "next/image";
import Link from "next/link";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import type { MouseEvent } from "react";
import { HeroSearch } from "./HeroSearch";
import { CountUp } from "../CountUp";
import { Icon } from "../Icon";
import { site, societies } from "@/lib/data";

/** HERO — copy is edited here; images come from data/site.json → heroImages. */
export function Hero() {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 18 });
  const sy = useSpring(my, { stiffness: 60, damping: 18 });
  const archX = useTransform(sx, (v) => v * -14);
  const archY = useTransform(sy, (v) => v * -10);
  const towerX = useTransform(sx, (v) => v * 22);
  const towerY = useTransform(sy, (v) => v * 16);
  const badgeX = useTransform(sx, (v) => v * 30);
  const badgeY = useTransform(sy, (v) => v * -20);

  function onMove(e: MouseEvent<HTMLDivElement>) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  }

  const popular = site.popularLocations.map((name) => societies.find((s) => s.name === name)).filter(Boolean) as typeof societies;

  return (
    <section className="relative overflow-hidden">
      {/* soft decorative background */}
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full bg-bronze/10 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -left-32 bottom-0 h-[380px] w-[380px] rounded-full bg-white/70 blur-3xl" />

      <div className="container relative grid items-center gap-12 pb-16 pt-10 md:pt-14 lg:grid-cols-[1.08fr_.92fr] lg:gap-10 lg:pb-24">
        <div className="min-w-0">
          <motion.span initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="pill border border-bronze/30 bg-white text-bronze">
            <span className="h-1.5 w-1.5 rounded-full bg-bronze" /> Islamabad · Rawalpindi
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08, duration: 0.7, ease: [0.2, 0.7, 0.2, 1] }}
            className="mt-5 text-[2.35rem] leading-[1.12] sm:text-5xl lg:text-[3.4rem]"
          >
            Find, Build &amp; Invest in Property <em className="em">You Can Trust</em>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.18 }} className="mt-5 max-w-xl text-base leading-relaxed text-navy/70 md:text-[17px]">
            Verified homes, plots and commercial spaces — plus in-house construction for buyers who want to build.
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.28 }} className="mt-8 -mx-1 sm:mx-0">
            <HeroSearch />
          </motion.div>

          <motion.ul
            className="mt-5 flex flex-wrap items-center gap-2"
            initial="hidden"
            animate="show"
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.07, delayChildren: 0.45 } } }}
            aria-label="Popular locations"
          >
            <li className="mr-1 text-xs font-semibold text-navy/55">Popular:</li>
            {popular.map((s) => (
              <motion.li key={s.slug} variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0 } }}>
                <Link href={`/properties/islamabad/${s.slug}`} className="chip">
                  <Icon name="pin" size={12} /> {s.name}
                </Link>
              </motion.li>
            ))}
          </motion.ul>

          <dl className="mt-10 grid max-w-xl grid-cols-3 gap-4 border-t border-line pt-6">
            {site.heroStats.map((s) => (
              <div key={s.label}>
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-serif text-2xl text-navy sm:text-3xl">
                  <CountUp value={s.value} suffix={s.suffix} />
                  {s.placeholder && <span className="text-bronze" title="Placeholder figure — replace before launch">*</span>}
                </dd>
                <dd className="mt-1 text-[11.5px] font-medium leading-snug text-navy/60 sm:text-xs">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* RIGHT: collage */}
        <div className="relative mx-auto h-[440px] w-full max-w-[520px] sm:h-[560px] lg:h-[600px]" onMouseMove={onMove} onMouseLeave={() => { mx.set(0); my.set(0); }}>
          <motion.div style={{ x: archX, y: archY }} className="absolute right-0 top-0 h-[88%] w-[74%]">
            <motion.div
              initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
              animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
              transition={{ duration: 1.3, ease: [0.65, 0, 0.35, 1], delay: 0.15 }}
              className="relative h-full w-full overflow-hidden shadow-soft"
              style={{ borderRadius: "220px 220px 16px 16px" }}
            >
              <motion.div initial={{ scale: 1.25 }} animate={{ scale: 1 }} transition={{ duration: 1.8, ease: [0.2, 0.7, 0.2, 1], delay: 0.15 }} className="absolute inset-0">
                <Image src={site.heroImages.arch} alt="Modern family home with large windows" fill priority sizes="(min-width:1024px) 420px, 74vw" className="object-cover" />
              </motion.div>
            </motion.div>
          </motion.div>

          <motion.div style={{ x: towerX, y: towerY }} className="absolute bottom-0 left-0 w-[46%]">
            <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9, duration: 0.8, ease: [0.2, 0.7, 0.2, 1] }} className="relative aspect-[3/4] overflow-hidden rounded-[18px] border-[8px] border-ivory shadow-soft">
              <Image src={site.heroImages.tower} alt="Residential tower in Islamabad" fill sizes="240px" className="object-cover" />
            </motion.div>
          </motion.div>

          <motion.div style={{ x: badgeX, y: badgeY }} className="absolute left-[4%] top-[14%] sm:left-[2%]">
            <motion.div initial={{ opacity: 0, scale: 0.8, y: 10 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ delay: 1.25, type: "spring", stiffness: 200, damping: 16 }} className="flex items-center gap-3 rounded-card bg-white py-3 pl-3 pr-5 shadow-soft">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-navy text-white">
                <Icon name="check" size={20} />
              </span>
              <span>
                <span className="block text-[13px] font-bold text-navy">Verified by Kharal&apos;s</span>
                <span className="block text-[11.5px] text-navy/60">Title &amp; NOC checked</span>
              </span>
            </motion.div>
          </motion.div>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }} className="absolute bottom-[10%] right-[4%] hidden items-center gap-2 rounded-full bg-navy px-4 py-2 text-xs font-semibold text-white shadow-soft sm:flex">
            <Icon name="star" size={14} className="fill-bronze-300 text-bronze-300" /> 4.9 client rating*
          </motion.div>
        </div>
      </div>
    </section>
  );
}
