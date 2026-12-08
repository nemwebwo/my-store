import { Elysia } from "elysia";

import { auth } from "@/lib/auth";

export const meRoutes = new Elysia().get("/me", async ({ request, status }) => {
  // Better Auth อ่าน cookie session จาก header แล้วไปหาใน database ว่าเป็นของใคร
  const session = await auth.api.getSession({ headers: request.headers });

  // ไม่มี cookie, cookie ปลอม, หรือออกจากระบบไปแล้ว → ไม่รู้ว่าเป็นใคร
  if (!session) return status(401, { error: "ยังไม่ได้เข้าสู่ระบบ" });

  // ส่งกลับเฉพาะที่หน้าเว็บใช้ ไม่ส่งทั้งก้อน
  const { id, name, email } = session.user;
  return { id, name, email };
});