# OneHRM Website: Multi-page Plan

## Objective

Evolve the current single landing page into the OneHRM marketing website without losing the existing design. The existing landing page remains available as its own linked page; the new website home page becomes the root route.

## Proposed site map

| URL | Page | Purpose |
| --- | --- | --- |
| `/` | Home | Main OneHRM overview, key benefits, product highlights, trust signals, and primary calls to action. |
| `/about-us` | About Us | OneHRM story, mission, values, team/company information, and credibility. |
| `/packages` | Packages | Plans, inclusions, comparisons, and conversion calls to action. |
| `/faq` | FAQ | Frequently asked questions. Link from Packages and the footer. |
| `/contact-us` | Contact Us | Enquiry form, contact details, business hours, and location/social links. |
| `/demo` | Book a Demo | Lead-capture page, following the intended public URL pattern such as `v3.onehrm.com.my/demo`. |
| `/landing` | Existing Landing Page | Preserve the current local landing page as a standalone campaign/overview page, linked from the main website where appropriate. |
| `/privacy-policy` | Privacy Policy | Footer-only legal page. |
| `/terms-of-service` | Terms of Service | Footer-only legal page. |
| `/refund-policy` | Refund policy | Footer-only legal page | 
| `/delete-policy` | Delete policy | Footer-only legal page |; adjust the title to the business's approved policy name. |

> Final policy names and legal copy should be approved by the business/legal owner before publication.

## Structure and navigation

```text
Header
+-- Home
+-- About Us
+-- Packages
|   `-- FAQ
+-- Contact Us
+-- Landing Page
`-- Book a Demo (primary CTA)

Footer
+-- Product / company links
+-- Packages
+-- FAQ
+-- Contact Us
+-- Book a Demo
+-- Landing Page
`-- Policies
    +-- Privacy Policy
    +-- Terms of Service
    +-- Refund Policy
    `-- Delete Policy
```

## Recommended file organisation

Keep shared styling, scripts, header, and footer centralised so the pages stay consistent.

```text
OneHRM/
+-- index.html                 # New Home page
+-- landing/
|   `-- index.html             # Current landing page, retained
+-- about-us/
|   `-- index.html
+-- packages/
|   `-- index.html
+-- faq/
|   `-- index.html
+-- contact-us/
|   `-- index.html
+-- demo/
|   `-- index.html
+-- privacy-policy/
|   `-- index.html
+-- terms-of-service/
|   `-- index.html
+-- refund-policy/
|   `-- index.html
+-- delete-policy/
|   `-- index.html
+-- assets/
+-- components/                # Reusable header, footer, and shared fragments
+-- styles.css                 # Global design tokens and shared styles
+-- carousel.js                # Shared interactive behaviour where needed
`-- server.js                  # Local development route handling
```

For clean URLs such as `/demo`, configure the local server and production host to resolve a directory route to its `index.html`. Ensure every page uses root-relative asset paths (for example, `/assets/logo/1.jpg`) so nested routes work reliably.

## Content ownership checklist

- [ ] Confirm the main navigation labels and their order.
- [ ] Provide final company story, mission, values, and approved About Us images.
- [ ] Confirm package names, prices, feature limits, billing terms, and CTA destinations.
- [ ] Prepare the FAQ questions and approved answers.
- [ ] Confirm contact email, phone/WhatsApp, address, business hours, and social links.
- [ ] Define demo form fields, recipient inbox/CRM destination, consent text, and success message.
- [ ] Supply approved legal copy for all four policies.
- [ ] Decide whether `/landing` is shown in the main navigation or only used in campaigns/footer.

## Build checklist

### 1. Foundation

- [ ] Back up the current `index.html` as `/landing/index.html` and verify it renders unchanged.
- [ ] Create the new Home page at `/`.
- [ ] Establish shared colours, type scale, buttons, spacing, and responsive rules in `styles.css`.
- [ ] Create a consistent reusable header, mobile menu, footer, and primary "Book a Demo" CTA.
- [ ] Update `server.js` so directory URLs such as `/demo` serve `demo/index.html`.
- [ ] Add a custom 404 page or friendly fallback if the host supports it.

### 2. Core pages

- [ ] Build Home with hero, product summary, benefits, customer proof, package teaser, FAQ teaser, and CTA.
- [ ] Build About Us with company story, mission, values, and trust-building content.
- [ ] Build Packages with plan cards, feature comparison, billing notes, FAQ links, and demo CTA.
- [ ] Build FAQ with accessible expandable questions and links back to Packages/Contact Us.
- [ ] Build Contact Us with validated form states and clear alternative contact methods.
- [ ] Build Demo at `/demo` with a focused form, privacy consent, and confirmation state.
- [ ] Move and link the existing landing page at `/landing` without changing its visual layout unnecessarily.

### 3. Legal and footer

- [ ] Create all four policy pages using one consistent legal-page template.
- [ ] Add policy links and copyright/company details to every footer.
- [ ] Check that policy links open correct internal pages and do not lead to placeholders.

### 4. Quality checks before launch

- [ ] Test every navigation, footer, CTA, form, FAQ, and logo link.
- [ ] Test routes directly: `/`, `/about-us`, `/packages`, `/faq`, `/contact-us`, `/demo`, and `/landing`.
- [ ] Test mobile, tablet, and desktop layouts.
- [ ] Verify keyboard navigation, visible focus states, heading order, image alt text, and readable colour contrast.
- [ ] Optimise images and use meaningful page titles/meta descriptions.
- [ ] Add favicon, social sharing metadata, analytics/cookie consent requirements, and form spam protection as applicable.
- [ ] Verify production hosting supports clean directory URLs before deployment.

## Suggested delivery order

1. Preserve the current landing page and set up clean routes.
2. Build shared navigation, footer, and visual system.
3. Launch Home, Packages, FAQ, Contact Us, and Demo.
4. Add About Us and the approved policy content.
5. Complete responsive, accessibility, SEO, and link/form QA.
