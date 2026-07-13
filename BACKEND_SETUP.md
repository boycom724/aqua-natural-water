# AQUA Back Office Setup

ระบบหลังบ้านอยู่ที่ `/admin` และฟอร์มคำสั่งซื้ออยู่ที่ `/order`

## เชื่อม Lovable Cloud / Supabase

1. เปิด Cloud สำหรับโปรเจกต์ใน Lovable
2. รันไฟล์ `supabase/migrations/202607130001_cms_and_orders.sql` ใน SQL Editor
3. ตรวจว่าค่าต่อไปนี้ถูกตั้งใน Environment ของโปรเจกต์แล้ว
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_PUBLISHABLE_KEY`
4. เปิด `/admin` แล้วเลือก “ตั้งค่าครั้งแรก — สร้างผู้ดูแล”
5. ยืนยันอีเมล จากนั้นเปิดตาราง `profiles` และตั้ง `is_admin` ของบัญชีเจ้าของเป็น `true`
6. กลับมาเข้าสู่ระบบที่ `/admin`

> เพื่อความปลอดภัย บัญชีใหม่จะไม่ได้สิทธิ์ผู้ดูแลอัตโนมัติ

## สิ่งที่ migration สร้าง

- `profiles` — สิทธิ์ผู้ดูแล
- `site_content` — ข้อความและรูปภาพเว็บไซต์
- `products` — สินค้า ราคา สต็อก และสถานะเผยแพร่
- `orders` / `order_items` — คำสั่งซื้อและรายการสินค้า
- Storage bucket `website-images`
- Row Level Security และฟังก์ชัน `place_order` สำหรับคำนวณราคาฝั่งเซิร์ฟเวอร์
