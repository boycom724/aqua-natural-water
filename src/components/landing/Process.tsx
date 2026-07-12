import { motion } from "motion/react";

const steps = [
  ["01", "Source", "รับน้ำจากชั้นหินอุ้มน้ำลึก 200 เมตร ในระบบปิดที่ควบคุมความสะอาด"],
  ["02", "Purify", "กรองหลายชั้นละเอียดถึง 0.02 ไมครอน โดยคงสมดุลแร่ธาตุตามธรรมชาติ"],
  ["03", "Protect", "ฆ่าเชื้อด้วย UV และโอโซน พร้อมตรวจคุณภาพทางกายภาพ เคมี และจุลชีววิทยา"],
  ["04", "Bottle", "บรรจุในห้องควบคุมอัตโนมัติ ปิดผนึกและระบุล็อตเพื่อการตรวจสอบย้อนหลัง"],
];

export function Process() {
  return (
    <section id="process" className="relative overflow-hidden bg-deep py-32 text-primary-foreground md:py-44">
      <div className="pointer-events-none absolute right-0 top-0 h-[520px] w-[520px] rounded-full bg-primary/25 blur-[150px]" />
      <div className="relative mx-auto max-w-[1400px] px-6 md:px-12">
        <div className="grid gap-12 lg:grid-cols-12">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="lg:col-span-5">
            <p className="text-[10px] tracking-[0.32em] text-primary-foreground/55">— FROM SOURCE TO SIP</p>
            <h2 className="mt-5 font-display text-[clamp(2.8rem,5vw,4.8rem)] leading-[0.98]">
              ความบริสุทธิ์<br /><span className="italic text-mist">ที่พิสูจน์ได้</span>
            </h2>
            <p className="mt-7 max-w-md text-sm font-light leading-7 text-primary-foreground/65">
              ทุกขวดเดินทางผ่านระบบควบคุมคุณภาพที่ออกแบบให้ตรวจสอบย้อนกลับได้ ตั้งแต่แหล่งน้ำจนถึงมือคุณ
            </p>
          </motion.div>
          <div className="lg:col-span-7">
            {steps.map(([number, title, description], index) => (
              <motion.article key={number} initial={{ opacity: 0, x: 25 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "-40px" }} transition={{ delay: index * 0.08 }} className="grid grid-cols-[48px_1fr] gap-4 border-t border-primary-foreground/15 py-7 sm:grid-cols-[60px_140px_1fr]">
                <span className="font-display text-xl text-mist/70">{number}</span>
                <h3 className="font-display text-2xl">{title}</h3>
                <p className="col-start-2 text-sm font-light leading-6 text-primary-foreground/60 sm:col-start-auto">{description}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
