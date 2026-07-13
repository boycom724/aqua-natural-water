import { motion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import heroBottle from "@/assets/hero-bottle.jpg";
import { api, backendReady } from "@/lib/backend";

export function Hero() {
  const [cms, setCms] = useState<Record<string, string>>({});
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  useEffect(() => { if (backendReady) api.content().then((items) => setCms(Object.fromEntries(items.filter((item) => item.section === "hero").map((item) => [item.content_key, item.value])))).catch(() => undefined); }, []);

  return (
    <section
      id="top"
      ref={ref}
      className="relative min-h-screen overflow-hidden bg-gradient-to-b from-background via-ice/40 to-background"
    >
      {/* ambient blur orbs */}
      <div className="pointer-events-none absolute -top-40 -left-40 h-[500px] w-[500px] rounded-full bg-mist/50 blur-[120px]" />
      <div className="pointer-events-none absolute top-1/3 -right-40 h-[600px] w-[600px] rounded-full bg-accent/50 blur-[140px]" />

      <div className="relative mx-auto flex min-h-screen max-w-[1400px] flex-col items-center justify-center px-6 pt-32 pb-20 md:px-12">
        {/* top eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="mb-8 flex items-center gap-3 text-[10px] tracking-[0.32em] uppercase text-muted-foreground"
        >
          <span className="h-px w-8 bg-muted-foreground/60" />
          {cms.eyebrow || "100% Natural Mineral Water"}
          <span className="h-px w-8 bg-muted-foreground/60" />
        </motion.div>

        {/* headline */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-center text-[clamp(4rem,14vw,12rem)] leading-[0.9] tracking-tight text-foreground text-balance"
        >
          {(cms.title || "น้ำดื่มบริสุทธิ์").replace("บริสุทธิ์", "")}
          <span className="block italic text-primary/90">{(cms.title || "น้ำดื่มบริสุทธิ์").includes("บริสุทธิ์") ? "บริสุทธิ์" : ""}</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="mt-8 max-w-md text-center text-lg font-light text-muted-foreground text-balance"
        >
          {cms.description || "สะอาด ใส บริสุทธิ์ — จากแหล่งน้ำแร่ธรรมชาติ กลั่นกรองด้วยชั้นหินลึก เพื่อทุกจิบที่คุณดื่ม"}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.55 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-3"
        >
          <a
            href="#products"
            className="group inline-flex items-center gap-3 rounded-full bg-foreground px-7 py-3.5 text-[11px] tracking-[0.18em] text-background transition-colors hover:bg-primary"
          >
            เลือกผลิตภัณฑ์
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </a>
          <a
            href="#process"
            className="inline-flex items-center rounded-full border border-foreground/25 bg-background/40 px-7 py-3.5 text-[11px] tracking-[0.18em] text-foreground backdrop-blur-sm transition-colors hover:border-foreground"
          >
            สำรวจความบริสุทธิ์
          </a>
        </motion.div>

        {/* floating bottle */}
        <motion.div
          style={{ y, opacity }}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative mt-10 aspect-[9/16] w-[220px] md:w-[300px]"
        >
          <img
            src={cms.image || heroBottle}
            alt="ขวดน้ำดื่ม AQUA"
            width={1600}
            height={1808}
            className="h-full w-full object-cover object-center rounded-2xl shadow-editorial"
          />
        </motion.div>

        {/* bottom stat row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.9 }}
          className="mt-16 grid w-full max-w-3xl grid-cols-3 divide-x divide-border text-center"
        >
          {[
            { k: "pH 7.4", v: "สมดุลกรด–ด่าง" },
            { k: "0.02µm", v: "การกรองระดับสูงสุด" },
            { k: "ISO 22000", v: "มาตรฐานสากล" },
          ].map((s) => (
            <div key={s.k} className="px-4">
              <div className="font-display text-2xl md:text-3xl text-foreground">{s.k}</div>
              <div className="mt-1 text-[10px] tracking-[0.2em] uppercase text-muted-foreground">
                {s.v}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* scroll cue */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[10px] tracking-[0.3em] uppercase text-muted-foreground">
        <span>Scroll</span>
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="block h-8 w-px bg-muted-foreground/40"
        />
      </div>
    </section>
  );
}
