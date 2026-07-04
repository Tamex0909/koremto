# Implementation Plan - Koremto General Trading PLC Website

Create a modern, professional, and mobile-responsive website for Koremto General Trading PLC using React, TypeScript, and Tailwind CSS.

## Scope Summary
- **Frontend**: Multi-page React application with modern UI/UX.
- **Pages**: Home, About Us, Products (with categories), Gallery, Request Quote, and Contact.
- **Data**: Client-side data management for products and gallery (JSON/Static data).
- **Admin**: A simulated Admin Dashboard for demonstration (no live database persistence).
- **Styling**: Tailwind CSS with the specified color palette (Deep Blue, White, Orange Accent).

## Non-Goals
- Real-time backend/database persistence (PostgreSQL/Supabase) - as per session constraints.
- Real email sending (will simulate contact form submission).
- User authentication for the admin dashboard (will be a protected route/simulated).

## Assumptions & Open Questions
- **Assumption**: Since PostgreSQL/Next.js 15 were requested but the environment is a React/Vite starter without a database, I will build a robust React-only SPA that mimics the requested features using local state and static data.
- **Question**: Are there specific high-resolution images available? I will use high-quality placeholder images for construction and materials.

## Affected Areas
- `src/components`: UI components (Hero, Product Cards, Forms, Layout).
- `src/pages`: Individual page implementations.
- `src/data`: Static product and category definitions.
- `src/hooks`: For managing local state (e.g., "Quote" cart).
- `src/App.tsx`: Routing and layout wrapping.

## Phase 1: Foundation & Layout (frontend_engineer)
- Set up Tailwind theme with the specific color palette (#0F3D5E, #FFFFFF, #F7941D, #F5F5F5).
- Create basic layout components: Navbar (sticky), Footer (with contact info), and Section wrappers.
- Deliverable: Functional navigation and basic site shell.

## Phase 2: Content & Product Data (frontend_engineer)
- Define `src/data/products.ts` with categories: Plastic Tiles, Sika Waterproofing, Adhesives, Household Materials.
- Build the "Products" page with filtering by category.
- Build "Product Detail" view (or modal) with "Request Quote" trigger.
- Deliverable: Browsable product catalog.

## Phase 3: Core Pages & Interactions (frontend_engineer)
- Implement **Home Page**: Hero section with CTA, Featured Products, "Why Choose Us".
- Implement **About Us**: Professional profile, Mission, Vision.
- Implement **Gallery**: Responsive grid for product/installation photos.
- Implement **Contact Page**: Map placeholder, contact details, and WhatsApp link.
- Deliverable: Completed static pages.

## Phase 4: Request Quote & Admin Mock (frontend_engineer)
- Create **Request Quote** form with validation.
- Implement a "Quote Basket" or direct product selection in the form.
- Create a simple **Admin Dashboard** route `/admin` to view "Submissions" (using localStorage) and manage "Products" (simulated).
- Deliverable: Lead generation flow and administrative interface.

## Phase 5: Polish & SEO (quick_fix_engineer)
- Add scroll animations (Framer Motion or CSS).
- Ensure mobile responsiveness across all sections.
- Add meta tags and SEO optimization.
- Final review of copy and color contrast.
- Deliverable: Production-ready polished website.

## Sequencing Constraints
- Phase 1 must be completed before UI components are built.
- Phase 2 (Data) is required for Phase 3 (Pages) and Phase 4 (Quotes).
