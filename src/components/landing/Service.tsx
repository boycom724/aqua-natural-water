import { motion } from "motion/react";
import { ArrowUpRight, Building2, Home, Hotel } from "lucide-react";

const services = [
  { icon: Home, title: "สำหรับบ้าน", text: "บริการจัดส่งตามรอบ พร้อมแพ็กเกจรายเดือนที่ยืดหยุ่นตามการใช้งาน" },
  { icon: Hotel, title: "Hospitality", text: "น้ำดื่มสำหรับโรงแรม ร้านอาหาร และอีเวนต์ พร้อมดูแลปริมาณต่อเนื่อง" },
  { icon: Building2, title: "สำหรับองค์กร", text: "โซลูชันน้ำดื่มสำหรับสำนักงานและคู่ค้า รองรับคำสั่งซื้อจำนวนมาก" },
];

export function Service() {
  return (
    <section className="bg-ice/35 py-32 md:py-44">
      <div className="mx-auto max-w-[1400px] px-6 md:px-12">
        <div className="mb-16 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="text-[10px] tracking-[0.32em] text-muted-foreground">— AQUA FOR EVERY SPACE</p>
            <h2 className="mt-5 font-display text-[clamp(2.7rem,5vw,4.5rem)] leading-none">ดูแลทุกพื้นที่<br /><span className="italic text-primary">ด้วยมาตรฐานเดียวกัน</span></h2>
          </div>
          <p className="max-w-sm text-sm font-light leading-7 text-muted-foreground">ตั้งแต่โต๊ะอาหารที่บ้าน ไปจนถึงประสบการณ์ของแขกในโรงแรม เราจัดส่งความสดชื่นอย่างสม่ำเสมอและตรงเวลา</p>
        </div>
        <div className="grid gap-5 lg:grid-cols-3">
          {services.map((service, index) => (
            <motion.a key={service.title} href="mailto:hello@aqua.co.th" initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.08 }} className="group rounded-xl border border-border bg-background p-8 shadow-soft transition-transform duration-500 hover:-translate-y-1 md:p-10">
              <div className="flex items-start justify-between">
                <service.icon className="h-8 w-8 stroke-[1.2] text-primary" />
                <ArrowUpRight className="h-5 w-5 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </div>
              <h3 className="mt-12 font-display text-3xl">{service.title}</h3>
              <p className="mt-4 text-sm font-light leading-7 text-muted-foreground">{service.text}</p>
              <p className="mt-8 text-[10px] tracking-[0.18em] text-primary">ขอรายละเอียดบริการ →</p>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
