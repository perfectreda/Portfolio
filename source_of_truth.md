# Portfolio Website — Source of Truth (`source-of-truth.md`)

This document is the complete specification for building and maintaining an Electrical Engineering portfolio website focused on **Energy Conversion**, **Embedded Systems**, **PCB Design**, and **Industrial Automation**. Coding agents must follow this layout, taxonomy, schema, and design system without inventing unrequested complexity.

## 0. Mandatory Agent Pre-Build Setup

Before writing any code, UI, or copy, the build agent **must**:
1. Download and enable the **`ponytail`** skill.
2. Download and enable the **`slop`** skill.
3. Apply both skills throughout layout, styling, and copy generation.

## 1. Project Goals & Core Principles

* **Primary Audience:** Engineering recruiters, R&D teams, industrial companies (automation, engineering bureaus, energy), and freelance hardware/PCB clients.
* **Core Purpose:** Showcase physical hardware, simulations, firmware, and test results in a clean, fast, ongoing project log.
* **Publishing Workflow:** Adding a new project must require **only** dropping a new Markdown (`.md`) file into the projects folder and adding its images/files—no manual HTML editing.
* **URL-Filterable Sharing:** Every category filter must update the URL (e.g., `/projects?tag=industrial-automation`) so the owner can send pre-filtered links tailored to a specific job application or client.

## 2. Tech Stack & Deployment

| Layer | Choice | Rationale |
| :--- | :--- | :--- |
| **Framework** | **Astro** (Static Site Generation + Content Collections) | Zero-JS by default, native Markdown/YAML schema validation, fast builds. |
| **Repository** | `https://github.com/perfectreda/Portfolio` | Canonical GitHub repository. |
| **Styling** | **Tailwind CSS** | Rapid, consistent utility styling with clean responsive breakpoints. |
| **Hosting** | **GitHub Pages** or **Cloudflare Pages** | Free hosting, custom domain ready, auto-deploys on `git push`. |
| **Interactive Extras** | Static `iframe` or `/boms/` route for KiCad Interactive HTML BOMs | Lets visitors inspect PCB BOMs and placements directly in-browser. |

## 3. Visual Design System ("Precision Hardware Lab")

The aesthetic should feel like modern lab instrumentation—sharp, technical, high-contrast, and free of generic AI-template styling.

### Strict 3-Color System (60-30-10 Rule)

Use **only three main colors** across the entire UI: two harmonious cool colors on the blue-teal side of the color wheel (**60%** + **30%**), contrasted by **one complementary Signal Red** directly opposite them on the color wheel (**10%**). Use neutral off-white/slate only for readable text. Do **not** add extra accent hues (no cyan, green, or amber badges).

| Role | Share | Color Name | Hex | Usage |
| :--- | :--- | :--- | :--- | :--- |
| **Dominant** | **60%** | Deep Obsidian Navy | `#0A1118` | Main page background (`bg-primary`) |
| **Secondary** | **30%** | Deep Steel Teal | `#13232E` | Project cards, navbar, spec panels, subtle `#1E3545` 1px borders (`bg-surface`) |
| **Complementary Accent** | **10%** | Signal Red | `#EF4444` | Primary CTAs, active tag pills, focus rings, key highlights, hover states (`#DC2626`) |
| **Typography Neutral** | — | Crisp Off-White / Muted Slate | `#F1F5F9` / `#94A3B8` | Headings, body copy, and secondary metadata (WCAG ≥ 4.5:1 contrast) |

### Typography & Spacing (No `Inter`)

* **Strict Font Ban:** Do **not** use `Inter`, `Roboto`, or generic system defaults.
* **Headings & Display:** `Space Grotesk` (sharp, engineered geometric sans-serif with strong presence for hardware/R&D audiences).
* **Body Copy:** `IBM Plex Sans` (crisp, technical editorial readability built for engineering documentation).
* **Technical Specs, Ratings, Dates & Tags:** `JetBrains Mono` (monospace for voltage/current ratings, MCU names, protocols, and timestamps).
* **Container:** Max width `1120px`, centered, `24px` horizontal padding on mobile, `48px` section vertical spacing.

## 4. Category & Tag Taxonomy

Do **not** use separate folders per category. Use **one unified project feed** with **4 filterable tags** (projects can have multiple tags):

| Tag Label | URL Slug | Scope |
| :--- | :--- | :--- |
| **Power Electronics** | `power-electronics` | Inverters, motor drivers, BMS, DC-DC converters, PSIM/MATLAB simulations |
| **PCB & Hardware** | `pcb-hardware` | KiCad schematics, multi-layer PCB layouts, 3D renders, BOMs, bench prototypes |
| **Embedded & Firmware** | `embedded-firmware` | ESP32/STM32/x86 code, CAN bus, FOC/SVPWM/PID control loops, IoT telemetry |
| **Industrial & Automation** | `industrial-automation` | TIA Portal (PLC/HMI), EPLAN schematics, Caneco BT sizing, ETAP studies |

