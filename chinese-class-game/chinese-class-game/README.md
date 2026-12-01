# Chinese Quest — เกมคำศัพท์ภาษาจีน HSK 1

เว็บแอป React + Vite + TypeScript + Supabase สำหรับนักเรียนและครู

## สิ่งที่มีในโครงงานนี้
- เข้าระบบนักเรียนด้วยห้องเรียน เลขที่ และ PIN (ต้องเปิด Anonymous Sign-in ใน Supabase)
- นักเรียนทำแบบฝึกหัด 6 ชุด ชุดละ 50 คำ ตามลำดับคำศัพท์ 1–300
- บันทึกคำตอบลงฐานข้อมูลทันที และมี unique constraint กันตอบซ้ำในข้อเดิม
- RPC ฝั่งฐานข้อมูลตรวจคำตอบและคำนวณคะแนน ไม่เชื่อคะแนนจาก browser
- นักเรียนกลับมาทำ attempt ที่ยังไม่เสร็จได้ และ attempt ที่เสร็จแล้วเริ่มซ้ำไม่ได้
- มีหน้าครูเริ่มต้นและ view สำหรับตารางคะแนน
- ตารางข้อมูลรองรับปีการศึกษา ภาคเรียน โปรไฟล์ถาวร และ enrollment แยกตามเทอม

> หมายเหตุ: ส่วน UI นี้เป็น MVP เริ่มต้น ยังต้องเพิ่มหน้าจัดการรายชื่อ/เลื่อนชั้น/เปลี่ยน PIN และนำเข้า-ส่งออก Excel ก่อนใช้จริงเต็มรูปแบบ

## เริ่มต้นใช้งานในเครื่อง
1. ติดตั้ง Node.js 20+
2. `npm install`
3. คัดลอก `.env.example` เป็น `.env` แล้วใส่ Supabase URL และ anon key
4. เปิด Supabase SQL Editor แล้วรัน `supabase/schema.sql`
5. เปิด Authentication → Providers แล้วเปิด Anonymous Sign-Ins
6. สร้างบัญชีครูผ่าน Supabase Authentication → Users แล้วเพิ่ม user id ลงตาราง `teacher_profiles`
7. เพิ่มปีการศึกษา/ภาคเรียน/ห้อง/นักเรียน/credential ผ่าน SQL หรือเครื่องมือจัดการฐานข้อมูล
8. `npm run dev`

## เพิ่มนักเรียนตัวอย่างผ่าน SQL
```sql
insert into academic_years(name,is_active) values ('2569',true);
insert into academic_terms(academic_year_id,name,is_active)
select id,'ภาคเรียนที่ 1',true from academic_years where name='2569';
insert into classes(class_name) values ('ม.4/1') on conflict do nothing;
-- สร้างโปรไฟล์และ PIN เริ่มต้น (ตัวอย่าง PIN 123456; เปลี่ยนก่อนใช้จริง)
with p as (insert into student_profiles(student_code,display_name) values ('S0001','นักเรียนตัวอย่าง') returning id),
c as (insert into student_credentials(student_profile_id,pin_hash) select id,crypt('123456',gen_salt('bf')) from p returning student_profile_id)
insert into student_enrollments(student_profile_id,academic_term_id,class_id,student_no)
select p.id,t.id,c.id,1 from p cross join academic_terms t cross join classes c
where t.is_active=true and c.class_name='ม.4/1';
```

## Deploy
- Push โฟลเดอร์นี้ขึ้น GitHub
- Import repository ใน Vercel
- ตั้ง Environment Variables: `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`
- Deploy

ห้ามใส่ Supabase service role key ใน frontend หรือ repository
