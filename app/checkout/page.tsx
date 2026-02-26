import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

export default function CheckoutPage() {
  return (
    <main className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6 grid gap-8 lg:grid-cols-3">
        <Card className="rounded-2xl bg-white shadow-sm p-6 lg:col-span-2">
          <h1 className="text-3xl md:text-5xl font-semibold">Checkout</h1>
          <p className="mt-2 text-sm text-[#6B6B6B]">
            Complete your purchase in three simple steps.
          </p>

          <div className="mt-8 space-y-6">
            <div className="grid gap-4 md:grid-cols-2">
              <Input placeholder="First name" />
              <Input placeholder="Last name" />
            </div>
            <Input placeholder="Email address" />
            <Input placeholder="Phone number" />
            <Input placeholder="Shipping address" />
            <div className="grid gap-4 md:grid-cols-2">
              <Input placeholder="City" />
              <Input placeholder="Postal code" />
            </div>
            <Button className="w-full rounded-full px-8 py-4 font-medium tracking-wide uppercase text-sm">
              Continue to Shipping
            </Button>
          </div>
        </Card>

        <Card className="rounded-2xl bg-white shadow-sm p-6">
          <h2 className="text-xl font-semibold">Order Summary</h2>
          <Separator className="my-4" />
          <div className="space-y-2 text-sm text-[#6B6B6B]">
            <div className="flex items-center justify-between">
              <span>Subtotal</span>
              <span>$2,450</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Shipping</span>
              <span>Complimentary</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Gift Wrapping</span>
              <span>$25</span>
            </div>
          </div>
          <Separator className="my-4" />
          <div className="flex items-center justify-between text-base font-semibold">
            <span>Total</span>
            <span>$2,475</span>
          </div>
          <Button className="mt-6 w-full rounded-full px-8 py-4 font-medium tracking-wide uppercase text-sm">
            Place Order
          </Button>
        </Card>
      </div>
    </main>
  );
}
