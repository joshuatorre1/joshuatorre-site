# Joshua Torre — Personal Website Specification

## 1. Goal

A single-page personal website for Joshua Emmanuel Torre, built to satisfy a Forward Deployed Engineer application requirement. The site must carry a resume, a best-work project (the FSL thesis app), and an intro video placeholder. It must be hosted at a real public URL and demonstrate the ability to ship.

---

## 2. Design System

### 2.1 Palette

| Token | Value | Usage |
|---|---|---|
| `--bg` | `#080B0F` | Page background |
| `--surface` | `#0F1318` | Cards, panels |
| `--border` | `#1E2530` | Subtle dividers |
| `--text-primary` | `#F0F4F8` | Headings, body |
| `--text-muted` | `#6B7785` | Labels, secondary text |
| `--accent` | `#00D4FF` | Cyan — links, highlights, glows |
| `--accent-dim` | `#003D4D` | Accent background tint |

### 2.2 Typography

| Role | Font | Weight | Size |
|---|---|---|---|
| Display (name) | Inter or Space Grotesk | 700–900 | clamp(3rem, 8vw, 7rem) |
| Section headings | Same | 600 | 2rem |
| Body | Inter | 400 | 1rem / 1.125rem |
| Labels / mono details | JetBrains Mono | 400 | 0.85rem |
| All fonts | Via Google Fonts CDN | — | — |

### 2.3 Visual Effects

- **Animated background:** Subtle particle field or noise-based gradient mesh that slowly shifts. Stays behind all content, low opacity (≤ 15%) so it doesn't compete with text.
- **Smooth scroll animations:** Each section fades and slides up slightly (translateY +20px → 0) as it enters the viewport. Use Intersection Observer API.
- **Accent glow:** Key UI elements (the name, CTA button, section borders) have a soft cyan box-shadow / text-shadow glow.
- **Hover states:** Cards and links lift with a subtle border-color transition and faint glow.

### 2.4 Layout

- Max content width: `900px`, centered.
- Generous vertical spacing between sections: `8rem–12rem`.
- Mobile-responsive, single-column below `640px`.

---

## 3. Page Structure (Single Scrolling Page)

```
/
├── [NAV]          Fixed top bar
├── [HERO]         Name, headline, CTAs
├── [ABOUT]        Short intro paragraph + AI tools
├── [EXPERIENCE]   Work history
├── [EDUCATION]    Degree + honors
├── [BEST WORK]    FSL thesis project
├── [VIDEO]        Intro video placeholder
└── [CONTACT]      Email + socials
```

---

## 4. Section-by-Section Content

### 4.1 NAV — Fixed Top Bar

- Left: `JT` monogram or `Joshua Torre` in mono font, small
- Right: anchor links → About · Experience · Work · Contact
- On scroll: background blurs (backdrop-filter: blur) to stay readable
- No hamburger menu needed — links collapse gracefully on mobile

---

### 4.2 HERO

**Layout:** Full-viewport-height section, vertically centered.

**Content:**
```
[animated background behind everything]

  JOSHUA EMMANUEL TORRE          ← large display font, white
  ─────────────────────────────
  Android Engineer · ML Builder  ← accent color (cyan), mono font
  Shipping production at Samsung.

  [View My Work ↓]   [Contact Me]    ← two CTA buttons
```

- Primary CTA ("View My Work") scrolls to Best Work section
- Secondary CTA ("Contact Me") scrolls to Contact section
- Below CTAs: subtle animated arrow or scroll indicator

---

### 4.3 ABOUT

**Layout:** Two-column on desktop (text left, skills grid right). Single column on mobile.

**Left — Short intro paragraph:**
> Android Engineer with 2+ years building large-scale production apps at Samsung. I led feature development for Samsung Wallet's Perks and Deals modules, shipped a PoC for executive stakeholders under a 2-week deadline, and graduated Cum Laude from De La Salle University with a thesis on ML-powered sign language recognition. I build with AI every day to move faster.

**Right — Skills grid (tag chips):**

*Technical Skills:*
`Kotlin` `Jetpack Compose` `Java` `Android SDK` `Android Studio` `MVVM` `MVI` `Python` `JavaScript` `C/C++` `Machine Learning` `MATLAB`

*AI Tools I Use Daily:*
`Claude / Claude Code` `ChatGPT / GPT-4`

---

### 4.4 EXPERIENCE

**Layout:** Vertical timeline or stacked cards. Each card has a faint left border in accent color.

#### Card 1 — Current
```
Android Engineer                          May 2024 – Present
Samsung R&D Institute Philippines
```
- Android developer for **Samsung Wallet**, supporting a US-based client on a large-scale production app with multiple high-traffic modules.
- **Module Lead — Perks:** Owned feature development, enhancements, and maintenance for one of the app's main tabs.
- **Module Lead — Deals & Cashback:** Enabled users to discover promotions, offers, and rewards within the Samsung Wallet ecosystem.
- Implemented features with Jetpack Compose, Kotlin, and modern Android architecture components.
- Delivered a Proof of Concept integration in a compressed **2-week timeline** for executive and partner review; received commendation from leadership and stakeholders.
- Collaborated with cross-functional teams (product, design, QA, backend) to ship US market requirements.

