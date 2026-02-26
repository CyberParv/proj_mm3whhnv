import Image from "next/image";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";

export default function ProductDetailPage() {
  return (
    <main className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 grid gap-12 lg:grid-cols-2">
        <div className="relative h-[520px] w-full">
          <Image
            src="/images/gallery-1.jpg"
            alt="BLAND signature handbag"
            fill
            className="object-cover rounded-2xl"
          />
        </div>
        <div>
          <Badge className="uppercase tracking-wide">New Arrival</Badge>
          <h1 className="mt-4 text-3xl md:text-5xl font-semibold">
            The Minimalist Tote
          </h1>
          <p className="mt-2 text-lg text-[#6B6B6B]">
            Understated elegance with a structured silhouette and supple Italian
            leather.
          </p>
          <p className="mt-6 text-2xl font-semibold">$2,450</p>
          <Button className="mt-6 w-full rounded-full px-8 py-4 font-medium tracking-wide uppercase text-sm">
            Add to Bag
          </Button>
          <Separator className="my-8" />
          <div className="space-y-6">
            {[
              {
                title: "Description",
                body:
                  "Designed to carry everything you need while maintaining a sleek silhouette.",
              },
              {
                title: "Materials & Care",
                body:
                  "Full-grain Italian leather with a natural finish. Store in the dust bag when not in use.",
              },
              {
                title: "Dimensions",
                body: "16\" W x 11\" H x 6\" D. Handle drop: 9\".",
              },
              {
                title: "Shipping & Returns",
                body:
                  "Complimentary express shipping. 30-day returns on unworn items.",
              },
            ].map((section) => (
              <Card
                key={section.title}
                className="rounded-2xl bg-white shadow-sm p-6"
              >
                <h3 className="text-lg font-semibold">{section.title}</h3>
                <p className="mt-2 text-sm text-[#6B6B6B]">{section.body}</p>
              </Card>
            ))}
          </div>
        </div>
      </div>

      <section className="mt-24 bg-[#F5F3F0] py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="text-3xl md:text-5xl font-semibold">
            You May Also Love
          </h2>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 4 }).map((_, index) => (
              <Card
                key={`related-${index}`}
                className="rounded-2xl bg-white shadow-sm hover:shadow-xl transition-all duration-500 p-6"
              >
                <div className="h-40 w-full rounded-2xl bg-[#E8E4DF]" />
                <h3 className="mt-4 text-lg font-semibold">
                  Signature Leather Bag
                </h3>
                <p className="text-sm text-[#6B6B6B]">$1,890</p>
                <Button className="mt-4 w-full rounded-full px-6 py-3 text-xs uppercase tracking-wide">
                  Quick Add
                </Button>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
