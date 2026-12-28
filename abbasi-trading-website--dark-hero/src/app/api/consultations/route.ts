import { NextResponse } from "next/server";
import { db } from "@/db";
import { consultationRequests } from "@/db/schema";

const VALID_FIELDS = new Set(["تعمیرگاه", "کارواش", "دیتیلینگ", "صافکاری PDR"]);

const PERSIAN_DIGITS = "۰۱۲۳۴۵۶۷۸۹";
const ARABIC_DIGITS = "٠١٢٣٤٥٦٧٨٩";

function normalizeDigits(input: string): string {
  return input
    .replace(/[۰-۹]/g, (d) => String(PERSIAN_DIGITS.indexOf(d)))
    .replace(/[٠-٩]/g, (d) => String(ARABIC_DIGITS.indexOf(d)))
    .replace(/[\s()+-]/g, "");
}

export async function POST(request: Request) {
  try {
    const body: unknown = await request.json().catch(() => null);

    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { ok: false, error: "درخواست ارسالی نامعتبر است." },
        { status: 400 }
      );
    }

    const { name, phone, field } = body as Record<string, unknown>;

    if (typeof name !== "string" || name.trim().length < 2) {
      return NextResponse.json(
        { ok: false, error: "لطفاً نام و نام خانوادگی را کامل وارد کنید." },
        { status: 400 }
      );
    }

    const normalizedPhone =
      typeof phone === "string" ? normalizeDigits(phone) : "";

    if (!/^09\d{9}$/.test(normalizedPhone)) {
      return NextResponse.json(
        {
          ok: false,
          error: "شماره تماس معتبر نیست؛ نمونه صحیح: ۰۹۱۲۳۴۵۶۷۸۹",
        },
        { status: 400 }
      );
    }

    if (typeof field !== "string" || !VALID_FIELDS.has(field)) {
      return NextResponse.json(
        { ok: false, error: "حوزه فعالیت خود را انتخاب کنید." },
        { status: 400 }
      );
    }

    await db.insert(consultationRequests).values({
      name: name.trim().slice(0, 120),
      phone: normalizedPhone,
      field,
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[consultations] insert failed:", error);
    return NextResponse.json(
      {
        ok: false,
        error: "خطای سرور در ثبت درخواست؛ لطفاً تلفنی تماس بگیرید.",
      },
      { status: 500 }
    );
  }
}
