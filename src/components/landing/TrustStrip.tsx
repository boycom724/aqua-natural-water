import { Award, Leaf, ShieldCheck, Sparkles } from "lucide-react";

const credentials = [
  { icon: ShieldCheck, title: "ISO 22000", detail: "ระบบความปลอดภัยอาหาร" },
  { icon: Award, title: "อย. รับรอง", detail: "ตรวจสอบได้ทุกล็อต" },
  { icon: Sparkles, title: "7-Stage Pure", detail: "กระบวนการกรอง 7 ขั้นตอน" },
  { icon: Leaf, title: "Responsible", detail: "บรรจุภัณฑ์รีไซเคิลได้" },
];

export function TrustStrip() {
  return (
    <section aria-label="มาตรฐานและการรับรอง" className="border-y border-border bg-card">
      <div className="mx-auto grid max-w-[1400px] grid-cols-2 px-6 md:grid-cols-4 md:px-12">
        {credentials.map((item) => (
          <div key={item.title} className="flex items-center gap-4 border-border px-2 py-7 even:border-l md:border-l md:px-7 md:first:border-l-0">
            <item.icon className="h-5 w-5 shrink-0 stroke-[1.3] text-primary" />
            <div>
              <p className="text-xs font-medium tracking-[0.08em] text-foreground">{item.title}</p>
              <p className="mt-1 text-[10px] text-muted-foreground">{item.detail}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
