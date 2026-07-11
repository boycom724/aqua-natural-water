import { motion } from "motion/react";

const quotes = [
  {
    q: "รสชาติสะอาด นุ่ม ไม่มีกลิ่น เทียบได้กับน้ำแร่นำเข้าจากต่างประเทศ",
    a: "คุณธนวัฒน์ · Executive Chef",
  },
  {
    q: "ใช้ประจำที่บ้าน ลูก ๆ ชอบดื่ม รู้สึกอุ่นใจในทุกขวดที่หยิบให้ครอบครัว",
    a: "คุณพิมพ์ชนก · คุณแม่",
  },
  {
    q: "ดีไซน์เรียบหรู วางในโรงแรมของเราแล้วดูพรีเมียมมาก",
    a: "คุณอนันต์ · General Manager",
  },
];

export function Testimonials() {
  return (
    <section className="py-32 md:py-48">
      <div className="mx-auto max-w-[1400px] px-6 md:px-12">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16 text-[10px] tracking-[0.32em] uppercase text-muted-foreground"
        >
          — เสียงจากผู้ดื่ม
        </motion.p>

        <div className="grid gap-16 md:grid-cols-3 md:gap-12">
          {quotes.map((t, i) => (
            <motion.figure
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.8, delay: i * 0.1 }}
              className="flex flex-col"
            >
              <span className="font-display text-6xl text-primary leading-none">"</span>
              <blockquote className="mt-4 font-display text-2xl leading-snug text-foreground text-balance">
                {t.q}
              </blockquote>
              <figcaption className="mt-8 text-xs tracking-[0.16em] uppercase text-muted-foreground">
                {t.a}
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
