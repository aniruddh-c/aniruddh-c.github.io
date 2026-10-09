# Aniruddh Chowdhury — Engineering, Aerospace & Research Portfolio

A personal website, engineering portfolio, and academic research archive built for **Aniruddh Chowdhury**, Graduate Engineer Trainee at Tata Advanced Systems Limited (TASL) and Electronics & Communication Engineering graduate from VIT Vellore.

Designed with a dark aerospace / futuristic engineering aesthetic to support:
* **Graduate Admissions Committees & Prospective Research Advisers** (Target: Fall 2028 US Master's/Ph.D. programs).
* **Aerospace, Robotics, Avionics & Advanced Manufacturing Recruiters**.
* **Academic Collaborators & Systems Engineers**.

---

## 1. Technical Stack & Architecture

* **Framework:** [Astro v5](https://astro.build/) with TypeScript.
* **Rendering Strategy:** Static-Site Generation (SSG). Zero runtime client-side framework overhead.
* **Styling:** Vanilla Modular CSS with CSS Custom Properties, aerospace HUD design tokens, and `@media (prefers-reduced-motion)` accessibility support.
* **Content Management:** Astro Content Collections (`src/content/projects/`, `src/content/research/`) with schema validation via `zod`.
* **SEO & Metadata:** Automated sitemap generation (`@astrojs/sitemap`), canonical URLs, Open Graph card tags, and `robots.txt`.
* **CI/CD:** Automated GitHub Actions static deployment workflow to GitHub Pages.

---

## 2. Directory Structure

```text
├── .github/
│   └── workflows/
│       └── deploy.yml              # GitHub Pages CI/CD workflow
├── public/
│   ├── favicon.svg                 # Aerospace delta vector favicon
│   ├── resume.pdf                  # Official Curriculum Vitae asset (192 KB)
│   ├── robots.txt                  # Search engine directives
│   └── images/
│       └── og-card.png             # 1200x630 OpenGraph social preview card
├── src/
│   ├── components/
│   │   ├── CVViewer.astro          # Native <object>/<iframe> embedded PDF viewer
│   │   ├── Footer.astro            # Telemetry status, links, and disclosure guard
│   │   ├── Navbar.astro            # Responsive aerospace header & mobile drawer
│   │   ├── ProjectCard.astro       # HUD card with metrics & hardware/software tags
│   │   ├── PublicationCard.astro   # Card for papers, patents, and research briefs
│   │   ├── SEO.astro               # OpenGraph, canonical, and metadata tags
│   │   └── Timeline.astro          # Professional & leadership timeline
│   ├── content/
│   │   ├── projects/               # Detailed markdown case studies (9 projects)
│   │   │   ├── martian-rover-prototype.md
│   │   │   ├── ros2-autonomous-robotics.md
│   │   │   ├── fram-thermal-exceedance-logger.md
│   │   │   ├── legacy-machine-connectivity-edge-daq.md
│   │   │   ├── assistive-feeding-robot.md
│   │   │   ├── dual-mcu-microclimate-control.md
│   │   │   ├── air-gapped-document-automation.md
│   │   │   ├── lora-offline-iot-telemetry.md
│   │   │   └── wsn-smart-irrigation-edgeml.md
│   │   └── research/               # Papers, patents & in-progress briefs (5 entries)
│   │       ├── event-triggered-sensing-tradeoffs.md (IEEE ICWITE 2026)
│   │       ├── fram-thermal-exceedance-logger.md (Patent Published)
│   │       ├── lora-iot-control-system.md (Patent Published)
│   │       ├── wsn-smart-irrigation-system.md (Patent Pending)
│   │       └── ros2-autonomous-navigation.md (Active Research Brief)
│   ├── layouts/
│   │   └── BaseLayout.astro        # Base HTML wrapper with skip-link and nav
│   ├── pages/
│   │   ├── 404.astro               # Custom aerospace telemetry 404 page
│   │   ├── about.astro             # Biography, education, skills, leadership & CV
│   │   ├── contact.astro           # Contact channels and structured mail dispatch
│   │   ├── experience.astro        # Professional & leadership timeline
│   │   ├── index.astro             # Aerospace hero, domains, featured highlights
│   │   ├── projects/
│   │   │   ├── index.astro         # Filterable project portfolio archive
│   │   │   └── [slug].astro        # Dynamic project case study route
│   │   └── research/
│   │       ├── index.astro         # Academic publications & patent archive
│   │       └── [slug].astro        # Dynamic research detail route
│   ├── styles/
│   │   └── global.css              # Aerospace design tokens & base stylesheet
│   └── content.config.ts           # Astro 5 Content Collections configuration
├── astro.config.mjs                # Astro configuration (SSG, site URL, sitemap)
├── package.json
└── tsconfig.json
```

---

## 3. Local Development & Build Commands

Ensure Node.js (v20+ or v22+ LTS) is installed.

```bash
# Install dependencies
npm install

# Run local development server
npm run dev

# Run static type checking and production build
npm run build

# Preview static output locally (serves ./dist)
npm run preview
```

---

## 4. Content Editing & Updates

### Replacing or Updating the CV
1. Replace `public/resume.pdf` with the updated PDF file.
2. Ensure the filename remains `resume.pdf`.
3. The embedded viewer on `/about/`, the homepage download action, and the header button all reference `/resume.pdf` automatically.

### Adding a New Project Case Study
Create a new Markdown file in `src/content/projects/<slug>.md`:

```markdown
---
title: "Project Title"
subtitle: "Architectural Subtitle"
category: "Robotics" # 'Robotics' | 'Embedded Systems' | 'Autonomous Systems' | 'Intelligent Manufacturing'
status: "Completed" # 'Completed' | 'In Progress' | 'Prototype'
featured: true
order: 10
date: "2026"
summary: "Concise engineering summary."
tags: ["STM32", "ROS 2", "CAN Bus"]
hardware: ["Board A", "Actuator B"]
software: ["C++", "FreeRTOS"]
metrics:
  - label: "Loop Latency"
    value: "< 2 ms"
---

## 1. Motivation and Problem Statement
...
## 2. Requirements and Constraints
...
## 3. System Architecture
...
## 4. Hardware and Software
...
## 5. Engineering Decisions and Trade-Offs
...
## 6. Implementation
...
## 7. Validation and Results
...
## 8. Limitations and Future Work
...
## 9. References and Source-Code Links
...
```

### Adding a New Research Paper or Patent
Create a new file in `src/content/research/<slug>.md`:

```markdown
---
title: "Title of Paper or Invention"
type: "Conference Paper" # 'Conference Paper' | 'Journal Article' | 'Patent Published' | 'Patent Pending' | 'Research Initiative'
status: "Accepted (Oral Presentation)" # 'Published' | 'Accepted (Oral Presentation)' | 'Patent Published' | 'Patent Pending' | 'In Progress'
venue: "IEEE Conference Name / Indian Patent Office"
date: "2026"
authors:
  - "Aniruddh Chowdhury"
abstract: "Official abstract text..."
keywords: ["Embedded Systems", "Edge ML"]
featured: true
order: 6
doi: "10.1109/..." # Optional
patentNumber: "[Patent ID]" # Optional
targetCompletion: "December 2026" # Optional for in-progress work
---

## Technical Details
...
```

---

## 5. Publishing to GitHub Pages

1. **Create Repository:**
   Create a public GitHub repository named:
   ```text
   <YOUR-GITHUB-USERNAME>.github.io
   ```
2. **Update Site Configuration:**
   In `astro.config.mjs`, update the `site` URL to match your repository:
   ```javascript
   site: 'https://<YOUR-GITHUB-USERNAME>.github.io',
   ```
3. **Configure GitHub Pages in Repository Settings:**
   * Go to **Settings** → **Pages**.
   * Under **Build and deployment** → **Source**, select **GitHub Actions**.
4. **Push Code to `main` Branch:**
   ```bash
   git add .
   git commit -m "feat: complete engineering and research portfolio"
   git remote add origin https://github.com/<YOUR-GITHUB-USERNAME>/<YOUR-GITHUB-USERNAME>.github.io.git
   git branch -M main
   git push -u origin main
   ```
5. **Verify Workflow:**
   * Go to the **Actions** tab on GitHub.
   * The `Deploy Astro Website to GitHub Pages` workflow will automatically run, execute `npm run build`, and deploy the contents of `dist/` to your root GitHub Pages domain.

---

## 6. Owner Verification & Pre-Deployment Checklist

Before public release, review the following items:

- [ ] **GitHub Username:** Replace `aniruddh-chowdhury` in `astro.config.mjs`, `package.json`, and footer links if your exact GitHub handle differs.
- [ ] **Patent Identifiers:** Replace placeholder `[Patent Identifier on File / Published by IPO]` in `src/content/research/*.md` with official Indian Patent Office application/grant registration numbers when cleared for public display.
- [ ] **IEEE DOI Link:** Add the official IEEE Xplore DOI URL to `src/content/research/event-triggered-sensing-tradeoffs.md` once published on IEEE Xplore.
- [ ] **Contact Coordinates:** Review `src/pages/contact.astro` to ensure email (`chowdhuryaniruddh@gmail.com`) and social profiles reflect your preferred public communication channels.
- [ ] **Employer Clearance (TASL):** Ensure descriptions of machine connectivity, shop floor practicals, and document automation remain high-level systems engineering explanations with zero internal part numbers or restricted technical data.
