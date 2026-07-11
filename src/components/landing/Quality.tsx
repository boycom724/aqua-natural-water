import { motion } from "motion/react";
import { Droplet, ShieldCheck, Mountain, Activity } from "lucide-react";

const pillars = [
  {
    icon: Droplet,
    title: "สะอาดได้มาตรฐาน",
    desc: "ผ่านกระบวนการกรองระดับ 0.02 ไมครอน และฆ่าเชื้อด้วย UV และโอโซน",
    n: "01",
  },
  {
    icon: ShieldCheck,
    title: "ปลอดภัยทุกขวด",
    desc: "รับรองโดย อย. และมาตรฐาน ISO 22000 ตรวจสอบคุณภาพต่อเนื่องทุกล็อต",
    n: "02",
  },
  {
    icon: Mountain,
    title: "แหล่งน้ำธรรมชาติ",
    desc: "น้ำแร่จากชั้นหินลึกกว่า 200 เมตร กลั่นกรองด้วยธรรมชาตินับพันปี",
    n: "03",
  },
  {
    icon: Activity,
    title: "สมดุล pH",
    desc: "ค่า pH 7.4 อ่อนโยนต่อร่างกาย ดื่มแล้วสดชื่น ช่วยรักษาสมดุลภายใน",
    n: "04",
  },
];

export function Quality() {
  return (
    <section id="quality" className="relative bg-ice/40 py-32 md:py-48">
      <div className="mx-auto max-w-[1400px] px-6 md:px-12">
        <div className="mb-20 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
          >
            <p className="mb-4 text-[10px] tracking-[0.32em] uppercase text-muted-foreground">
              — คุณภาพ
            </p>
            <h2 className="font-display text-[clamp(2.5rem,5.5vw,4.5rem)] leading-[1] tracking-tight text-foreground max-w-2xl">
              ทุกขั้นตอน<br />
              <span className="italic text-primary">คือมาตรฐาน</span>
            </h2>
          </motion.div>
          <p className="max-w-sm text-sm font-light leading-relaxed text-muted-foreground">
            เราออกแบบทุกขั้นตอนการผลิตโดยยึดหลักความละเอียด
            ตั้งแต่การเก็บน้ำจากแหล่ง จนถึงการบรรจุขวด
          </p>
        </div>

        <div className="grid gap-px bg-border md:grid-cols-2 lg:grid-cols-4">
          {pillars.map((p, i) => (
            <motion.div
              key={p.n}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7, delay: i * 0.08 }}
              className="group relative flex flex-col justify-between bg-background p-10 transition-colors hover:bg-card"
            >
              <div>
                <div className="mb-8 flex items-start justify-between">
                  <p.icon
                    className="h-8 w-8 stroke-[1.2] text-primary transition-transform duration-500 group-hover:scale-110"
                  />
                  <span className="font-display text-lg text-muted-foreground/50">
                    {p.n}
                  </span>
                </div>
                <h3 className="font-display text-2xl leading-tight text-foreground">
                  {p.title}
                </h3>
                <p className="mt-4 text-sm font-light leading-relaxed text-muted-foreground">
                  {p.desc}
                </p>
              </div>
              <div className="mt-10 h-px w-8 bg-primary transition-all duration-500 group-hover:w-16" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
