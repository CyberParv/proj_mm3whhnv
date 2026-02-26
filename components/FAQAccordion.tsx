"use client";

import { useState } from "react";

interface FAQItem {
  question: string;
  answer: string;
}

interface FAQAccordionProps {
  headline: string;
  subheadline?: string;
  items: FAQItem[];
}

export default function FAQAccordion({
  headline = "Questions about shipping or returns?",
  subheadline = "We keep it simple with transparent policies and fast support.",
  items = [
    {
      question: "How long does standard shipping take?",
      answer: "Standard shipping arrives in 3–5 business days. Expedited options are available at checkout.",
    },
    {
      question: "Can I return items that don’t fit my space?",
      answer: "Absolutely. We offer free returns within 30 days as long as items are in original condition.",
    },
    {
      question: "Do your products come with a warranty?",
      answer: "Yes, every product is backed by a one-year manufacturer warranty for peace of mind.",
    },
  ],
}: Partial<FAQAccordionProps>) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-20 md:py-28">
      <div className="container mx-auto max-w-3xl px-4">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">{headline}</h2>
          {subheadline && <p className="mt-4 text-lg text-muted-foreground">{subheadline}</p>}
        </div>
        <div className="mt-12 space-y-4">
          {items.map(function (item, i) {
            var isOpen = openIndex === i;
            return (
              <div key={i} className="rounded-lg border bg-background">
                <button
                  className="flex w-full items-center justify-between p-5 text-left"
                  onClick={function () {
                    setOpenIndex(isOpen ? null : i);
                  }}
                  aria-expanded={isOpen}
                >
                  <span className="text-base font-medium text-foreground">{item.question}</span>
                  <span className={"text-muted-foreground transition-transform " + (isOpen ? "rotate-180" : "")}>
                    &#9660;
                  </span>
                </button>
                {isOpen && (
                  <div className="px-5 pb-5">
                    <p className="text-muted-foreground">{item.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
