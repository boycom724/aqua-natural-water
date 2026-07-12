import { motion } from "motion/react";
import sourceImg from "@/assets/source-mountain.jpg";
import dropletImg from "@/assets/droplet-macro.png";

export function Source() {
  return (
    <section id="source" className="relative py-32 md:py-48 overflow-hidden">
      <div className="mx-auto max-w-[1400px] px-6 md:px-12">
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 relative"
          >
            <div className="relative aspect-[4/3] overflow-hidden rounded-sm shadow-editorial">
              <img
                src={sourceImg}
                alt="แหล่งน้ำธรรมชาติจากภูเขา"
                loading="lazy"
                width={1600}
                height={1200}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-12 -right-6 hidden md:block h-44 w-36 overflow-hidden rounded-sm shadow-editorial ring-1 ring-white/10">
              <img
                src={dropletImg}
                alt=""
                loading="lazy"
                width={1024}
                height={1280}
                className="h-full w-full object-cover"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 1, delay: 0.2 }}
            className="lg:col-span-5"
          >
            <p className="mb-4 text-[10px] tracking-[0.32em] uppercase text-muted-foreground">
              — แหล่งน้ำ
            </p>
            <h2 className="font-display text-[clamp(2.25rem,4.5vw,3.75rem)] leading-[1.05] tracking-tight text-foreground">
              จากชั้นหินลึก<br />
              <span className="italic text-primary">200 เมตร</span>
            </h2>
            <p className="mt-6 text-base font-light leading-relaxed text-muted-foreground">
              น้ำแร่ธรรมชาติของเราไหลผ่านชั้นหินภูเขาไฟที่ก่อตัวมานับพันปี
              ธรรมชาติได้กลั่นกรองแร่ธาตุที่จำเป็นและรักษาความสะอาดไว้อย่างสมบูรณ์
              ก่อนที่เราจะบรรจุขวดในโรงงานที่ปิดสนิท
            </p>

            <dl className="mt-10 grid grid-cols-2 gap-y-6 border-t border-border pt-8">
              {[
                ["ความลึก", "200 เมตร"],
                ["อุณหภูมิ", "18°C"],
                ["ค่า pH", "7.4"],
                ["TDS", "120 mg/L"],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground">
                    {k}
                  </dt>
                  <dd className="mt-1 font-display text-2xl text-foreground">{v}</dd>
                </div>
              ))}
            </dl>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