## 5. Site Map & Page Layouts

### Global Navigation (Sticky Top Bar)

* **Left:** Brand mark `[Full Name] // EE` (links to `/`, with `//` in Signal Red `#EF4444`)
* **Center/Right:** `Projects` (`/projects`), `About` (`/about`), `Contact` (`/contact`)
* **Far Right Actions:** GitHub icon link (`https://github.com/perfectreda`), `CV (PDF)` button (outlined in `#1E3545`, hover border `#EF4444`).
* **Mobile:** Collapses into a clean hamburger menu.

### Page 1: Home (`/`)

1. **Hero Section (Above the Fold)**
   * **Eyebrow (monospace, `#EF4444`):** `ELECTRICAL ENGINEERING • ENERGY CONVERSION & EMBEDDED SYSTEMS`
   * **Headline (`Space Grotesk`):** Clear 1-line positioning statement (e.g., *"Designing power electronics, custom PCBs, and embedded control systems from simulation to bench test."*).
   * **Subheadline (`IBM Plex Sans`):** 1–2 sentences covering KiCad hardware design, motor drives/inverters, and industrial automation.
   * **CTAs:** Primary solid Signal Red (`#EF4444`) button `View Projects` (`/projects`) + Secondary Steel Teal (`#13232E`) button `Get in Touch` (`/contact`).
2. **Featured Projects (3-Card Grid)**
   * Displays the top 3 projects where `featured: true` (sorted newest first).
   * Link below grid: `Browse all projects →` (`/projects`).
3. **Latest Updates (Compact List)**
   * 3–5 most recent project posts showing `[Date] — [Project Title] — [Primary Tag]`.
4. **Core Engineering Stack (Compact 4-Column Grid)**
   * **Power & Simulation:** PSIM, MATLAB/Simulink, LTspice
   * **PCB & CAD:** KiCad (multi-layer, Fabrication Toolkit, iBOM), AutoCAD
   * **Embedded & Code:** C/C++, ESP32, 8086 Assembly, Python, CAN bus
   * **Industrial:** EPLAN Electric P8, Siemens TIA Portal, Caneco BT
5. **Footer**
   * Name, location (`Algeria`), quick links (`GitHub`, `LinkedIn`, `Email`), and copyright.

### Page 2: Projects Archive (`/projects`)

1. **Page Header:** Title `Projects` + 1-line subtitle.
2. **Filter & Sort Bar:**
   * Horizontal clickable tag pills: `All`, `Power Electronics`, `PCB & Hardware`, `Embedded & Firmware`, `Industrial & Automation`.
   * Active pill uses Signal Red (`#EF4444`); inactive pills use Steel Teal (`#13232E`) with `#1E3545` border.
   * Clicking a pill filters the grid client-side (instant, no page reload) **and** updates `?tag=<slug>` in the URL.
   * Loading `/projects?tag=<slug>` initializes the page with that tag active.
3. **Project Grid (2 columns on desktop, 1 on mobile):**
   * Sorted **newest first** by `date`.
   * **Project Card Anatomy:**
     * **Top:** 16:9 hero image (KiCad 3D render, assembled PCB photo, or simulation plot) with subtle zoom on hover.
     * **Meta Row:** Status badge (`Tested`, `In Progress`, `Prototype`, `Simulation` styled strictly with the 3-color palette—e.g., Signal Red dot/border for active/live, muted Steel Teal pill for archived/sim) + `YYYY-MM` date in monospace.
     * **Title:** Project name (`Space Grotesk`).
     * **Summary:** Max 2 lines describing what it does (`IBM Plex Sans`).
     * **Key Specs Pill Row:** 2–3 monospace pills (e.g., `48V–72V`, `CAN 500kbps`, `KiCad 4-Layer`).
     * **Tag Pills:** Category tags.

### Page 3: Project Case Study (`/projects/[slug]`)

Every project page renders from Markdown using this exact 6-part structure:

1. **Header & Quick-Spec Card**
   * Back link (`← All Projects`), Title, Status badge, Date, Tag pills, and 1-line summary.
   * **2-Column Spec Table / Grid:** Voltage/Current ratings, Controller/MCU, Protocols, Tools used, Role (Solo vs. Team size).
   * **Action Buttons:** `GitHub Repo`, `Schematic (PDF)`, `Interactive BOM`, `Demo Video` (render only buttons whose URLs exist in frontmatter).
   * **Hero Visual:** Full-width 16:9 image or embedded short demo clip.
2. **Section 1 — Problem & Design Requirements**
   * Engineering goal and 3–4 measurable target specs.
3. **Section 2 — System Architecture**
   * Block diagram (SVG/PNG), power stage/sensing topology, and component selection rationale.
