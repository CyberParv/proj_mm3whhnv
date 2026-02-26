"use client";
import React from "react";
import { CardContainer, CardBody, CardItem } from "@/components/ui/effects/3d-card-effect";
import { BadgeCheck, Gem, Heart, RefreshCw, Shield, Sparkles, Star, Truck, Zap, Briefcase, Clock, Feather, Leaf } from 'lucide-react';

interface Feature {
  icon: string;
  title: string;
  description: string;
}

interface FeaturesCards3DProps {
  badge?: string;
  headline: string;
  subheadline?: string;
  features: Feature[];
}

const iconMap: Record<string, React.ElementType> = { Briefcase, Clock, Feather, Leaf, 
  Sparkles,
  Shield,
  Truck,
  Star,
  Heart,
  Zap,
  Gem,
  RefreshCw,
  BadgeCheck,
};

export default function FeaturesCards3D({
  badge = "Why shop with us",
  headline = "Premium service from cart to doorstep",
  subheadline = "Every order is backed by trusted guarantees and thoughtful details.",
  features = [
    {
      icon: "Shield",
      title: "Guaranteed quality",
      description: "Premium materials and rigorous quality checks on every item.",
    },
    {
      icon: "Truck",
      title: "Fast, reliable delivery",
      description: "Quick shipping options with real-time order tracking.",
    },
    {
      icon: "RefreshCw",
      title: "Hassle-free returns",
      description: "Simple 30-day returns and responsive customer support.",
    },
  ],
}: Partial<FeaturesCards3DProps>) {
  return (
    <section className="py-20 md:py-28 bg-muted/50">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="mx-auto max-w-2xl text-center">
          {badge && <span className="mb-4 inline-block text-sm font-semibold uppercase tracking-wider text-primary">{badge}</span>}
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">{headline}</h2>
          {subheadline && <p className="mt-4 text-lg text-muted-foreground">{subheadline}</p>}
        </div>
        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {features.map(function (feature, index) {
            const Icon = iconMap[feature.icon] || Sparkles;
            return (
              <CardContainer key={index} className="inter-var">
                <CardBody className="relative group/card dark:hover:shadow-2xl dark:hover:shadow-emerald-500/[0.1] dark:bg-black dark:border-white/[0.2] border-black/[0.1] w-auto h-auto rounded-xl p-6 border bg-background">
                  <CardItem translateZ="50" className="text-3xl mb-4">
                    {React.createElement(Icon, { className: "h-8 w-8 text-primary" })}
                  </CardItem>
                  <CardItem translateZ="60" className="text-xl font-bold text-foreground">
                    {feature.title}
                  </CardItem>
                  <CardItem as="p" translateZ="40" className="text-muted-foreground mt-2 text-sm">
                    {feature.description}
                  </CardItem>
                </CardBody>
              </CardContainer>
            );
          })}
        </div>
      </div>
    </section>
  );
}
