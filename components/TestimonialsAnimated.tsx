"use client";
import { AnimatedTestimonials } from "@/components/ui/animated-testimonials";

interface TestimonialItem {
  quote: string;
  name: string;
  designation: string;
  src: string;
}

interface TestimonialsAnimatedProps {
  headline: string;
  subheadline?: string;
  testimonials: TestimonialItem[];
  autoplay?: boolean;
}

export default function TestimonialsAnimated({
  headline = "Loved by design-forward shoppers",
  subheadline = "Real reviews from customers who refreshed their spaces with Lumen Market.",
  testimonials = [
    {
      quote: "The quality is incredible and everything arrived perfectly packaged. My living room feels brand new.",
      name: "Avery Chen",
      designation: "Verified Buyer",
      src: "/images/team.jpg",
    },
    {
      quote: "Fast shipping and stunning details. The textures are even better in person.",
      name: "Jordan Patel",
      designation: "Interior Designer",
      src: "/images/about.jpg",
    },
    {
      quote: "Customer support was so helpful, and returns were effortless. Highly recommend.",
      name: "Morgan Lee",
      designation: "Home Enthusiast",
      src: "/images/gallery-1.jpg",
    },
  ],
  autoplay = true,
}: Partial<TestimonialsAnimatedProps>) {
  return (
    <section className="py-20 md:py-28">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="mx-auto max-w-2xl text-center mb-8">
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">{headline}</h2>
          {subheadline && <p className="mt-4 text-lg text-muted-foreground">{subheadline}</p>}
        </div>
        <AnimatedTestimonials testimonials={testimonials} autoplay={autoplay} />
      </div>
    </section>
  );
}