4. **Section 3 — Hardware, Simulation & Firmware**
   * KiCad schematic/layout highlights, PSIM/MATLAB plots, and firmware/control loop logic (FOC, SVPWM, PID, state machine, or protection).
5. **Section 4 — Testing & Results**
   * Bench validation photos, oscilloscope waveforms, thermal checks, and a **Target vs. Measured** Markdown table + brief lessons learned.
6. **Section 5 — Deliverables & Downloads**
   * Direct links to source repo, Gerbers/BOM, and documentation.

### Page 4: About (`/about`)

* **Bio:** Concise engineering profile—specialization in Energy Conversion and Embedded Systems, hands-on hardware focus, and openness to R&D, industrial engineering, and freelance PCB/embedded work.
* **Education & Focus:** University program, key technical domains (coupled magnetic systems, DC/AC machines, power electronics, embedded control).
* **Tools & Lab Stack:** Grouped cleanly by category (matching the 4-column stack on Home).
* **Downloadable CV:** Direct PDF download button.

### Page 5: Contact (`/contact`)

* **Direct Channels:**
  * Email (`[Email Address]`)
  * GitHub (`https://github.com/perfectreda`)
  * LinkedIn (`[LinkedIn URL]`)
  * Freelance / PCB & Embedded Services (`[Fiverr / Upwork URL]`)
* **Optional Static Form:** Formspree or Web3Forms contact form (Name, Email, Inquiry Type: `Job / Internship`, `Freelance PCB/Embedded`, `Collaboration`, Message).

## 6. Project Content Schema (`src/content/projects/*.md`)

Agents must configure Astro's `content.config.ts` with this exact frontmatter schema:

```yaml
---
title: "Smart DC Motor Driver Board V1"
date: "2026-10-15"
status: "Prototype" # "Tested" | "In Progress" | "Prototype" | "Simulation"
featured: true
tags: ["power-electronics", "pcb-hardware"]
summary: "Custom KiCad-designed DC motor driver board with integrated current sensing and hardware protection."
heroImage: "/images/projects/motor-driver-3d.webp"
specs:
  ratings: "24V / 15A"
  controller: "ESP32-WROOM-32"
  tools: "KiCad 8, PSIM"
  role: "Solo Design"
links:
  github: "https://github.com/perfectreda/smart-dc-motor-driver-v1"
  schematicPdf: ""
  ibom: ""
  demoVideo: ""
---
```

## 7. Initial Seed Projects to Populate

Create initial Markdown files (marked clearly with placeholders where bench metrics or final links are pending) for these projects:

1. **High-Performance Electric Go-Kart (PFE Capstone)**
   * **Tags:** `power-electronics`, `pcb-hardware`, `embedded-firmware`
   * **Status:** `In Progress` | **Featured:** `true`
   * **Key Details:** 6-person 2-year capstone; 48V/72V Li-ion pack with active BMS, custom 3-phase MOSFET inverter (FOC/SVPWM), VCU over 500 kbps CAN bus, TFT dashboard with IoT telemetry.
2. **Smart DC Motor Driver Board V1**
   * **Tags:** `power-electronics`, `pcb-hardware`
   * **Status:** `Prototype` | **Featured:** `true`
   * **Key Details:** Multi-layer KiCad PCB design for DC motor control.
3. **Smart Power Management Board**
   * **Tags:** `pcb-hardware`, `embedded-firmware`
   * **Status:** `Prototype` | **Featured:** `true`
   * **Key Details:** KiCad multi-layer PCB with ESP32-WROOM-32 embedded control and power distribution.
4. **Industrial & Automation Showcase (Starter Slot)**
   * **Tags:** `industrial-automation`
   * **Status:** `In Progress` | **Featured:** `false`
   * **Key Details:** Placeholder draft ready for upcoming EPLAN Electric P8, Siemens TIA Portal, or Caneco BT projects.

## 8. Implementation Checklist for Build Agents

* [ ] Download and enable the **`ponytail`** and **`slop`** skills before starting implementation.
* [ ] Initialize Astro + Tailwind CSS project with strict TypeScript and Content Collections schema validation.
* [ ] Enforce the strict **3-color 60-30-10 palette** (`#0A1118`, `#13232E`, `#EF4444`) with zero extra accent hues.
* [ ] Load **`Space Grotesk`** + **`IBM Plex Sans`** + **`JetBrains Mono`** (explicitly no `Inter`).
* [ ] Build `/projects` client-side tag filtering synced with `?tag=` URL query parameters.
* [ ] Build `/projects/[slug]` dynamic route rendering the 6-section case study layout and conditional action buttons.
* [ ] Add the 4 seed project Markdown files under `src/content/projects/`.
* [ ] Configure OpenGraph meta tags, `robots.txt`, and `sitemap.xml`.
* [ ] Verify mobile layout, zero console errors, and clean build (`npm run build`).