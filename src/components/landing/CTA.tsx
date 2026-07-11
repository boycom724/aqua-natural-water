import { motion } from "motion/react";

export function CTA() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-gradient-to-b from-ice/40 to-background py-40 md:py-56"
    >
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-[0.04]">
        <div className="font-display text-[40vw] leading-none text-foreground select-none">
          AQUA
        </div>
      </div>

      <div className="relative mx-auto max-w-[1200px] px-6 text-center md:px-12">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-[clamp(3rem,8vw,7rem)] leading-[0.95] tracking-tight text-foreground text-balance"
        >
          ดื่มดี<span className="italic text-primary">...</span>ทุกวัน<br />
          เพื่อสุขภาพ<span className="italic text-primary">ที่ดี</span>ของคุณ
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="mt-12 flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href="mailto:hello@aqua.co.th"
            className="group inline-flex items-center gap-3 rounded-full bg-foreground px-8 py-4 text-xs tracking-[0.24em] uppercase text-background transition-all hover:bg-primary"
          >
            สั่งซื้อวันนี้
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </a>
          <a
            href="#source"
            className="inline-flex items-center gap-3 rounded-full border border-foreground/60 px-8 py-4 text-xs tracking-[0.24em] uppercase text-foreground transition-all hover:bg-foreground hover:text-background"
          >
            เรียนรู้เพิ่มเติม
          </a>
        </motion.div>
      </div>
    </section>
  );
}