#### Card 2
```
Data Engineer Intern                      Apr 2023 – Aug 2023
Delivery Hero (foodpanda)
```
- Oversaw data pipeline health and resolved incidents to ensure seamless access for data consumers.
- Migrated legacy views to updated, higher-quality models.
- Created internal documentation for knowledge sharing and onboarding.

---

### 4.5 EDUCATION

**Layout:** Single clean card.

```
BS Computer Engineering                   Sep 2019 – Dec 2023
De La Salle University – Manila
```
- **Cum Laude**
- St. La Salle Scholar — granted to academically competent, financially challenged high school students
- DOST-SEI RA 7687 Scholar — awarded to top-performing students pursuing science & technology careers

---

### 4.6 BEST WORK

**Layout:** Feature card — wider than the rest, has a mock "app window" or image frame on one side and text on the other. On mobile, stacks vertically.

**Project title:**
```
FSL Recognition App
Filipino Sign Language · ML · Android · Kotlin
```

**Description:**
> Designed and developed an Android mobile application capable of interpreting **105 Filipino Sign Language (FSL) glosses** using computer vision and machine learning. The app uses the FSL105 dataset for model training and runs inference on-device, making it usable in real conditions without internet connectivity.

**What I shipped:**
- Full Android app in Kotlin with real-time camera input
- ML model trained on the FSL105 dataset, integrated via TFLite
- Vision pipeline that classifies hand gestures into 105 distinct glosses
- Published research: undergraduate thesis (2022–2023)

**Demo:**
- Embed a short screen-recording / GIF of the app in action (to be provided)
- Link to published paper: https://www.semanticscholar.org/paper/Development-of-Vision-Based-Mobile-Application-for-BautistaBautista/594dc8938e38aef5fef9b640dca34468bf446d66

**Visual treatment:**
- Image/video frame styled like an Android phone mockup (dark bezel, rounded corners)
- Or a simple 16:9 video embed with a play button overlay

---

### 4.7 INTRO VIDEO

**Layout:** Centered section with a large video player frame.

**State:** Placeholder until video is recorded.

**Placeholder design:**
```
┌─────────────────────────────────────────┐
│                                         │
│           ▶  Coming Soon                │
│    "A 60-second intro from Joshua"      │
│                                         │
└─────────────────────────────────────────┘
```
- Styled as a dark video frame with cyan dashed border
- Once video is recorded: swap in a `<video>` tag or YouTube/Loom embed

**Section heading:** "A Quick Intro"

---

### 4.8 CONTACT

**Layout:** Minimal, centered.

**Content:**
```
Let's talk.

joshuatorre.careers@gmail.com    [Copy] [Email]

[LinkedIn ↗]    [GitHub ↗]
```

**Links:**
- LinkedIn: https://www.linkedin.com/in/joshua-emmanuel-torre/
- GitHub: https://github.com/joshuatorre1
- Phone: **not shown on public site**

---

## 5. Tech Stack

| Layer | Choice | Why |
|---|---|---|
| Framework | **Plain HTML + CSS + Vanilla JS** | No build step, fastest to ship, easy to host anywhere |
| Animations | **GSAP (free tier) or CSS transitions + Intersection Observer** | Smooth scroll animations without a framework |
| Background FX | **particles.js or tsParticles** (lightweight) | Animated particle field, configurable |
| Icons | **Lucide Icons** (CDN) | Clean, minimal icon set |
| Fonts | **Google Fonts CDN** — Inter + JetBrains Mono | No install needed |
| Hosting | **Vercel** (free tier) | Real public URL in under 2 minutes via GitHub push |

> **Why not React/Next.js?** The site is content-static — no routing, no data fetching, no component reuse at scale. Plain HTML ships faster, loads faster, and is easier to maintain for a single page. If a live demo component is added later, a `<script>` module is sufficient.

---

## 6. Hosting Plan

1. Create a GitHub repo: `joshuatorre-site`
2. Push the HTML/CSS/JS files
3. Connect to **Vercel** → auto-deploys on every push
4. Public URL: `joshuatorre.vercel.app` (or a custom domain if purchased)

---

## 7. File Structure

```
/
├── index.html
├── style.css
├── main.js
├── assets/
│   ├── fsl-demo.mp4        ← app screen recording (to be added)
│   └── fsl-thumbnail.jpg   ← project thumbnail
└── SPEC.md                 ← this file
```

---

## 8. Open Items (needs Joshua's input before publishing)

| # | Item | Status |
|---|---|---|
| 1 | Intro video recording | ⏳ To be recorded |
| 2 | FSL app screen recording or screenshots | ⏳ To be provided |
| 3 | Custom domain (optional) | ⏳ Optional purchase |
| 4 | Phone number on public site | ✅ Hidden — email + socials only |

---

## 9. Suggested Headline Options

Choose one (or suggest your own):

1. **"Android Engineer · ML Builder · Shipping production at Samsung."** ← recommended, specific and punchy
2. "Mobile Engineer building intelligent apps with Kotlin and machine learning."
3. "Android Engineer. Cum Laude. Module lead at Samsung Wallet."
