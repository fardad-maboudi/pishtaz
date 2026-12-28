export const faDigits = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];

export function toFa(input: string | number): string {
  return String(input).replace(/\d/g, (digit) => faDigits[Number(digit)]);
}

export function faNumber(value: number): string {
  return toFa(new Intl.NumberFormat("en-US").format(value));
}

export function faDate(value: Date | string): string {
  const date = typeof value === "string" ? new Date(value) : value;
  return new Intl.DateTimeFormat("fa-IR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(date);
}

export function readingTime(minutes: number): string {
  return `${toFa(minutes)} دقیقه مطالعه`;
}

export const phone = "09116532415";
export const phoneDisplay = toFa("09116532415");
export const phoneHref = `tel:+98${phone.slice(1)}`;
