# BLAND

> Understated Elegance. Uncompromising Quality.

![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=next.js&logoColor=white) ![React](https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black) ![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white) ![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwind-css&logoColor=white) ![shadcn/ui](https://img.shields.io/badge/shadcn/ui-000000?style=for-the-badge&logo=shadcnui&logoColor=white)

---

## About

Discover BLAND's collection of understated luxury handbags. Handcrafted in Florence using the finest Italian leathers. Timeless designs with a lifetime warranty. Free worldwide shipping.

## Features

- Fully responsive design (mobile, tablet, desktop)
- Smooth animations and transitions
- SEO optimized with meta tags
- Hero section with call-to-action

## Tech Stack

| Technology | Description |
|-----------|-------------|
| Next.js | React framework with App Router & SSR |
| React | UI component library |
| TypeScript | Type-safe JavaScript |
| Tailwind CSS | Utility-first CSS framework |
| shadcn/ui | Accessible UI components |

## Pages

- **Home** (`/`) — hero, content-strip, product-grid, category-showcase, split-feature, testimonials-carousel, trust-strip, social-gallery, newsletter
- **Collections** (`/collections`) — page-header, filterable-product-grid
- **Collection** (`/collections/[slug]`) — collection-header, filterable-product-grid
- **Product Detail** (`/product/[slug]`) — product-detail, feature-icons, product-carousel
- **Our Story** (`/about`) — hero, split-feature, values-grid, image-gallery, cta-banner
- **Contact** (`/contact`) — page-header, contact-split, faq-accordion
- **Shopping Bag** (`/cart`) — cart-page, product-carousel
- **Checkout** (`/checkout`) — checkout-page

## Project Structure

```
├── _no_backend.txt
├── app/
│   ├── about/
│   │   └── page.tsx
│   ├── cart/
│   │   └── page.tsx
│   ├── checkout/
│   │   └── page.tsx
│   ├── collections/
│   │   ├── [slug]/
│   │   │   └── page.tsx
│   │   └── page.tsx
│   ├── contact/
│   │   └── page.tsx
│   ├── error.tsx
│   ├── globals.css
│   ├── layout.tsx
│   ├── loading.tsx
│   ├── not-found.tsx
│   ├── page.tsx
│   └── product/
│       └── [slug]/
│           └── page.tsx
├── components/
│   ├── Accordion.tsx
│   ├── Breadcrumbs.tsx
│   ├── CTABanner.tsx
│   ├── CTASparkles.tsx
│   ├── CartDrawer.tsx
│   ├── CheckoutSteps.tsx
│   ├── ColorSwatch.tsx
│   ├── FAQAccordion.tsx
│   ├── FeaturesCards3D.tsx
│   ├── FilterSidebar.tsx
│   ├── Footer.tsx
│   ├── FooterMultiColumn.tsx
│   ├── HeroAurora.tsx
│   ├── ImageWithZoom.tsx
│   ├── MegaMenu.tsx
│   ├── Navbar.tsx
│   ├── NavbarSticky.tsx
│   ├── NewsletterForm.tsx
│   ├── NewsletterSignup.tsx
│   ├── OrderSummary.tsx
│   ├── ProductCard.tsx
│   ├── ProductGallery.tsx
│   ├── PromoBar.tsx
│   ├── QuantitySelector.tsx
│   ├── SearchOverlay.tsx
│   ├── SortDropdown.tsx
│   ├── TestimonialCard.tsx
│   ├── TestimonialsAnimated.tsx
│   ├── TrustBadge.tsx
│   └── ui/
│       ├── aceternity-input.tsx
│       ├── aceternity-label.tsx
│       ├── animated-testimonials.tsx
│       ├── avatar.tsx
│       ├── backgrounds/
│       │   ├── aurora-background.tsx
│       │   └── sparkles.tsx
│       ├── badge.tsx
│       ├── button.tsx
│       ├── card.tsx
│       ├── effects/
│       │   └── 3d-card-effect.tsx
│       ├── input.tsx
│       ├── label.tsx
│       ├── select.tsx
│       ├── separator.tsx
│       ├── skeleton.tsx
│       ├── text/
│       │   └── text-generate-effect.tsx
│       └── textarea.tsx
├── error.txt
├── lib/
│   └── utils.ts
├── next.config.js
├── package.json
├── postcss.config.js
├── tailwind.config.ts
└── tsconfig.json
```

## Color Palette

| Role | Color | Hex |
|------|-------|-----|
| Primary | ![#1A1A1A](https://via.placeholder.com/15/1A1A1A/000000?text=+) | `#1A1A1A` |
| Secondary | ![#C9A962](https://via.placeholder.com/15/C9A962/000000?text=+) | `#C9A962` |
| Accent | ![#8B7355](https://via.placeholder.com/15/8B7355/000000?text=+) | `#8B7355` |
| Background | ![#FAFAFA](https://via.placeholder.com/15/FAFAFA/000000?text=+) | `#FAFAFA` |

## Typography

- **Headings:** Playfair Display
- **Body:** Inter

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 18 or later
- npm, yarn, or pnpm

### Installation

```bash
# Clone the repository
git clone https://github.com/CyberParv/proj_mm3whhnv.git

# Navigate to the project
cd proj_mm3whhnv

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the result.

## Deployment

The easiest way to deploy is with [Vercel](https://vercel.com):

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/CyberParv/proj_mm3whhnv)

Alternatively, you can build for production:

```bash
npm run build
npm run start
```

## License

This project is open source and available under the [MIT License](LICENSE).

---

<p align="center">
  Built with ❤️ by <a href="https://github.com/CyberParv">Codex Studio</a>
</p>
