import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="font-display text-7xl text-foreground">404</h1>
        <p className="mt-4 text-sm tracking-widest uppercase text-muted-foreground">
          ไม่พบหน้าที่ค้นหา
        </p>
        <div className="mt-8">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-full bg-foreground px-6 py-3 text-xs tracking-[0.2em] uppercase text-background transition-colors hover:bg-primary"
          >
            กลับหน้าแรก
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="font-display text-3xl text-foreground">เกิดข้อผิดพลาด</h1>
        <p className="mt-3 text-sm text-muted-foreground">
          ระบบไม่สามารถโหลดหน้านี้ได้ กรุณาลองใหม่อีกครั้ง
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="rounded-full bg-foreground px-6 py-3 text-xs tracking-[0.2em] uppercase text-background hover:bg-primary"
          >
            ลองใหม่
          </button>
          <a
            href="/"
            className="rounded-full border border-border px-6 py-3 text-xs tracking-[0.2em] uppercase text-foreground hover:bg-muted"
          >
            หน้าแรก
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "AQUA — น้ำดื่มบริสุทธิ์จากแหล่งน้ำธรรมชาติ" },
      {
        name: "description",
        content:
          "AQUA น้ำดื่มพรีเมียมจากแหล่งน้ำแร่ธรรมชาติชั้นหินลึก สะอาด ใส บริสุทธิ์ สมดุล pH เพื่อสุขภาพที่ดีทุกวัน",
      },
      { property: "og:title", content: "AQUA — น้ำดื่มบริสุทธิ์จากแหล่งน้ำธรรมชาติ" },
      {
        property: "og:description",
        content: "AQUA น้ำดื่มพรีเมียมจากแหล่งน้ำแร่ธรรมชาติชั้นหินลึก สะอาด ใส บริสุทธิ์ สมดุล pH เพื่อสุขภาพที่ดีทุกวัน",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "AQUA — น้ำดื่มบริสุทธิ์จากแหล่งน้ำธรรมชาติ" },
      { name: "twitter:description", content: "AQUA น้ำดื่มพรีเมียมจากแหล่งน้ำแร่ธรรมชาติชั้นหินลึก สะอาด ใส บริสุทธิ์ สมดุล pH เพื่อสุขภาพที่ดีทุกวัน" },
      { property: "og:image", content: "https://storage.googleapis.com/gpt-engineer-file-uploads/wpq3vEFJ8EUUSsA440vlJHKIG493/social-images/social-1783786474545-72787a29-7f68-4e13-b438-47893109b321.webp" },
      { name: "twitter:image", content: "https://storage.googleapis.com/gpt-engineer-file-uploads/wpq3vEFJ8EUUSsA440vlJHKIG493/social-images/social-1783786474545-72787a29-7f68-4e13-b438-47893109b321.webp" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=IBM+Plex+Sans+Thai:wght@300;400;500;600;700&display=swap",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="th">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <Outlet />
    </QueryClientProvider>
  );
}
