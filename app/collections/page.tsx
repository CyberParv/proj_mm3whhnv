import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/select";

export default function CollectionsPage() {
  return (
    <main className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center">
          <p className="text-sm uppercase tracking-[0.2em] text-[#6B6B6B]">
            All Collections
          </p>
          <h1 className="mt-4 text-3xl md:text-5xl font-semibold">
            Timeless designs for the modern woman
          </h1>
        </div>

        <div className="mt-12 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-3">
            <Button variant="outline">Category</Button>
            <Button variant="outline">Color</Button>
            <Button variant="outline">Price</Button>
            <Button variant="outline">Size</Button>
          </div>
          <div className="w-full md:w-64">
            <Select />
          </div>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 8 }).map((_, index) => (
            <Card
              key={`product-${index}`}
              className="rounded-2xl bg-white shadow-sm hover:shadow-xl transition-all duration-500 p-6"
            >
              <div className="h-40 w-full rounded-2xl bg-[#F5F3F0]" />
              <h3 className="mt-4 text-lg font-semibold">
                Signature Leather Bag
              </h3>
              <p className="text-sm text-[#6B6B6B]">From $980</p>
              <Button className="mt-4 w-full rounded-full px-6 py-3 text-xs uppercase tracking-wide">
                View Details
              </Button>
            </Card>
          ))}
        </div>
      </div>
    </main>
  );
}
