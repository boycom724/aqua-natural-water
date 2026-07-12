# แผนเปลี่ยนภาพ droplet-macro.jpg

## เป้าหมาย
แทนที่ภาพหยดน้ำ/n้ำตกกระทบเดิมใน `src/assets/droplet-macro.jpg` ด้วยภาพใหม่ที่สมจริงกว่า — เน้นน้ำตกกระทบพื้นผิว (crown splash) บนพื้นหลังมืด เพื่อให้เห็นความโปร่งแสงของน้ำชัดเจน

## ขั้นตอน

1. **สร้างภาพใหม่**
   - ใช้ `imagegen--generate_image` สร้างภาพน้ำตกกระทบพื้นผิวสไตล์ premium product photography
   - Prompt เน้น: น้ำใส โปร่งแสง ละอองน้ำละเอียด แสงสะท้อนบนผิวน้ำ พื้นหลังมืดสม่ำเสมอ (near-black หรือ deep navy)
   - ขนาดสี่เหลี่ยมตั้ง (portrait) เพราะ inset ใน Source.tsx ใช้ ratio ประมาณ 4:5

2. **แทนที่ asset เดิม**
   - เขียนไฟล์ทับ `src/assets/droplet-macro.jpg`
   - ไม่ต้องเปลี่ยนชื่อ import เพื่อให้ `Source.tsx` ทำงานต่อได้ทันที

3. **ปรับ inset ให้เข้ากับพื้นหลังมืด**
   - ตรวจสอบ `Source.tsx` ว่า wrapper ของ inset มี shadow/rounded ที่เหมาะสมกับภาพมืดหรือไม่
   - ถำจำเป็น ปรับ border-radius หรือ shadow ให้ภาพใหม่ลอยเด่นขึ้นบน section สีอ่อน

4. **ตรวจสอบผลลัพธ์**
   - ดู preview ในส่วน Source section
   - ยืนยันว่าภาพใหม่สมจริง น้ำดูโปร่งแสง และ blend เข้ากับ layout

## สิ่งที่ไม่ทำในแผนนี้
- ไม่เปลี่ยนเนื้อหาหรือโครงสร้าง Source section
- ไม่เปลี่ยนภาพอื่น (hero-bottle, source-mountain, products-lineup)
- ไม่เพิ่ม animation หรือ interaction ใหม่