import Image from "next/image";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import HeroAurora from "@/components/HeroAurora";
import FeaturesCards3D from "@/components/FeaturesCards3D";
import TestimonialsAnimated from "@/components/TestimonialsAnimated";
import NewsletterSignup from "@/components/NewsletterSignup";
import CTASparkles from "@/components/CTASparkles";

export default function HomePage() {
  return (
    <main className="flex flex-col">
      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <HeroAurora
            badge="Handmade in Florence"
            title="Where Less Becomes More"
            subtitle="Discover handbags crafted for those who understand that true luxury whispers. Each BLAND piece is handmade in Italy using heritage techniques passed down through generations."
            primaryCta={{ label: "Shop Collection", href: "/collections" }}
            secondaryCta={{ label: "Our Craft", href: "/about" }}
          />
        </div>
      </section>

      <section className="bg-[#F5F3F0] py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <p className="text-sm uppercase tracking-[0.2em] text-[#6B6B6B]">
            Quiet Confidence
          </p>
          <h2 className="mt-4 text-3xl md:text-5xl font-semibold">
            Beauty in restraint, power in simplicity
          </h2>
          <p className="mt-6 text-base md:text-lg text-[#6B6B6B] max-w-3xl mx-auto">
            In a world of loud logos and fleeting trends, BLAND stands apart.
            Our name is our philosophy—designs that whisper luxury through
            impeccable materials and timeless silhouettes.
          </p>
        </div>
      </section>

      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <FeaturesCards3D
            badge="The Essentials"
            title="Timeless pieces designed to transcend seasons"
            subtitle="Four silhouettes that define understated luxury."
            features={[
              {
                icon: "Sparkles",
                title: "The Architect Shoulder Bag",
                description:
                  "Structured silhouette with buttery Italian leather and a discreet magnetic closure.",
              },
              {
                icon: "Shield",
                title: "The Editor Clutch",
                description:
                  "A refined evening companion with a hidden chain and soft suede lining.",
              },
              {
                icon: "Briefcase",
                title: "The Commuter Tote",
                description:
                  "A minimalist carryall designed to fit a 13-inch laptop with ease.",
              },
              {
                icon: "Luggage",
                title: "The Weekender Duffle",
                description:
                  "Hand-finished edges and a generous interior for elegant travel.",
              },
            ]}
          />
        </div>
      </section>

      <section className="bg-[#F5F3F0] py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-[#6B6B6B]">
                Shop by Style
              </p>
              <h2 className="mt-3 text-3xl md:text-5xl font-semibold">
                The BLAND Signature
              </h2>
            </div>
            <Button className="rounded-full px-8 py-4 font-medium tracking-wide uppercase text-sm">
              View All
            </Button>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                name: "Totes",
                count: "12 styles",
                image: "/images/gallery-1.jpg",
              },
              {
                name: "Shoulder Bags",
                count: "18 styles",
                image: "/images/team.jpg",
              },
              {
                name: "Clutches",
                count: "8 styles",
                image: "/images/about.jpg",
              },
              {
                name: "Crossbody",
                count: "14 styles",
                image: "/images/hero.jpg",
              },
            ].map((category) => (
              <Card
                key={category.name}
                className="rounded-2xl bg-white shadow-sm hover:shadow-xl transition-all duration-500 overflow-hidden"
              >
                <div className="relative h-48 w-full">
                  <Image
                    src={category.image}
                    alt={category.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold">{category.name}</h3>
                    <Badge variant="secondary">{category.count}</Badge>
                  </div>
                  <Button variant="ghost" className="mt-4 px-0">
                    Explore
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-6 grid gap-12 lg:grid-cols-2 items-center">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-[#6B6B6B]">
              Crafted in Florence
            </p>
            <h2 className="mt-4 text-3xl md:text-5xl font-semibold">
              A Legacy of Excellence
            </h2>
            <p className="mt-6 text-base md:text-lg text-[#6B6B6B]">
              Every BLAND handbag begins its journey in our atelier in Florence,
              where master artisans with decades of experience transform the
              finest Italian leathers into objects of enduring beauty. Each
              piece requires over 40 hours of meticulous handwork.
            </p>
            <div className="mt-8 grid grid-cols-3 gap-4">
              {[
                { value: "40+", label: "Hours per bag" },
                { value: "3rd", label: "Generation artisans" },
                { value: "100%", label: "Italian leather" },
              ].map((stat) => (
                <Card
                  key={stat.label}
                  className="rounded-2xl bg-white shadow-sm p-6 text-center"
                >
                  <p className="text-2xl font-semibold">{stat.value}</p>
                  <p className="text-sm text-[#6B6B6B]">{stat.label}</p>
                </Card>
              ))}
            </div>
            <Button className="mt-8 rounded-full px-8 py-4 font-medium tracking-wide uppercase text-sm">
              Discover Our Process
            </Button>
          </div>
          <div className="relative h-96 w-full">
            <Image
              src="/images/about.jpg"
              alt="Craftsmanship"
              fill
              className="object-cover rounded-2xl"
            />
          </div>
        </div>
      </section>

      <section className="bg-[#F5F3F0] py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <TestimonialsAnimated
            title="In Their Words"
            subtitle="Discerning women sharing their BLAND experience"
            testimonials={[
              {
                quote:
                  "The Architect bag has become my daily companion. After two years, it only looks more beautiful. This is what investment dressing means.",
                name: "Alexandra Chen",
                designation: "Creative Director, New York",
                src: "/images/team.jpg",
              },
              {
                quote:
                  "I've owned luxury bags from every major house. BLAND is the only one that gets better with age.",
                name: "Sophie Laurent",
                designation: "Fashion Editor, Paris",
                src: "/images/about.jpg",
              },
              {
                quote:
                  "Finally, a brand that understands elegance doesn't need a logo. My Commuter Tote is the most complimented piece I own.",
                name: "Maria Rossi",
                designation: "Architect, Milan",
                src: "/images/gallery-1.jpg",
              },
            ]}
            autoplay
          />
        </div>
      </section>

      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-6 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {[
            {
              title: "Lifetime Warranty",
              description: "Every bag guaranteed for life",
            },
            {
              title: "Complimentary Shipping",
              description: "Free worldwide delivery",
            },
            {
              title: "30-Day Returns",
              description: "No questions asked",
            },
            {
              title: "Luxury Packaging",
              description: "Signature dust bag & box",
            },
          ].map((badge) => (
            <Card
              key={badge.title}
              className="rounded-2xl bg-white shadow-sm hover:shadow-xl transition-all duration-500 p-6"
            >
              <h3 className="text-lg font-semibold">{badge.title}</h3>
              <p className="mt-2 text-sm text-[#6B6B6B]">
                {badge.description}
              </p>
            </Card>
          ))}
        </div>
      </section>

      <section className="bg-[#F5F3F0] py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-6">
          <CTASparkles
            title="Join the Inner Circle"
            subtitle="Be the first to know about new collections, exclusive events, and receive 10% off your first order."
            ctaLabel="Shop Collection"
            ctaHref="/collections"
            secondaryCtaLabel="Our Story"
            secondaryCtaHref="/about"
          />
        </div>
      </section>

      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <NewsletterSignup
            headline="Stay in the know"
            subheadline="Exclusive previews and editorial stories delivered monthly."
            ctaLabel="Subscribe"
          />
        </div>
      </section>
    </main>
  );
}
