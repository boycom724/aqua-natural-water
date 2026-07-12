import { useState } from "react";
import { Plus } from "lucide-react";

const questions = [
  ["AQUA แตกต่างจากน้ำดื่มทั่วไปอย่างไร?", "เราเริ่มจากน้ำแร่ธรรมชาติจากชั้นหินลึก 200 เมตร ผ่านการกรอง 7 ขั้นตอนละเอียดถึง 0.02 ไมครอน และควบคุมคุณภาพทุกล็อตก่อนจัดส่ง"],
  ["มีบริการจัดส่งประจำสำหรับบ้านหรือไม่?", "มีบริการจัดส่งตามรอบทั้งรายสัปดาห์และรายเดือน สามารถเลือกขนาดและจำนวนที่เหมาะกับสมาชิกในบ้านได้"],
  ["รองรับการสั่งซื้อสำหรับโรงแรมและองค์กรหรือไม่?", "รองรับคำสั่งซื้อแบบ B2B สำหรับโรงแรม ร้านอาหาร สำนักงาน และงานอีเวนต์ ทีมงานจะช่วยวางแผนปริมาณและรอบส่งให้เหมาะสม"],
  ["บรรจุภัณฑ์สามารถรีไซเคิลได้หรือไม่?", "ขวดและฝาของเราสามารถเข้าสู่กระบวนการรีไซเคิลได้ โปรดแยกฉลาก บีบขวด และทิ้งลงถังรีไซเคิลที่เหมาะสม"],
];

export function FAQ() {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" className="py-32 md:py-44">
      <div className="mx-auto grid max-w-[1200px] gap-14 px-6 md:px-12 lg:grid-cols-[0.7fr_1.3fr]">
        <div>
          <p className="text-[10px] tracking-[0.32em] text-muted-foreground">— FAQ</p>
          <h2 className="mt-5 font-display text-[clamp(2.7rem,5vw,4.5rem)] leading-none">ทุกเรื่องที่ควรรู้<br /><span className="italic text-primary">ก่อนเปิดขวด</span></h2>
        </div>
        <div className="border-t border-border">
          {questions.map(([question, answer], index) => {
            const active = open === index;
            return <div key={question} className="border-b border-border">
              <button type="button" onClick={() => setOpen(active ? -1 : index)} aria-expanded={active} className="flex w-full items-center justify-between gap-6 py-6 text-left">
                <span className="font-display text-xl md:text-2xl">{question}</span>
                <Plus className={`h-5 w-5 shrink-0 text-primary transition-transform duration-300 ${active ? "rotate-45" : ""}`} />
              </button>
              <div className={`grid transition-[grid-template-rows] duration-500 ${active ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                <div className="overflow-hidden"><p className="max-w-2xl pb-7 text-sm font-light leading-7 text-muted-foreground">{answer}</p></div>
              </div>
            </div>;
          })}
        </div>
      </div>
    </section>
  );
}
