# ECJ Sinoy Agri Ventures — Deep UI/UX & Business Strategy Research

> A comprehensive business-level analysis of target market, user behavior, design system, and improvement roadmap for [ecjsinoy.com](https://ecjsinoy.com).

---

## 1. Target Market & User Personas

### 1.1 Geographic Context — Sarangani Province

ECJ Sinoy Agri Ventures operates in **Alabel, Sarangani Province** (Region XII — SOCCSKSARGEN). Key market data:

- **Population**: ~590,000 (Sarangani Province), with Alabel as the provincial capital
- **Rural/Urban Split**: 51.2% of Filipinos live in rural areas — Sarangani skews even more rural
- **Economy**: Agriculture is the backbone — banana plantations, livestock, coconut, fisheries
- **Livestock Inventory**: 127,628 heads (Q2 2024), with **swine at 49.8%** (63,517 heads) — directly aligned with ECJ's piglet/pig business
- **Poultry**: 995,634 birds (Q2 2024), growing 9.5% YoY
- **Local Market**: The Alabel Food Hub Market Day (launched 2021) has generated **P7.3 million** for farmers selling direct — validating ECJ's "no middlemen" model

### 1.2 Primary User Personas

#### Persona 1: "Mang Jun" — Smallholder Farmer (40%)
- **Age**: 35-55
- **Location**: Rural Sarangani/South Cotabato barangays
- **Device**: Android smartphone (budget, P3,000-P8,000 range)
- **Internet**: Prepaid mobile data (often slow 3G/4G), WiFi at town centers
- **Behavior**: Browses Facebook 2-3 hours/day, uses Messenger for all business communication
- **Goal**: Source quality breeding stock (piglets, goats) at fair prices — wants to verify quality before traveling to the farm
- **Pain Point**: Doesn't trust online sellers; needs proof of quality (real photos, testimonials, farm location)
- **Language**: Bisaya (Cebuano) primary, Filipino/English secondary

#### Persona 2: "Ate Lyn" — Reseller/Trader (25%)
- **Age**: 28-45
- **Location**: General Santos City, Koronadal, Alabel town proper
- **Device**: Mid-range Android (Samsung/Xiaomi), stable mobile data or WiFi
- **Behavior**: Searches Facebook Marketplace, compares prices across multiple sellers
- **Goal**: Buy livestock/fruits in bulk at best wholesale price, resell at wet markets or through her own network
- **Pain Point**: Needs quick pricing info, availability, and fast Messenger response time
- **Language**: Bisaya/Filipino, some English

#### Persona 3: "Kuya Mark" — Young Aspiring Farmer (20%)
- **Age**: 18-30
- **Location**: Sarangani or nearby provinces, may be OFW planning to start a farm
- **Device**: Smartphone (mid-range), comfortable with apps and websites
- **Behavior**: Researches pig farming, goat breeds, fruit cultivation online — watches YouTube tutorials, reads blogs
- **Goal**: Learn about livestock farming, find a reliable supplier when ready to start
- **Pain Point**: Overwhelmed by information, wants a trusted local resource
- **Language**: Filipino/English, Bisaya

#### Persona 4: "Mrs. Santos" — Household Buyer (15%)
- **Age**: 30-50
- **Location**: Alabel, General Santos, nearby municipalities
- **Device**: Smartphone
- **Behavior**: Buys lechon-ready pigs for fiestas/events, seasonal fruits for family
- **Goal**: Find a trusted farm for whole pigs (lechon) or fresh fruits, wants pickup convenience
- **Pain Point**: Needs to know pricing, availability, and how to order (Messenger)
- **Language**: Bisaya/Filipino

### 1.3 Digital Landscape — Philippines

- **Internet Users**: 97.5 million (83.8% penetration) as of early 2025
- **Mobile Connections**: 142 million cellular connections
- **Smartphone Penetration**: Market size USD 563.5 million (2025), growing via affordable 4G/5G devices
- **Social Media**: Philippines is the "Social Media Capital of the World" — Facebook dominates at 95%+ usage
- **Mobile Web Traffic**: 87.64% of all web traffic comes from mobile devices
- **Facebook Messenger**: Preferred business communication channel for Philippine MSMEs, with **50-80% open rates** (vs 15-25% for email)

**Implication**: The site MUST be mobile-first, fast-loading on slow connections, and tightly integrated with Facebook/Messenger as the primary conversion channel.

---

## 2. User Retention & Engagement Strategy

### 2.1 Why Users Leave (Bounce Rate Factors)

Based on industry research, common bounce triggers for agricultural/small business sites:

| Factor | Impact | ECJ Current Status |
|--------|--------|--------------------|
| Slow page load (>3s) | 53% of mobile users abandon | Good — SSG, but no speed audit done |
| Poor mobile experience | 61% won't return | Good layout, some spacing issues |
| No clear CTA above fold | 70% leave without action | Good — dual CTAs on hero |
| Generic/stock imagery | Kills credibility instantly | Mixed — some shared product images |
| No fresh content | No reason to return | Blog exists but only 5 posts |
| Confusing navigation | Users can't find products | Good — clear nav structure |

### 2.2 Strategies to Make Users Stay

#### A. Content Freshness Cycle
- **Blog cadence**: Publish 2-4 posts per month (farming tips, seasonal updates, product spotlights)
- **Seasonal banners**: Update monthly with current fruit availability, upcoming breeding stock
- **Product availability**: Real-time "Available Now" / "Coming Soon" badges (already partially implemented)
- **Farm updates**: Behind-the-scenes stories — new litters, harvest photos, farm improvements

#### B. Trust Building (Critical for Rural Filipino Market)
- **Real photography**: Replace all shared/collage product images with individual photos
- **Video content**: Short farm tour clips, piglet health demonstrations, fruit quality showcases
- **Owner visibility**: "Meet the Farmer" section with real name, photo, story — Filipinos buy from people they trust
- **Social proof**: Display Facebook page follower count, testimonial count, years in operation
- **Location verification**: Google Maps integration (already done), add farm photos showing real location

#### C. Return Visit Triggers
- **Blog notifications**: "Subscribe for farming tips" — collect phone numbers for SMS/Messenger blasts
- **Seasonal countdown**: "Rambutan season starts in X days" — creates anticipation
- **Community group CTA**: Facebook Group membership creates ongoing engagement (already implemented)
- **Educational series**: Multi-part blog series ("Complete Guide to Pig Farming" Parts 1-5) — users return for next part
- **Price update alerts**: "Prices updated weekly — check back every Monday"

#### D. Community Building
- **Facebook Group integration**: Feature group discussions/testimonials on website
- **Customer spotlight**: Monthly feature of a customer who bought livestock and succeeded
- **Local farming calendar**: Show planting/breeding/harvest seasons relevant to Sarangani
- **Referral program**: "Refer a fellow farmer, get P100 off" — word-of-mouth is king in rural communities

### 2.3 Key Metrics to Track

| Metric | Target | How to Measure |
|--------|--------|----------------|
| Bounce Rate | <50% | Google Analytics 4 |
| Avg. Session Duration | >2 minutes | GA4 |
| Pages per Session | >2.5 | GA4 |
| Return Visitor Rate | >25% | GA4 |
| Messenger Click Rate | >8% of visitors | UTM tracking on Messenger links |
| Blog Read Rate | >40% scroll depth | GA4 scroll events |
| Mobile Page Speed | <3s LCP | PageSpeed Insights |

---

## 3. Typography & Font System

### 3.1 Current Font Stack

| Role | Font | Weights | Usage |
|------|------|---------|-------|
| Headings | **Playfair Display** | 400, 600, 700 | H1-H6, section titles, quotes |
| Body | **Inter** | 400, 500, 600 | Paragraphs, labels, buttons, navigation |

**Assessment**: This is a **strong, proven pairing**. Playfair Display (transitional serif) adds elegance and "premium farm" feel, while Inter (geometric sans-serif) provides excellent readability. This combination is used by brands like Settle and Webflow and is well-suited for an agricultural business that wants to feel trustworthy yet modern.

**Recommendation**: Keep this pairing. No font changes needed.

### 3.2 Recommended Type Scale

Based on WCAG accessibility standards and responsive best practices:

#### Desktop (lg: 1024px+)

| Element | Size | Weight | Line Height | Letter Spacing | Tailwind |
|---------|------|--------|-------------|----------------|----------|
| H1 (Hero) | 48px (3rem) | 700 bold | 1.1 | -0.02em | `text-5xl font-bold leading-tight tracking-tight` |
| H2 (Section) | 36px (2.25rem) | 600 semi | 1.2 | -0.01em | `text-4xl font-semibold leading-snug` |
| H3 (Subsection) | 24px (1.5rem) | 600 semi | 1.3 | 0 | `text-2xl font-semibold leading-snug` |
| H4 (Card title) | 20px (1.25rem) | 600 semi | 1.4 | 0 | `text-xl font-semibold` |
| Body Large | 18px (1.125rem) | 400 regular | 1.75 | 0 | `text-lg leading-relaxed` |
| Body | 16px (1rem) | 400 regular | 1.75 | 0 | `text-base leading-relaxed` |
| Body Small | 14px (0.875rem) | 400 regular | 1.6 | 0 | `text-sm leading-normal` |
| Caption | 12px (0.75rem) | 500 medium | 1.5 | 0.02em | `text-xs font-medium tracking-wide` |
| Button | 14-16px | 600 semi | 1 | 0.01em | `text-sm font-semibold tracking-wide` |
| Nav Link | 14px | 500 medium | 1 | 0 | `text-sm font-medium` |

#### Mobile (< 640px)

| Element | Size | Weight | Tailwind |
|---------|------|--------|----------|
| H1 (Hero) | 32px (2rem) | 700 | `text-[2rem] font-bold` |
| H2 (Section) | 28px (1.75rem) | 600 | `text-[1.75rem] font-semibold` |
| H3 (Subsection) | 20px (1.25rem) | 600 | `text-xl font-semibold` |
| H4 (Card title) | 18px (1.125rem) | 600 | `text-lg font-semibold` |
| Body Large | 17px (1.0625rem) | 400 | `text-[1.0625rem]` |
| Body | 16px (1rem) | 400 | `text-base` |
| Body Small | 14px (0.875rem) | 400 | `text-sm` |

#### Key Rules
1. **Minimum body text**: 16px (WCAG requirement) — never go below this for paragraph text
2. **Line length**: 50-75 characters per line optimal — current `max-w-3xl` (768px) achieves ~65 characters at 16px, which is ideal
3. **Line height**: 1.5-1.8x for body text (current `leading-relaxed` = 1.625 is perfect)
4. **Heading line height**: Tighter (1.1-1.3) for visual impact
5. **Use rem units**: All sizes should be in rem for accessibility (users who change browser font size)
6. **Playfair Display caution**: Don't use below 18px — its high-contrast strokes become hard to read at small sizes

### 3.3 Current Gaps to Fix

| Issue | Current | Recommended |
|-------|---------|-------------|
| Blog content body | `text-[1.0625rem]` (17px) | Keep — good for long-form reading |
| Hero mobile headline | `text-3xl` (30px) | Increase to `text-[2rem]` (32px) per spec |
| About quote | `text-xl` (20px) | Increase to `text-2xl` (24px) for emphasis |
| Product name | `text-lg` (18px) | Increase to `text-xl` (20px) for scannability |
| Button text inconsistency | Mixed `text-sm` and `text-base` | Standardize to `text-sm font-semibold` |

---

## 4. Color Psychology & Brand Identity

### 4.1 Current Palette Analysis

| Color | Hex | Psychology | Usage |
|-------|-----|-----------|-------|
| **Forest Green** | `#2D5A27` | Growth, trust, nature, health | Primary brand, CTA backgrounds, navbar |
| **Leaf Green** | `#4A7C42` | Freshness, vitality | Hover states, gradients |
| **Harvest Gold** | `#C5A55A` | Prosperity, warmth, premium | CTA buttons, accents, badges |
| **Pale Gold** | `#D4B96E` | Softness, approachability | Hover states for gold elements |
| **Earth Brown** | `#3B2F1E` | Stability, heritage, organic | Primary text color |
| **Soft Brown** | `#6B5B45` | Comfort, natural | Secondary text, muted content |
| **Off-White** | `#FAFAF5` | Clean, pure, open | Primary background |
| **Cream** | `#FDF6E3` | Warmth, organic, natural | Section backgrounds |

### 4.2 Color Psychology Assessment

**Strengths**:
- **Green + Brown + Gold** is the ideal color triad for agricultural brands
- Green conveys growth, nature, and health — directly aligned with farming
- Brown communicates earth, stability, heritage — "from the soil" authenticity
- Gold adds a premium/prosperity layer — "quality produce, not cheap"
- The warm off-white/cream backgrounds feel organic and inviting, not sterile

**This palette is excellent. No changes recommended.**

### 4.3 Color Contrast Issues to Fix

| Text | Background | Ratio | WCAG AA? | Fix |
|------|------------|-------|----------|-----|
| `white/50%` on `#1a3a18` (footer) | Footer bg | ~3.8:1 | Fails | Change to `white/60%` minimum |
| `#C5A55A` (gold) text on white | White bg | ~3.0:1 | Fails | Use gold only for backgrounds/accents, never as text on white |
| `white/70%` on `#2D5A27` | Green bg | ~4.8:1 | Borderline | Acceptable but monitor |

### 4.4 Semantic Color Usage Guide

| Purpose | Color | When to Use |
|---------|-------|-------------|
| Primary CTA | `bg-harvest-gold text-earth-brown` | "Browse Products", "Inquire Now" |
| Secondary CTA | `bg-forest-green text-white` | "Call Now", phone buttons |
| Tertiary/Ghost | `border-white text-white` or `border-forest-green text-forest-green` | Secondary actions |
| Success/Available | `bg-leaf-green text-white` | "Available Now" badges |
| Seasonal/Info | `bg-harvest-gold/10 text-harvest-gold` | "In Season" badges |
| Coming Soon | `bg-soft-brown/10 text-soft-brown` | "Coming Soon" badges |
| Error | `#B33A3A` (error red) | Form validation (future) |

---

## 5. Responsive Design & Mobile-First Strategy

### 5.1 Why Mobile-First is Non-Negotiable

- **87.64%** of web traffic is mobile globally
- **95%+** of Filipino internet users access via mobile
- ECJ's target market (rural farmers) primarily use **budget Android smartphones** with smaller screens (5.5-6.5 inches)
- Facebook/Messenger links open in **mobile browser** by default — users arrive on mobile
- Slow mobile data (3G/4G prepaid) means every kilobyte matters

### 5.2 Breakpoint Strategy

| Breakpoint | Device | Layout | Priority |
|------------|--------|--------|----------|
| 0-639px | Mobile phones | Single column, full-width | **Primary** (design here first) |
| 640-767px (sm) | Large phones/small tablets | Wider cards, 2-column grids | Secondary |
| 768-1023px (md) | Tablets | 2-3 column grids | Tertiary |
| 1024-1279px (lg) | Laptops | Full desktop layout, sidebars | Tertiary |
| 1280px+ (xl) | Desktops | Max-width containers | Lowest priority |

### 5.3 Mobile Optimization Checklist

#### Performance (Critical for 3G/4G users)
- [ ] All images use `next/image` with proper `sizes` attribute (already done)
- [ ] Hero image uses `priority` loading (already done)
- [ ] Below-fold images use lazy loading (already done)
- [ ] No render-blocking scripts (GA/FB Pixel should use `strategy="lazyOnload"`)
- [ ] Font subsetting — only load Latin character set for Playfair Display
- [ ] Target **LCP < 2.5s**, **CLS < 0.1**, **INP < 200ms**

#### Touch Targets
- [ ] All buttons/links minimum **44x44px** touch area (WCAG 2.2 requires 24x24px minimum)
- [ ] Adequate spacing between clickable elements (min 8px gap)
- [ ] Mobile bottom bar buttons are full-width and finger-friendly (already done)

#### Layout
- [ ] Hero: `min-h-[85vh]` on mobile (peek effect), `min-h-screen` on desktop
- [ ] Product card images: `h-40` (160px) on mobile, `h-48 sm:h-52` on desktop
- [ ] Category tiles: Fixed `min-h-[140px]` to prevent height variation
- [ ] Safe area padding for notched phones: `env(safe-area-inset-top)` on navbar
- [ ] Footer spacer: Adequate clearance for MobileBottomBar

#### Navigation
- [ ] Hamburger menu opens from right (already done)
- [ ] Body scroll lock when drawer open (already done)
- [ ] Breadcrumbs truncate gracefully on mobile (already done via `line-clamp-1`)

### 5.4 Responsive Issues to Fix

| Issue | Current | Fix |
|-------|---------|-----|
| Hero height conflict | `min-h-screen` + inline `85vh` conflict | Use `min-h-[85vh] lg:min-h-screen` |
| Product images same on all sizes | `h-48 sm:h-52` | Add mobile `h-40` (160px) |
| Category tiles vary height | No fixed dimensions | Add `min-h-[140px]` |
| No safe-area-inset | Missing for notched phones | Add `pt-[env(safe-area-inset-top)]` to navbar |
| MobileBottomBar + CTA overlap | Both can be visible together | IntersectionObserver to hide bottom bar when CTA visible |

---

## 6. UI/UX Improvement Roadmap

### 6.1 Priority 0 — Must Fix (Blocks Credibility/SEO)

#### P0-1: Individual Product Images
**Problem**: 6 of 10 products share the same collage image (goats/ducks/turkey share one, jackfruit/marang/mango share another). Users browsing different products see identical photos — this destroys trust.
**Fix**: Source individual photos for each product. Options:
1. Ask business owner for real product photos (best)
2. Crop individual subjects from existing collage images
3. Use free stock photos from Unsplash/Pexels as last resort

#### P0-2: OG Image for Social Sharing
**Problem**: `og-image.jpg` is referenced in metadata but doesn't exist. When shared on Facebook (primary traffic source), no preview image appears.
**Fix**: Create 1200x630px image with logo, tagline, phone number, location, hero photo background.

#### P0-3: Fix Color Contrast Failures
**Problem**: Footer copyright text (`white/40%`) and gold text links fail WCAG AA contrast.
**Fix**: Footer text to `white/60%`, gold text to `text-earth-brown` with gold accent on hover.

#### P0-4: Prefers-Reduced-Motion Support
**Problem**: `AnimatedSection` plays animations even for users with motion sensitivity.
**Fix**: Check `window.matchMedia('(prefers-reduced-motion: reduce)')` and skip animations.

### 6.2 Priority 1 — Should Fix (UX Polish)

#### P1-1: Refactor All Buttons to Use `Button.tsx` Component
**Problem**: The `Button` component (4 variants, 3 sizes) was built but is never used. All CTAs are inline `<a>` tags with duplicated Tailwind classes — inconsistent sizing, colors, and hover effects.
**Fix**: Replace all inline CTA buttons with `<Button>` component. This is the single biggest maintainability win.

#### P1-2: Nav Scroll-Spy Active State
**Problem**: No visual indicator of current page/section in navigation.
**Fix**: Gold underline (2px) + `text-forest-green` on active nav link. Use `usePathname()` for page routes, IntersectionObserver for home page sections.

#### P1-3: Differentiated Price Badges
**Problem**: All product badges use same gold color regardless of pricing model.
**Fix**: Gold for per-kilo items, green for per-head items, amber for services.

#### P1-4: Build & Render Seasonal Banner Component
**Problem**: `seasonal-banner.ts` data exists but no component renders it.
**Fix**: Thin top bar between navbar and hero with current seasonal promotion.

#### P1-5: Global Focus-Visible Styles
**Problem**: Keyboard users can't see which element is focused.
**Fix**: Add `focus-visible:ring-2 focus-visible:ring-harvest-gold focus-visible:ring-offset-2` to global styles.

#### P1-6: Skip-to-Content Link
**Problem**: Screen reader/keyboard users must tab through entire navbar.
**Fix**: Add `<a href="#main" className="sr-only focus:not-sr-only">Skip to content</a>` before navbar.

#### P1-7: Extract Shared SVG Icons
**Problem**: Same SVGs (Phone, Messenger, MapPin) duplicated across 5+ components.
**Fix**: Create `src/components/icons/` directory with shared icon components.

### 6.3 Priority 2 — Nice to Have (Premium Polish)

#### P2-1: About Section Quote Blur Animation
Fade-in with `filter: blur(8px)` initial state for dramatic reveal.

#### P2-2: Seasonal Ribbon Overlays on Product Cards
Diagonal "In Season" green ribbon or "Coming Soon" gray ribbon on card images.

#### P2-3: Hero Parallax-Lite Effect
Subtle background image movement on scroll for depth perception.

#### P2-4: Staggered Animations with `staggerChildren`
Use Framer Motion's `staggerChildren` on parent containers instead of individual delays.

#### P2-5: Gradient Mesh Background Shapes
Subtle organic blob shapes in brand colors behind sections for visual richness.

#### P2-6: Floating Decorative Elements
Subtle animated leaf/grain SVG elements in section backgrounds.

---

## 7. Performance & Core Web Vitals

### 7.1 Current Architecture Strengths

- **Static Site Generation (SSG)**: All pages pre-rendered at build time — fast initial load
- **Next.js Image Optimization**: Automatic WebP/AVIF conversion, responsive srcset
- **next/font Optimization**: Fonts loaded optimally, no FOUT/FOIT
- **No external API calls**: All data is static — zero network waterfall
- **Server Components by default**: Minimal client-side JavaScript

### 7.2 Optimization Opportunities

| Metric | Target | Strategy |
|--------|--------|----------|
| **LCP** | < 2.5s | Hero image already uses `priority`; ensure proper `sizes` attribute |
| **CLS** | < 0.1 | Always specify `width`/`height` on images; reserve space for dynamic content |
| **INP** | < 200ms | Minimize client components; debounce scroll handlers |
| **TTFB** | < 800ms | SSG ensures fast TTFB; use CDN (Vercel) for hosting |
| **Bundle Size** | Minimize | Audit client component imports; avoid importing full icon libraries |

### 7.3 Speed Recommendations

1. **Image compression**: Run all `/public/images/` through lossy compression (WebP format, 80% quality)
2. **Font subsetting**: Only load Latin characters for Playfair Display (reduces 100KB+)
3. **Script deferral**: When enabling GA4/FB Pixel, use `<Script strategy="lazyOnload">`
4. **Preconnect**: Add `<link rel="preconnect">` for Google Maps embed domain
5. **Component code splitting**: Ensure heavy client components (maps, animations) are dynamically imported

---

## 8. Conversion Optimization

### 8.1 Current Conversion Funnel

```
Facebook Post/Share → Website Visit → Browse Products → Messenger Inquiry → Sale (offline)
```

### 8.2 Conversion Bottlenecks & Fixes

| Stage | Bottleneck | Fix |
|-------|-----------|-----|
| **Awareness** | No OG image for Facebook shares | Create 1200x630px OG image |
| **Interest** | Shared product images kill trust | Individual product photos |
| **Consideration** | No pricing transparency on some items | Add price ranges where possible ("P2,500-P4,000") |
| **Action** | Messenger links work but no urgency | Add "Limited stock" or "X piglets available" counts |
| **Retention** | No reason to return after purchase | Blog content, seasonal updates, community group |

### 8.3 CTA Optimization

**Current CTA hierarchy** (correct):
1. Primary: "Message Us on Facebook" (harvest-gold) — highest conversion
2. Secondary: "Call Now" (forest-green) — for urgent inquiries
3. Tertiary: "Browse Products" / "Learn More" (outline/ghost)

**Improvements**:
- Add **micro-copy** below CTAs: "Usually replies within 1 hour" under Messenger button
- Add **social proof near CTAs**: "500+ satisfied customers" badge
- **Pre-filled Messenger messages** should include product name + price inquiry (already done)
- **WhatsApp** consideration: Some Filipino farmers use WhatsApp for business — add as secondary channel?

### 8.4 Trust Signal Enhancements

| Signal | Current | Improvement |
|--------|---------|-------------|
| Testimonials | 6 text reviews | Add customer photos (with permission) |
| Farm photos | About page gallery (3 images) | Expand to 6-8 images, add image captions |
| Social proof | None quantified | Add "Est. 2024", "500+ customers served", "4.9/5 rating" |
| Certifications | None displayed | If any DA/DTI certifications exist, display them |
| Response time | Not mentioned | "Typically replies within 1 hour" badge |

---

## 9. SEO & Content Strategy

### 9.1 Current SEO Foundation (Strong)

- JSON-LD structured data: LocalBusiness, Article, FAQPage, BreadcrumbList, ItemList
- Meta tags with 19 target keywords
- Blog with 5 SEO-optimized posts
- Breadcrumbs on all sub-pages
- Canonical URLs

### 9.2 Content Growth Plan

| Month | Content Focus | Target Keywords |
|-------|--------------|-----------------|
| 1-2 | Livestock basics | "piglet price Sarangani", "baboy for sale Mindanao" |
| 3-4 | Fruit seasons | "rambutan season Philippines 2026", "langka price per kilo" |
| 5-6 | Farming guides | "pig farming tips Philippines", "goat breed comparison" |
| 7-8 | Farm life stories | "small farm Sarangani", "ECJ Sinoy farm" |
| 9-12 | Advanced topics | "pig AI service", "Duroc Pietrain cross breed" |

**Blog Target**: 2-4 posts per month, each with keywords + FAQ for rich results.

### 9.3 Local SEO Priorities

1. **Google Business Profile**: Ensure it's claimed, verified, and regularly updated
2. **Local keywords**: "livestock Alabel", "piglet for sale Sarangani", "fresh fruits General Santos"
3. **NAP consistency**: Name, Address, Phone identical across website, GBP, and Facebook
4. **Customer reviews**: Encourage Google reviews (link on contact page)
5. **Schema markup**: Already strong — maintain as pages are added

---

## 10. Accessibility Compliance (WCAG 2.1 AA)

### 10.1 Current Gaps

| Issue | Severity | Status |
|-------|----------|--------|
| No `prefers-reduced-motion` | High | Not implemented |
| No `focus-visible` styles | High | Not implemented |
| No skip-to-content link | Medium | Not implemented |
| FilterPills missing ARIA roles | Medium | Missing `role="tablist"` |
| MobileBottomBar missing `aria-label` | Medium | Some buttons lack labels |
| Footer links not in `<nav>` | Low | Missing landmark |
| Decorative SVGs missing `aria-hidden` | Low | Not consistently applied |

### 10.2 Color Contrast Compliance

All primary text combinations pass WCAG AA (4.5:1+) except:
- Footer copyright: Fix `white/40%` → `white/60%`
- Gold text on white: Never use gold as text color on white backgrounds

### 10.3 Touch Target Compliance

WCAG 2.2 requires minimum **24x24px** touch targets. Current buttons meet this. Recommend maintaining **44x44px** minimum for mobile buttons (Apple/Google HIG standard).

---

## 11. Competitive Advantage & Differentiation

### 11.1 What Makes ECJ's Web Presence Unique

1. **Bilingual (Bisaya/English)**: Speaks directly to the local market in their language
2. **No middlemen messaging**: Aligns with Alabel Food Hub Market Day's direct-to-consumer model
3. **Educational blog**: Positions ECJ as an authority, not just a seller
4. **Pig AI Service**: Unique offering that differentiates from other livestock sellers
5. **Community group**: Facebook Group creates ongoing relationship beyond transactions
6. **Farm transparency**: Location on Google Maps, real farm photos, named owner

### 11.2 Opportunities to Expand Advantage

1. **Video content**: Farm tour videos, piglet health check demos, fruit harvest reels
2. **Pricing transparency**: Show price ranges — builds trust (competitors hide prices)
3. **Customer success stories**: "How Mang Jun grew his piggery with ECJ breeding stock"
4. **Seasonal calendar**: Interactive farming calendar for Sarangani climate/seasons
5. **WhatsApp/Viber**: Add as alternative contact channels for older farmers who don't use Messenger
6. **Delivery area map**: Visual map showing pickup/delivery coverage

---

## 12. Implementation Priority Matrix

### Immediate Impact (Do First)
| Item | Effort | Impact | ROI |
|------|--------|--------|-----|
| Create OG image | Low | High | Highest — fixes Facebook sharing |
| Fix contrast issues | Low | Medium | Accessibility compliance |
| Individual product images | Medium | High | Trust & credibility |
| Refactor buttons to `Button.tsx` | Medium | Medium | Maintainability |

### Short-Term (Next 2-4 Weeks)
| Item | Effort | Impact |
|------|--------|--------|
| Nav active state scroll-spy | Medium | Medium |
| Seasonal banner component | Low | Medium |
| Focus-visible + skip-to-content | Low | Medium |
| Mobile hero height fix (85vh) | Low | Low |
| Product card image heights fix | Low | Low |
| Prefers-reduced-motion support | Low | Medium |

### Medium-Term (1-2 Months)
| Item | Effort | Impact |
|------|--------|--------|
| Blog content expansion (10+ posts) | High | High |
| GA4 + FB Pixel activation | Low | High |
| Extract shared SVG icons | Medium | Low |
| Price badge differentiation | Low | Low |
| Seasonal ribbon overlays | Medium | Low |

### Long-Term (3-6 Months)
| Item | Effort | Impact |
|------|--------|--------|
| Video content integration | High | High |
| Customer success story section | Medium | Medium |
| Interactive seasonal calendar | High | Medium |
| WhatsApp/Viber integration | Low | Medium |
| Delivery area map | Medium | Medium |
| Newsletter/SMS subscription | Medium | High |

---

## Sources

- [DesignRush — Best Agriculture Websites 2026](https://www.designrush.com/best-designs/websites/agriculture)
- [TheFinch Design — UI/UX for Agritech](https://thefinch.design/uiux-design-for-agritech/)
- [LocalLine — Farm Website Design Best Practices](https://www.localline.co/blog/farm-website-design)
- [Agnikii — Responsive Font Size Guidelines](https://agnikii.co.uk/insights/responsive-website-font-size-guidelines/)
- [A11Y Collective — WCAG Font Size Guide](https://www.a11y-collective.com/blog/wcag-minimum-font-size/)
- [DataReportal — Digital 2025 Philippines](https://datareportal.com/reports/digital-2025-philippines)
- [Farmonaut — Agriculture Industry Philippines 2024-2026](https://farmonaut.com/asia/agriculture-industry-in-the-philippines-2024-2026-outlook)
- [PSA Region XII — Livestock Inventory Sarangani Q2 2024](https://rsso12.psa.gov.ph/content/livestock-and-poultry-inventory-sarangani-province-second-quarter-2024-and-second-quarter)
- [Rappler — Alabel Sarangani Special Market](https://www.rappler.com/philippines/mindanao/alabel-sarangani-special-market-farmers-earn-big-no-middlemen/)
- [ContentSquare — Website Engagement Strategies](https://contentsquare.com/guides/website-engagement/)
- [Ofspace — Green in Branding Psychology](https://www.ofspace.co/blog/green-in-branding-and-marketing)
- [99designs — Color Psychology in Branding](https://99designs.com/logo-design/psychology-of-color)
- [MakersDen — Core Web Vitals in Next.js 2025](https://makersden.io/blog/optimize-web-vitals-in-nextjs-2025)
- [ResearchGate — Facebook Messenger Marketing for Philippine MSMEs](https://researchgate.net/publication/359852481)
- [Meltwater — Social Media Statistics Philippines 2025](https://www.meltwater.com/en/blog/social-media-statistics-philippines)

---

*Document generated: February 19, 2026*
*For: ECJ Sinoy Agri Ventures — ecjsinoy.com*
*Location: Alabel, Sarangani Province, Philippines*
