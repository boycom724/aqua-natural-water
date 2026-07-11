export function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-[1400px] px-6 py-16 md:px-12">
        <div className="grid gap-12 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="font-display text-3xl text-foreground">
              AQUA<span className="text-primary">.</span>
            </div>
            <p className="mt-4 max-w-sm text-sm font-light text-muted-foreground">
              น้ำดื่มบริสุทธิ์จากแหล่งน้ำแร่ธรรมชาติ ส่งตรงถึงคุณด้วยมาตรฐานสากล
            </p>
          </div>
          <div>
            <p className="mb-4 text-[10px] tracking-[0.24em] uppercase text-muted-foreground">
              ติดต่อ
            </p>
            <ul className="space-y-2 text-sm text-foreground">
              <li>hello@aqua.co.th</li>
              <li>02-000-0000</li>
              <li>กรุงเทพมหานคร</li>
            </ul>
          </div>
          <div>
            <p className="mb-4 text-[10px] tracking-[0.24em] uppercase text-muted-foreground">
              ติดตามเรา
            </p>
            <ul className="space-y-2 text-sm text-foreground">
              <li><a href="#" className="hover:text-primary">Instagram</a></li>
              <li><a href="#" className="hover:text-primary">Facebook</a></li>
              <li><a href="#" className="hover:text-primary">LINE Official</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-16 flex flex-col justify-between gap-4 border-t border-border pt-8 text-[10px] tracking-[0.2em] uppercase text-muted-foreground md:flex-row">
          <span>© 2026 AQUA. All rights reserved.</span>
          <span>Crafted with care in Thailand</span>
        </div>
      </div>
    </footer>
  );
}
