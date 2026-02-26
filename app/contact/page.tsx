import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import FAQAccordion from "@/components/FAQAccordion";

export default function ContactPage() {
  return (
    <main className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center">
          <p className="text-sm uppercase tracking-[0.2em] text-[#6B6B6B]">
            Get in Touch
          </p>
          <h1 className="mt-4 text-3xl md:text-5xl font-semibold">
            Our client care team is here to assist you
          </h1>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          <Card className="rounded-2xl bg-white shadow-sm p-8">
            <h2 className="text-2xl font-semibold">Send a Message</h2>
            <div className="mt-6 space-y-4">
              <Input placeholder="Name" />
              <Input placeholder="Email" />
              <Input placeholder="Order Number (optional)" />
              <Input placeholder="Subject" />
              <Textarea placeholder="Message" rows={5} />
              <Button className="w-full rounded-full px-8 py-4 font-medium tracking-wide uppercase text-sm">
                Send Message
              </Button>
            </div>
          </Card>

          <Card className="rounded-2xl bg-white shadow-sm p-8">
            <h2 className="text-2xl font-semibold">Client Care</h2>
            <div className="mt-6 space-y-4 text-sm text-[#6B6B6B]">
              <p>Email: care@blandhandbags.com</p>
              <p>Phone: +1 (888) 256-2631</p>
              <p>Hours: Monday - Friday, 9am - 6pm EST</p>
              <div>
                <p className="font-semibold text-[#1A1A1A]">BLAND Flagship</p>
                <p>892 Madison Avenue</p>
                <p>New York, NY 10021</p>
              </div>
            </div>
          </Card>
        </div>

        <div className="mt-16">
          <FAQAccordion
            headline="Frequently Asked Questions"
            items={[
              {
                question: "How long does shipping take?",
                answer:
                  "Complimentary express shipping takes 2-4 business days within the US. International orders arrive within 5-7 business days.",
              },
              {
                question: "What is your return policy?",
                answer:
                  "We offer a 30-day return policy for unworn items in original packaging. Returns are free within the US.",
              },
              {
                question: "Do you offer repairs?",
                answer:
                  "Yes, our lifetime warranty covers manufacturing defects. We also offer restoration services for normal wear at a nominal fee.",
              },
              {
                question: "Can I visit your atelier?",
                answer:
                  "We offer private atelier tours in Florence by appointment. Contact us to arrange your visit.",
              },
            ]}
          />
        </div>
      </div>
    </main>
  );
}
