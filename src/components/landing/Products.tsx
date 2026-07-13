import { motion } from "motion/react";
import productsImg from "@/assets/products-lineup.jpg";
import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { api, backendReady, type Product } from "@/lib/backend";

const fallbackItems = [
  { size: "330 ml", label: "Petite", price: "12", desc: "ขนาดพกพา สำหรับทุกโอกาส" },
  { size: "600 ml", label: "Classic", price: "18", desc: "ขนาดยอดนิยม ดื่มได้ตลอดวัน" },
  { size: "1500 ml", label: "Grande", price: "28", desc: "สำหรับใช้ในครอบครัว" },
];

export function Products() {
  const [cloudItems, setCloudItems] = useState<Product[]>([]);
  useEffect(() => { if (backendReady) api.products().then(setCloudItems).catch(() => undefined); }, []);
  const items = cloudItems.length ? cloudItems.map((product) => ({ size: product.size, label: product.name, price: String(product.price), desc: product.description })) : fallbackItems;
  return (
    <section id="products" className="relative bg-foreground text-background py-32 md:py-48 overflow-hidden">
      <div className="mx-auto max-w-[1400px] px-6 md:px-12">
        <div className="mb-20 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
          >
            <p className="mb-4 text-[10px] tracking-[0.32em] uppercase text-background/60">
              — ผลิตภัณฑ์
            </p>
            <h2 className="font-display text-[clamp(2.5rem,5.5vw,4.5rem)] leading-[1] tracking-tight">
              เลือกขนาด<br />
              <span className="italic text-mist">ที่ใช่สำหรับคุณ</span>
            </h2>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2 }}
          className="relative mb-20 aspect-[16/9] overflow-hidden rounded-sm bg-background"
        >
          <img
            src={productsImg}
            alt="ขวดน้ำดื่ม AQUA ทุกขนาด"
            loading="lazy"
            width={1600}
            height={1200}
            className="h-full w-full object-cover"
          />
        </motion.div>

        <div className="grid gap-px bg-background/10 md:grid-cols-3">
          {items.map((it, i) => (
            <motion.article
              key={it.size}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
              className="group relative bg-foreground p-10 transition-colors hover:bg-background hover:text-foreground"
            >
              <div className="flex items-baseline justify-between">
                <span className="text-[10px] tracking-[0.24em] uppercase text-background/60 group-hover:text-muted-foreground">
                  {it.label}
                </span>
                <span className="font-display text-lg text-background/40 group-hover:text-muted-foreground">
                  0{i + 1}
                </span>
              </div>
              <h3 className="mt-8 font-display text-5xl">{it.size}</h3>
              <p className="mt-4 text-sm font-light text-background/70 group-hover:text-muted-foreground">
                {it.desc}
              </p>
              <div className="mt-10 flex items-end justify-between border-t border-background/15 pt-6 group-hover:border-border">
                <div>
                  <span className="text-[10px] tracking-[0.2em] uppercase text-background/50 group-hover:text-muted-foreground">
                    เริ่มต้น
                  </span>
                  <div className="mt-1 font-display text-3xl">฿{it.price}</div>
                </div>
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-background/30 transition-all group-hover:border-foreground group-hover:bg-foreground group-hover:text-background">
                  →
                </span>
              </div>
            </motion.article>
          ))}
        </div>
        <div className="mt-12 text-center">
          <Link to="/order" className="inline-flex items-center gap-3 rounded-full bg-background px-8 py-4 text-xs tracking-[0.2em] text-foreground transition-transform hover:-translate-y-0.5">
            สั่งซื้อออนไลน์ <span>→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
