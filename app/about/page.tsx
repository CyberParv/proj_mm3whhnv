import Image from "next/image";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import HeroAurora from "@/components/HeroAurora";
import FeaturesCards3D from "@/components/FeaturesCards3D";
import CTABanner from "@/components/CTABanner";

export default function AboutPage() {
  return (
    <main className="flex flex-col">
      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <HeroAurora
            badge="Our Story"
            title="The Art of Restraint"
            subtitle="Founded in 2019, BLAND was born from a simple belief: the most powerful statement is often the quietest one."
            primaryCta={{ label: "Shop Now", href: "/collections" }}
            secondaryCta={{ label: "Contact", href: "/contact" }}
          />
        </div>
      </section>

      <section className="bg-[#F5F3F0] py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-6 grid gap-12 lg:grid-cols-2 items-center">
          <div>
            <h2 className="text-3xl md:text-5xl font-semibold">
              A Vision Realized
            </h2>
            <p className="mt-6 text-base md:text-lg text-[#6B6B6B]">
              After 15 years designing for the world&apos;s most prestigious
              fashion houses, founder Elena Marchetti grew tired of the
              industry&apos;s obsession with logos and trends. She dreamed of
              creating bags that would be cherished for decades—pieces that
              spoke through quality, not branding. In 2019, she partnered with a
              third-generation Florentine leather workshop to bring BLAND to
              life.
            </p>
            <p className="mt-4 text-sm uppercase tracking-[0.2em] text-[#6B6B6B]">
              Elena Marchetti, Founder
            </p>
            <Button className="mt-8 rounded-full px-8 py-4 font-medium tracking-wide uppercase text-sm">
              Meet the Atelier
            </Button>
          </div>
          <div className="relative h-96 w-full">
            <Image
              src="/images/about.jpg"
              alt="Founder portrait"
              fill
              className="object-cover rounded-2xl"
            />
          </div>
        </div>
      </section>

      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <FeaturesCards3D
            badge="Our Principles"
            title="Designed for longevity"
            features={[
              {
                icon: "Clock",
                title: "Timeless Over Trendy",
                description:
                  "Pieces designed to last decades, not seasons.",
              },
              {
                icon: "Scissors",
                title: "Craft Over Commerce",
                description:
                  "Small batches, signed by each artisan who completes a piece.",
              },
              {
                icon: "Feather",
                title: "Substance Over Show",
                description:
                  "No visible logos—just exceptional leather and construction.",
              },
              {
                icon: "Leaf",
                title: "Sustainability Over Speed",
                description:
                  "Eco-conscious tanneries and 100% recyclable packaging.",
              },
            ]}
          />
        </div>
      </section>

      <section className="bg-[#F5F3F0] py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center">
            <p className="text-sm uppercase tracking-[0.2em] text-[#6B6B6B]">
              Inside Our Atelier
            </p>
            <h2 className="mt-4 text-3xl md:text-5xl font-semibold">
              Florence, Italy
            </h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                src: "/images/gallery-1.jpg",
                caption: "Hand-selecting the finest leathers",
              },
              {
                src: "/images/team.jpg",
                caption: "Precision cutting by master craftsmen",
              },
              {
                src: "/images/about.jpg",
                caption: "Traditional saddle stitching",
              },
              {
                src: "/images/hero.jpg",
                caption: "Final quality inspection",
              },
            ].map((image) => (
              <Card
                key={image.caption}
                className="rounded-2xl bg-white shadow-sm hover:shadow-xl transition-all duration-500 overflow-hidden"
              >
                <div className="relative h-48 w-full">
                  <Image
                    src={image.src}
                    alt={image.caption}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-4">
                  <p className="text-sm text-[#6B6B6B]">{image.caption}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-5xl px-6">
          <CTABanner
            headline="Experience the Difference"
            description="Discover why discerning women choose BLAND"
            ctaLabel="Shop Now"
            ctaHref="/collections"
          />
        </div>
      </section>
    </main>
  );
}
