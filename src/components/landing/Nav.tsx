import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const links = [
    ["แนวคิด", "#philosophy"],
    ["คุณภาพ", "#quality"],
    ["กระบวนการ", "#process"],
    ["ผลิตภัณฑ์", "#products"],
    ["คำถาม", "#faq"],
  ];

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-background/70 backdrop-blur-xl border-b border-border/60"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-5 md:px-12">
        <a href="#top" className="font-display text-2xl tracking-tight text-foreground">
          AQUA
          <span className="text-primary">.</span>
        </a>

        <nav className="hidden items-center gap-8 text-[11px] tracking-[0.16em] text-muted-foreground lg:flex">
          {links.map(([label, href]) => (
            <a key={href} href={href} className="transition-colors hover:text-foreground">{label}</a>
          ))}
        </nav>

        <a
          href="#products"
          className="group hidden items-center gap-2 rounded-full border border-foreground/80 px-5 py-2.5 text-[10px] tracking-[0.24em] uppercase text-foreground transition-all hover:bg-foreground hover:text-background sm:inline-flex"
        >
          สั่งซื้อ
          <span className="transition-transform group-hover:translate-x-0.5">→</span>
        </a>
        <button
          type="button"
          aria-label={open ? "ปิดเมนู" : "เปิดเมนู"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-foreground/20 text-foreground lg:hidden"
        >
          {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>
      <div className={`absolute inset-x-0 top-full overflow-hidden bg-background/95 backdrop-blur-xl transition-all duration-500 lg:hidden ${open ? "max-h-screen border-b border-border opacity-100" : "max-h-0 opacity-0"}`}>
        <nav className="flex flex-col px-6 py-8">
          {links.map(([label, href], index) => (
            <a key={href} href={href} onClick={() => setOpen(false)} className="flex items-center justify-between border-b border-border py-4 font-display text-2xl text-foreground">
              {label}<span className="font-sans text-[10px] text-muted-foreground">0{index + 1}</span>
            </a>
          ))}
          <a href="#contact" onClick={() => setOpen(false)} className="mt-6 rounded-full bg-foreground px-6 py-4 text-center text-xs tracking-[0.2em] text-background">ติดต่อและสั่งซื้อ</a>
        </nav>
      </div>
    </header>
  );
}
