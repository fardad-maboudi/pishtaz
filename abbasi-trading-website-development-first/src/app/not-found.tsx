import { ButtonLink, Container } from "@/components/ui";

export default function NotFound() {
  return (
    <Container className="py-32 text-center">
      <p className="text-8xl font-black text-brand/20">۴۰۴</p>
      <h1 className="mt-4 text-3xl font-black">صفحه‌ای که دنبالش بودید پیدا نشد</h1>
      <p className="mx-auto mt-4 max-w-md leading-8 text-ink-soft">
        ممکن است نشانی تغییر کرده باشد. از کاتالوگ محصولات استفاده کنید یا با کارشناسان ما تماس بگیرید.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <ButtonLink href="/">بازگشت به خانه</ButtonLink>
        <ButtonLink href="/products" variant="secondary">کاتالوگ محصولات</ButtonLink>
      </div>
    </Container>
  );
}
