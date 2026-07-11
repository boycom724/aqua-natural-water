import { useEffect, useState } from "react";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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

        <nav className="hidden items-center gap-10 text-xs tracking-[0.18em] uppercase text-muted-foreground md:flex">
          <a href="#philosophy" className="hover:text-foreground transition-colors">แนวคิด</a>
          <a href="#quality" className="hover:text-foreground transition-colors">คุณภาพ</a>
          <a href="#source" className="hover:text-foreground transition-colors">แหล่งน้ำ</a>
          <a href="#products" className="hover:text-foreground transition-colors">ผลิตภัณฑ์</a>
          <a href="#contact" className="hover:text-foreground transition-colors">ติดต่อ</a>
        </nav>

        <a
          href="#products"
          className="group inline-flex items-center gap-2 rounded-full border border-foreground/80 px-5 py-2.5 text-[10px] tracking-[0.24em] uppercase text-foreground transition-all hover:bg-foreground hover:text-background"
        >
          สั่งซื้อ
          <span className="transition-transform group-hover:translate-x-0.5">→</span>
        </a>
      </div>
    </header>
  );
}
