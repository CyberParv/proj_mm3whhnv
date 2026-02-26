import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

export default function CartPage() {
  return (
    <main className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <h1 className="text-3xl md:text-5xl font-semibold">Shopping Bag</h1>
        <div className="mt-12 grid gap-8 lg:grid-cols-3">
          <Card className="rounded-2xl bg-white shadow-sm p-6 lg:col-span-2">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-semibold">Your Items</h2>
                <p className="text-sm text-[#6B6B6B]">
                  Your shopping bag is empty
                </p>
              </div>
              <Button variant="outline">Continue Shopping</Button>
            </div>
          </Card>
          <Card className="rounded-2xl bg-white shadow-sm p-6">
            <h2 className="text-xl font-semibold">Summary</h2>
            <Separator className="my-4" />
            <div className="flex items-center justify-between text-sm text-[#6B6B6B]">
              <span>Subtotal</span>
              <span>$0</span>
            </div>
            <div className="mt-2 flex items-center justify-between text-sm text-[#6B6B6B]">
              <span>Shipping</span>
              <span>Calculated at checkout</span>
            </div>
            <Button className="mt-6 w-full rounded-full px-8 py-4 font-medium tracking-wide uppercase text-sm">
              Proceed to Checkout
            </Button>
          </Card>
        </div>

        <section className="mt-24">
          <h2 className="text-2xl md:text-4xl font-semibold">
            Complete Your Collection
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 4 }).map((_, index) => (
              <Card
                key={`cart-reco-${index}`}
                className="rounded-2xl bg-white shadow-sm hover:shadow-xl transition-all duration-500 p-6"
              >
                <div className="h-36 w-full rounded-2xl bg-[#F5F3F0]" />
                <h3 className="mt-4 text-lg font-semibold">
                  Minimalist Leather Bag
                </h3>
                <p className="text-sm text-[#6B6B6B]">$1,650</p>
                <Button className="mt-4 w-full rounded-full px-6 py-3 text-xs uppercase tracking-wide">
                  Quick Add
                </Button>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
