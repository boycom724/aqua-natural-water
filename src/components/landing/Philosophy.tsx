import { motion } from "motion/react";

export function Philosophy() {
  return (
    <section id="philosophy" className="relative py-40 md:py-56">
      <div className="mx-auto max-w-[1200px] px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="mb-8 text-[10px] tracking-[0.32em] uppercase text-muted-foreground">
            — แนวคิด
          </p>
          <h2 className="font-display text-[clamp(2.5rem,6vw,5rem)] leading-[1.05] tracking-tight text-foreground text-balance">
            น้ำหนึ่งหยด<br />
            คือ<span className="italic text-primary"> ต้นกำเนิดของชีวิต </span>
            ที่เราปกป้อง<br />
            ตั้งแต่ชั้นหินลึก จนถึงมือคุณ
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1, delay: 0.2 }}
          className="mt-16 grid gap-12 md:grid-cols-2"
        >
          <div />
          <p className="text-lg font-light leading-relaxed text-muted-foreground">
            เราเชื่อว่าน้ำดื่มที่ดี ไม่ได้เกิดจากเทคโนโลยีเพียงอย่างเดียว
            แต่มาจากการเคารพในธรรมชาติ ความละเอียดในทุกขั้นตอน
            และความมุ่งมั่นที่จะส่งมอบสิ่งที่บริสุทธิ์ที่สุด — ให้กับคนที่เราใส่ใจ
          </p>
        </motion.div>
      </div>
    </section>
  );
}
