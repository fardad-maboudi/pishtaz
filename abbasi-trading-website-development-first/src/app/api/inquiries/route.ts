import { createInquiry } from "@/lib/data";
import { isValidIranMobile, toEn } from "@/lib/utils";

export const dynamic = "force-dynamic";

const TYPES = ["contact", "product", "service", "academy", "consult"];

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return Response.json({ ok: false, message: "درخواست نامعتبر است." }, { status: 400 });
  }

  const str = (v: unknown, max: number) =>
    typeof v === "string" ? v.trim().slice(0, max) : "";

  const name = str(body.name, 100);
  const phone = toEn(str(body.phone, 20)).replace(/[\s-]/g, "");
  const subject = str(body.subject, 150);
  const interest = str(body.interest, 200);
  const message = str(body.message, 2000);
  const source = str(body.source, 300);
  const type = TYPES.includes(str(body.type, 20)) ? str(body.type, 20) : "contact";

  const errors: Record<string, string> = {};
  if (name.length < 3) errors.name = "نام و نام خانوادگی را وارد کنید.";
  if (!isValidIranMobile(phone))
    errors.phone = "شماره موبایل معتبر وارد کنید (مثال: ۰۹۱۲۳۴۵۶۷۸۹).";
  if (message.length > 0 && message.length < 5)
    errors.message = "پیام شما بسیار کوتاه است.";

  if (Object.keys(errors).length) {
    return Response.json({ ok: false, errors }, { status: 422 });
  }

  try {
    await createInquiry({
      type,
      name,
      phone,
      subject: subject || undefined,
      interest: interest || undefined,
      message: message || undefined,
      source: source || undefined,
    });
    return Response.json({ ok: true });
  } catch {
    return Response.json(
      { ok: false, message: "ثبت درخواست با خطا مواجه شد. لطفاً دوباره تلاش کنید یا تماس بگیرید." },
      { status: 500 },
    );
  }
}
