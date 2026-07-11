# แผนสร้างเว็บไซต์น้ำดื่มพรีเมียม

เว็บไซต์ landing page ภาษาไทยสำหรับแบรนด์น้ำดื่ม สไตล์ editorial luxury ระดับ Awwwards — โทนขาว-ฟ้าน้ำแข็ง, typography ใหญ่, whitespace เยอะ, ภาพขวดน้ำเป็นพระเอก, animation นุ่มนวลแบบ cinematic

## Sections (single-page, scroll-driven)

1. **Nav** — โลโก้ซ้าย, เมนูกลาง (ผลิตภัณฑ์ / คุณภาพ / เรื่องราว / ติดต่อ), CTA "สั่งซื้อ" ขวา; โปร่งใส blur เมื่อ scroll
2. **Hero** — full-viewport, headline ไทยตัวใหญ่ "น้ำดื่ม / สะอาด ใส บริสุทธิ์", ขวดน้ำ hero shot ลอยกลาง, subtle parallax + fade-in, badge "100% Natural"
3. **Philosophy** — คำโปรยสั้น editorial-style, ตัวอักษร serif/display ผสม sans ไทย
4. **Quality pillars** — 4 การ์ด (สะอาดได้มาตรฐาน / ปลอดภัย / แหล่งน้ำธรรมชาติ / สมดุล pH) พร้อม icon เส้นบาง
5. **Source story** — split layout: ภาพภูเขา/ต้นน้ำ + เนื้อหาเรื่องแหล่งน้ำจากชั้นหินลึก
6. **Product showcase** — ขวดน้ำหลายขนาด (330/600/1500 ml) การ์ดพรีเมียม
7. **Numbers** — สถิติใหญ่ (pH 7.4, TDS, ปีที่ก่อตั้ง ฯลฯ) typography-first
8. **Testimonials** — คำรับรองสั้น 2-3 quote
9. **CTA band** — "ดื่มดี...ทุกวัน เพื่อสุขภาพที่ดีของคุณ" + ปุ่มสั่งซื้อ
10. **Footer** — minimal, ข้อมูลติดต่อ + social

## Design system

- **สี:** พื้นขาว off-white `#fafbfc`, ฟ้าน้ำแข็ง `#e8f0f8` → `#6ba3c8`, primary น้ำเงินเข้ม `#0c2340`, accent `#2e6b8a` (Arctic Frost palette)
- **Typography:** heading `Instrument Serif` (EN) + `IBM Plex Sans Thai` weight 600 สำหรับไทย; body `IBM Plex Sans Thai` 400. โหลดผ่าน `<link>` ใน `__root.tsx`
- **Motion:** fade + slight translate on scroll (Motion for React), parallax เบา ๆ บน hero, hover scale บนการ์ด
- **Spacing:** generous — section padding `py-32`, container max-w 1280

## Assets

- Hero: generate ภาพขวดน้ำใสบนพื้นหลังภูเขา/น้ำสาด (premium product photography)
- Source: ภาพภูเขาน้ำแข็ง/ต้นน้ำ cinematic
- Product: ภาพขวด 3 ขนาดพื้นหลังโปร่ง
- ไม่ใช้ภาพอ้างอิงที่ user upload โดยตรง (เป็น reference)

## Technical

- แก้ `src/routes/index.tsx` เป็นหน้าจริง แบ่งเป็น component ย่อยใน `src/components/landing/`
- อัปเดต `head()` ใน root: title "น้ำดื่ม — สะอาด ใส บริสุทธิ์" + description ภาษาไทย + og tags
- ใส่ tokens ใน `src/styles.css` (@theme), map สี Arctic Frost
- ติดตั้ง `motion` สำหรับ animation
- lang="th" ใน `<html>`

## Out of scope (รอบนี้)

- ระบบตะกร้า/ชำระเงินจริง (ปุ่มสั่งซื้อ scroll ไป CTA/ลิงก์ mailto)
- CMS / backend
- multi-language

ถ้าอยากเพิ่มระบบสั่งซื้อจริง (Shopify) หรือหลายภาษา บอกได้หลัง approve แผนนี้ครับ   