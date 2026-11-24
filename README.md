# West Insurance Website

A multi-page, fully responsive, full-width website for **West Insurance**, an **independent insurance agency** operated by **Nexvolt LLC**. The site presents five lines of coverage, lists the insurance brands the agency can help compare, and sends visitors straight to a phone call.

![Home page hero](screenshots/home-hero.png)

> **About the screenshots in this README:** they were captured in a sandbox that could not load the template's demo photos (hosted on an external server). Photos appear as neutral gray-blue placeholders here. On the live site, the real photos load in their place. Layout, text, icons and colors are exactly as built.

---

## Table of contents

1. [Business details](#1-business-details)
2. [What the website includes](#2-what-the-website-includes)
3. [Project structure](#3-project-structure)
4. [Pages in detail](#4-pages-in-detail)
5. [Design system](#5-design-system)
6. [Animations and hover effects](#6-animations-and-hover-effects)
7. [Responsive behavior](#7-responsive-behavior)
8. [Independence disclaimer and legal pages](#8-independence-disclaimer-and-legal-pages)
9. [How to run it locally](#9-how-to-run-it-locally)
10. [How to deploy it](#10-how-to-deploy-it)
11. [How to customize it](#11-how-to-customize-it)
12. [Before you go live: checklist](#12-before-you-go-live-checklist)
13. [Credits and third-party resources](#13-credits-and-third-party-resources)

---

## 1. Business details

| Item | Value |
|---|---|
| Website / brand name | **West Insurance** |
| Website address | westinsurance.group |
| Operated by | **Nexvolt LLC** |
| Business type | Independent insurance agency |
| Phone | **+1 (888) 920-0743** (`tel:+18889200743`) |
| Email | **contact@westinsurance.group** |

### Services offered

| Service | Tagline used on the site |
|---|---|
| Auto insurance | Coverage for the vehicles you drive every day. |
| Home insurance | Protection for your house and what’s inside it. |
| Life insurance | Financial support for the people who depend on you. |
| Renters insurance | Cover your belongings and liability while you rent. |
| Business insurance | Coverage options for owners and their operations. |

### Insurance brands shown on the site

Bristol West Insurance · Bristol West Insurance Company · Bristol West · Bristol Insurance · Bristol West Auto Insurance · GEICO · Nationwide · American Family · Farmers Insurance

These are shown as **plain text names** (no logos), always together with a note that West Insurance is independent and **not affiliated with** any of them.

---

## 2. What the website includes

- **7 pages:** Home, Services, About Us, Contact Us, Privacy Policy, Terms & Conditions, Refund & Return Policy
- **Click-to-call everywhere:** the header **CALL NOW** button, service cards, hero, call-to-action buttons and the mobile menu all dial the agency directly
- **Click-to-email** links in the top bar, contact page and footer
- **Services section** with the five coverage types
- **Brands section** (shown on the Home and Services pages) with the independence note
- **Footer disclaimer on every page** stating the agency is independent and not affiliated with any carrier or brand named
- **Full-width layout** that uses the whole screen on desktop
- **Scroll and hover animations**, a scroll progress bar and a back-to-top button
- **Fully responsive** on desktop, tablet and phone
- **Plain HTML, CSS and JavaScript.** No framework, no build step, no database

---

## 3. Project structure

```
westinsurance/
├── index.html                  ← Home page
├── services.html               ← Services page
├── about.html                  ← About Us page
├── contact.html                ← Contact Us page
├── privacy-policy.html         ← Privacy Policy
├── terms-and-conditions.html   ← Terms & Conditions
├── refund-return-policy.html   ← Refund & Return Policy
├── README.md                   ← This file
├── assets/
│   ├── style.css               ← All styles (shared by every page)
│   └── main.js                 ← Menu, sticky header, counters, animations, forms
└── screenshots/                ← Images used in this README
```

Every page loads the same `assets/style.css` and `assets/main.js`, so a style change made once applies across the whole site. Keep the `assets` folder next to the HTML files.

---

## 4. Pages in detail

### 4.1 Home page: `index.html`

![Home page (full)](screenshots/home.png)

The Home page is the main landing page. Sections from top to bottom:

| # | Section | What it contains |
|---|---|---|
| 1 | **Top bar** | Social icons, clickable phone number and email |
| 2 | **Header / navigation** | Logo, menu (Home, About Us, Services dropdown, Contact Us) and the **CALL NOW** button. The header becomes dark and sticky when you scroll |
| 3 | **Hero** | “Your independent insurance agency” and the headline “Coverage that fits your life”, an **Our Services** button and a clickable phone number |
| 4 | **Feature cards** | Independent Advice · Multiple Carriers · Personalized Coverage · Support When It Counts |
| 5 | **About** | Introduction to the agency, “5 lines of coverage” badge, Licensed Agents and Client-First Service highlights, Contact Us button |
| 6 | **Services + Brands** | The five service cards (each with a **Call for a quote** link), then the **Brands We Help You Compare** grid with the independence note, then a call button |
| 7 | **Call to action** | “One independent agency. Many coverage options.” with a **Talk to an agent** call button and a review-rating line |
| 8 | **Call box** | “Ready to review your coverage? Call us today.” with the phone number |
| 9 | **How it works** | 1. Talk to an agent → 2. Compare your options → 3. Get covered |
| 10 | **Free quote form** | Name, phone and email fields |
| 11 | **Stats bar** | Animated counters (5 lines of coverage, 10+ carrier options, 100% independent advice, 1 agency / one call) |
| 12 | **Testimonials** | Two client review cards |
| 13 | **Insurance tips** | Two article cards and an **Ask an agent** call button |
| 14 | **Footer** | Newsletter signup, services, contact info, useful links, **independence disclaimer**, copyright |

**Hero close-up**

![Hero](screenshots/home-hero.png)

**Services and brands close-up**

![Services and brands](screenshots/home-services-brands.png)

The five services are laid out as three cards on the first row and two centered cards on the second row. On tablets they become a 2-column grid, and on phones a single column.

---

### 4.2 Services page: `services.html`

![Services page](screenshots/services.png)

- Page banner with breadcrumb (Home / Services)
- **One full row per service**, alternating image left and right. Each row has an anchor id, so menu links jump straight to it: `#auto`, `#home`, `#life`, `#renters`, `#business`
- Each row lists typical coverage areas and has a **Call for a quote** button:
  - **Auto:** liability, collision and comprehensive, uninsured / underinsured motorist, medical payments and roadside options
  - **Home:** dwelling protection, personal property, personal liability, additional living expenses
  - **Life:** term options, permanent options, family income needs, final expenses and debts
  - **Renters:** personal property, personal liability, additional living expenses, valuable items
  - **Business:** general liability, commercial property, commercial auto, workers’ compensation and business owner’s policies
- A note that coverages and limits vary by carrier and state
- The **Brands We Help You Compare** section with the independence note

---

### 4.3 About Us page: `about.html`

![About Us page](screenshots/about.png)

- Page banner with breadcrumb
- Story of the agency: independent, not tied to one insurance company, compares carriers on the client’s behalf
- Images, the “5 lines of coverage” badge, and the *Independent Advice* and *Client-First Service* highlights
- A call button with the phone number
- The **How it works** 3-step process

---

### 4.4 Contact Us page: `contact.html`

![Contact Us page](screenshots/contact.png)

- Three contact cards: **Call** (+1 (888) 920-0743), **Email** (contact@westinsurance.group), **Operated by** Nexvolt LLC. The phone and email cards are clickable
- **Request a Free Quote** form with name, phone, email, type of insurance (Auto, Home, Life, Renters, Business) and a message box
- Currently the form shows a “thank you” message only. See [the checklist](#12-before-you-go-live-checklist) to connect it to a real email or form service

---

### 4.5 Privacy Policy: `privacy-policy.html`

![Privacy Policy](screenshots/privacy-policy.png)

Covers: information collected, how it is used, sharing with carriers and service providers, cookies and analytics, security, your choices, children’s privacy, third-party websites and brands, policy changes, and contact details.

### 4.6 Terms & Conditions: `terms-and-conditions.html`

![Terms and Conditions](screenshots/terms-and-conditions.png)

Covers: who we are, **independence and third-party brands**, informational use only, quotes and coverage (nothing is insured until the carrier confirms in writing), accuracy of information, acceptable use, intellectual property, calls and messages, disclaimer of warranties, limitation of liability, changes, and contact details.

### 4.7 Refund & Return Policy: `refund-return-policy.html`

![Refund and Return Policy](screenshots/refund-return-policy.png)

Covers: free quotes and consultations, insurance premiums (set by the carrier, no physical product returns), cancelling a policy, agency or service fees, billing errors and duplicate payments, refund timing, and how to request help.

> All three policy pages are **general templates**, not legal advice. See the [checklist](#12-before-you-go-live-checklist).

---

## 5. Design system

All design values are CSS variables at the top of `assets/style.css`:

| Token | Value | Use |
|---|---|---|
| `--primary` | `#FFB238` | Yellow accent: buttons, icons, lines |
| `--primary-dark` | `#A7711C` | Hover text for links |
| `--dark` | `#0F101D` | Headings, dark sections, footer |
| `--text` | `#414141` | Body text |
| `--muted` | `#787878` | Secondary text |
| `--cream` | `#F8F3EC` | Services and blog section background |
| `--font` | Inter (Google Fonts) | All text |
| `--gutter` | `clamp(20px, 5vw, 96px)` | Side margin of the full-width layout |

Icons come from **Font Awesome 6.4**. The logo uses a shield icon (`fa-shield-halved`) with the text **WEST INSURANCE**.

---

## 6. Animations and hover effects

All animations use pure CSS plus a small amount of JavaScript in `assets/main.js`.

**Animations**

| Effect | Where |
|---|---|
| Fade-up entrance on load | Hero text, page banners |
| Slide-down | Sticky header when you scroll |
| Scroll reveal, one item after another | Cards, sections, brand boxes, steps, footer |
| Floating | “5 lines of coverage” badge |
| Pulse ring | CALL NOW button, hero phone icon |
| Counting numbers | Stats bar |
| Scroll progress bar | Thin yellow line at the top of the screen |
| Back-to-top button | Appears after scrolling down |

**Hover effects**

| Element | Effect |
|---|---|
| Buttons | Light shine sweep, lift, shadow, phone icon shakes |
| Menu links | Sliding yellow underline; the dropdown arrow flips |
| Feature, review and blog cards | Lift with a bigger shadow; icons spin and turn yellow |
| Service cards | Lift, image zoom, icon spins |
| Brand boxes | Turn dark, shield icon spins in yellow |
| Process steps | Box lifts and turns dark |
| Footer links | Slide to the right |
| Social icons | Lift, round ones spin |
| Form fields | Soft yellow glow when focused |

If a visitor’s device is set to **reduce motion**, every animation and transition turns off automatically. If the JavaScript ever fails to load, the page still shows normally and nothing stays hidden.

---

## 7. Responsive behavior

| Screen width | What happens |
|---|---|
| **Above 1100px** | Full desktop layout, full width |
| **Up to 1100px** | Footer and blog switch to two columns |
| **Up to 991px** | Menu becomes a hamburger. Header phone and email bar hides. Most sections stack. The service cards become a 2-column grid. A **Call now** item appears in the mobile menu |
| **Up to 600px** | Single column everywhere, smaller text, buttons stack |

**Mobile view**

<img src="screenshots/mobile-home.png" alt="Mobile home page" width="300">

---

## 8. Independence disclaimer and legal pages

Because the site names well-known insurance brands, the independence message appears in **three places**:

1. **Brands section** (Home and Services): a note directly under the brand names
2. **Footer disclaimer on every page** (shown below)
3. **Terms & Conditions**: the section *Independence and Third-Party Brands*

![Footer with disclaimer](screenshots/footer-disclaimer.png)

The disclaimer states that West Insurance is an independent agency operated by Nexvolt LLC, is **not an insurance company**, is **not owned by, affiliated with, sponsored by or endorsed by** any carrier or brand named, that brand names are the property of their owners, that quotes and coverage depend on carrier, state and underwriting, and that **coverage is not in effect until confirmed in writing by the carrier**.

---

## 9. How to run it locally

No installation is needed.

1. Unzip the project folder.
2. Double-click `index.html` to open it in your browser. Or, for a local server:

```bash
cd westinsurance
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

An internet connection is needed for the Google Fonts, Font Awesome icons and the demo photos.

---

## 10. How to deploy it

The site is static, so it works on any static host or ordinary web hosting:

- **Shared hosting / cPanel:** upload everything to `public_html/`
- **Netlify, Vercel, Cloudflare Pages, GitHub Pages:** drag and drop or connect the folder. No build command, publish directory is the project root
- Point the **westinsurance.group** domain to the host and enable HTTPS

---

## 11. How to customize it

| I want to change… | Do this |
|---|---|
| **Phone number** | Search all `.html` files for `+18889200743` and `+1 (888) 920-0743` and replace both |
| **Email** | Search for `contact@westinsurance.group` and replace |
| **Colors** | Edit the variables under `:root` at the top of `assets/style.css` |
| **Services text** | Edit the five `<article class="svc">` cards in `index.html` and the five `.svc-row` blocks in `services.html` |
| **Brands list** | Edit the `<div class="brand">` items in `index.html` and `services.html` |
| **Footer disclaimer** | Edit the `<div class="disclaimer">` block (it is repeated on every page) |
| **Turn off animations** | Delete the *POLISH* section at the bottom of `assets/style.css` and the “Polish” block at the bottom of `assets/main.js` |
| **Add a page** | Copy an existing inner page (for example `about.html`), keep the header and footer, change the banner title and content |

Each page repeats the same header and footer markup, so a change to the menu or footer must be made in all 7 HTML files.

---

## 12. Before you go live: checklist

- [ ] **Brand names:** confirm that West Insurance can legally quote or place policies with the brands listed. If not, remove any you cannot work with. Showing brand names without that relationship can mislead visitors and may cause legal trouble
- [ ] **Legal pages:** have a lawyer review the Privacy Policy, Terms & Conditions and Refund Policy so they match your real practices, your state and your licenses (for example the statement that personal information is not sold, and the refund terms)
- [ ] **Insurance license details:** many states require agency license information to be shown on the site. Add it if required
- [ ] **Forms:** the quote form, contact form and newsletter form currently only show a thank-you pop-up. Connect them to an email or form service such as Formspree, Netlify Forms or your own backend, and update the `data-demo` forms
- [ ] **Images:** the photos currently load from the original demo site. Download or replace them with your own and host them yourself
- [ ] **Testimonials:** the two reviews and their names and photos are placeholders. Replace them with real reviews or remove the section
- [ ] **Stats bar:** edit the numbers to match your real figures
- [ ] **Social links:** the social icons point to `#`. Add your real profile URLs
- [ ] **Address and hours:** no address or opening hours are shown. Add them if you want them
- [ ] **SEO and sharing:** add a favicon, a social-sharing image, and a `sitemap.xml` / `robots.txt`
- [ ] **Cookie notice:** add a cookie banner if you add analytics or advertising tools

---

## 13. Credits and third-party resources

- **Layout and demo imagery:** based on the *Finsurance* demo template, with the page content rewritten for West Insurance. The photos are hosted on the demo site and are for preview only. Use your own licensed images in production
- **Fonts:** [Inter](https://fonts.google.com/specimen/Inter) via Google Fonts
- **Icons:** [Font Awesome](https://fontawesome.com) 6.4 (free) via cdnjs
- **Brand names:** Bristol West, GEICO, Nationwide, American Family, Farmers Insurance and any related names are trademarks of their respective owners. West Insurance is not affiliated with them

---

© 2026 West Insurance, operated by Nexvolt LLC. All rights reserved.
