"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useEffect, useState } from "react";
import { Button, EmptyState, Input, Select } from "@/components/ui";
import { api } from "@/lib/api";
import { useCart } from "@/lib/providers";
import type { Painting } from "@/types";

export function CheckoutForm() {
  const router = useRouter();
  const { items, clearCart, discountCode, discountApplied } = useCart();
  const [paintings, setPaintings] = useState<Painting[]>([]);
  const [loading, setLoading] = useState(false);
  const [paymentFailed, setPaymentFailed] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [form, setForm] = useState({
    email: "",
    fullName: "",
    line1: "",
    line2: "",
    city: "",
    state: "",
    postalCode: "",
    country: "",
    phone: "",
    paymentMethod: "card" as "card" | "bank" | "cod",
  });

  useEffect(() => {
    api.getPaintings().then(setPaintings);
  }, []);

  if (items.length === 0 && !paymentFailed) {
    return (
      <EmptyState
        title="[Nothing to checkout]"
        description="[Empty checkout description]"
        actionLabel="[Browse paintings]"
        actionHref="/shop"
      />
    );
  }

  function update(field: string, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: "" }));
  }

  function validate() {
    const next: Record<string, string> = {};
    if (!form.email.includes("@")) next.email = "[Valid email required]";
    if (!form.fullName) next.fullName = "[Required]";
    if (!form.line1) next.line1 = "[Required]";
    if (!form.city) next.city = "[Required]";
    if (!form.postalCode) next.postalCode = "[Required]";
    if (!form.country) next.country = "[Required]";
    if (!form.phone) next.phone = "[Required]";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setPaymentFailed(false);
    if (!validate()) return;

    setLoading(true);
    try {
      const orderItems = items
        .map((item) => {
          const painting = paintings.find((p) => p.id === item.paintingId);
          const variant = painting?.variants.find((v) => v.id === item.variantId);
          if (!painting || !variant) return null;
          return {
            paintingId: item.paintingId,
            variantId: item.variantId,
            title: painting.title,
            variantLabel: variant.label,
            priceLabel: variant.priceLabel,
            quantity: item.quantity,
          };
        })
        .filter(Boolean) as {
        paintingId: string;
        variantId: string;
        title: string;
        variantLabel: string;
        priceLabel: string;
        quantity: number;
      }[];

      const order = await api.createOrder(
        {
          email: form.email,
          shippingAddress: {
            fullName: form.fullName,
            line1: form.line1,
            line2: form.line2,
            city: form.city,
            state: form.state,
            postalCode: form.postalCode,
            country: form.country,
            phone: form.phone,
          },
          paymentMethod: form.paymentMethod,
          discountCode: discountApplied ? discountCode : undefined,
        },
        orderItems,
      );

      sessionStorage.setItem("last-order", JSON.stringify(order));
      clearCart();
      router.push(`/order/confirmation?id=${order.id}`);
    } catch {
      setPaymentFailed(true);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-12 lg:grid-cols-12" noValidate>
      <div className="space-y-10 lg:col-span-7">
        {paymentFailed && (
          <div
            className="border border-brass bg-wall-muted/60 px-5 py-4"
            role="alert"
          >
            <p className="label-caps text-brass">[Payment failed]</p>
            <p className="mt-2 text-sm text-ink-soft">
              [Payment failed message — please try again]
            </p>
          </div>
        )}

        <section>
          <h2 className="font-display text-2xl">[Contact]</h2>
          <div className="mt-5">
            <Input
              label="[Email]"
              type="email"
              value={form.email}
              onChange={(e) => update("email", e.target.value)}
              error={errors.email}
              required
            />
          </div>
        </section>

        <section>
          <h2 className="font-display text-2xl">[Shipping Address]</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <Input
                label="[Full name]"
                value={form.fullName}
                onChange={(e) => update("fullName", e.target.value)}
                error={errors.fullName}
              />
            </div>
            <div className="sm:col-span-2">
              <Input
                label="[Address line 1]"
                value={form.line1}
                onChange={(e) => update("line1", e.target.value)}
                error={errors.line1}
              />
            </div>
            <div className="sm:col-span-2">
              <Input
                label="[Address line 2]"
                value={form.line2}
                onChange={(e) => update("line2", e.target.value)}
              />
            </div>
            <Input
              label="[City]"
              value={form.city}
              onChange={(e) => update("city", e.target.value)}
              error={errors.city}
            />
            <Input
              label="[State / Region]"
              value={form.state}
              onChange={(e) => update("state", e.target.value)}
            />
            <Input
              label="[Postal code]"
              value={form.postalCode}
              onChange={(e) => update("postalCode", e.target.value)}
              error={errors.postalCode}
            />
            <Input
              label="[Country]"
              value={form.country}
              onChange={(e) => update("country", e.target.value)}
              error={errors.country}
            />
            <div className="sm:col-span-2">
              <Input
                label="[Phone]"
                value={form.phone}
                onChange={(e) => update("phone", e.target.value)}
                error={errors.phone}
              />
            </div>
          </div>
        </section>

        <section>
          <h2 className="font-display text-2xl">[Payment Options]</h2>
          <div className="mt-5">
            <Select
              label="[Payment method]"
              value={form.paymentMethod}
              onChange={(e) =>
                update("paymentMethod", e.target.value as typeof form.paymentMethod)
              }
              options={[
                { value: "card", label: "[Card]" },
                { value: "bank", label: "[Bank transfer]" },
                { value: "cod", label: "[Cash on delivery]" },
              ]}
            />
            <p className="mt-3 text-xs text-ink-soft">
              [Payment form fields placeholder — integrate gateway later]
            </p>
          </div>
        </section>
      </div>

      <aside className="lg:col-span-5">
        <div className="border border-stone-line p-6 lg:sticky lg:top-28">
          <h2 className="font-display text-2xl">[Summary]</h2>
          <ul className="mt-5 space-y-3 text-sm">
            {items.map((item) => {
              const painting = paintings.find((p) => p.id === item.paintingId);
              return (
                <li
                  key={`${item.paintingId}-${item.variantId}`}
                  className="flex justify-between gap-3"
                >
                  <span className="text-ink-soft">
                    {painting?.title ?? "[Painting Title]"} × {item.quantity}
                  </span>
                  <span>[Price]</span>
                </li>
              );
            })}
          </ul>
          <dl className="mt-6 space-y-3 border-t border-stone-line pt-4 text-sm">
            <div className="flex justify-between">
              <dt className="text-ink-soft">[Subtotal]</dt>
              <dd>[Subtotal]</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-ink-soft">[Tax]</dt>
              <dd>[Tax]</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-ink-soft">[Shipping]</dt>
              <dd>[Shipping]</dd>
            </div>
            <div className="flex justify-between font-medium">
              <dt>[Total]</dt>
              <dd>[Total]</dd>
            </div>
          </dl>
          <Button type="submit" fullWidth className="mt-8" loading={loading}>
            [Place Order]
          </Button>
          <Link href="/cart" className="mt-4 block text-center label-caps link-underline">
            [Return to cart]
          </Link>
        </div>
      </aside>
    </form>
  );
}
