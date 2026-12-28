import { NextResponse } from "next/server";
import { db } from "@/db";
import { inquiries } from "@/db/schema";

type Payload = {
  fullName?: unknown;
  phone?: unknown;
  subject?: unknown;
  productInterest?: unknown;
  message?: unknown;
  source?: unknown;
};

const asText = (value: unknown, max = 240) =>
  typeof value === "string" ? value.trim().slice(0, max) : "";

export async function POST(request: Request) {
  let payload: Payload;
  try {
    payload = (await request.json()) as Payload;
  } catch {
    return NextResponse.json({ ok: false, error: "درخواست نامعتبر است." }, { status: 400 });
  }

  const fullName = asText(payload.fullName, 160);
  const phone = asText(payload.phone, 40);
  const subject = asText(payload.subject, 200);
  const productInterest = asText(payload.productInterest, 240);
  const message = asText(payload.message, 4000);
  const source = asText(payload.source, 120) || "website";

  const errors: Record<string, string> = {};
  if (fullName.length < 3) errors.fullName = "نام و نام خانوادگی الزامی است.";
  if (phone.replace(/\D/g, "").length < 10) errors.phone = "شماره تماس معتبر وارد کنید.";
  if (message.length < 10) errors.message = "متن درخواست کوتاه است.";

  if (Object.keys(errors).length) {
    return NextResponse.json({ ok: false, errors }, { status: 422 });
  }

  try {
    const [row] = await db
      .insert(inquiries)
      .values({
        fullName,
        phone,
        subject: subject || null,
        productInterest: productInterest || null,
        message,
        source,
      })
      .returning({ id: inquiries.id });

    return NextResponse.json({ ok: true, id: row?.id ?? null }, { status: 201 });
  } catch {
    return NextResponse.json(
      { ok: false, error: "ثبت درخواست با خطا مواجه شد." },
      { status: 500 },
    );
  }
}
