# PRD — Fyuraa Personal Branding, Service & Project Catalog

> **Document Version:** 1.0.0  
> **Date:** November 30, 2026  
> **Brand & Portfolio Source:** Fyuraa (`https://github.com/naufallariff`, `https://github.com/naufallariff/fyura-productivity/tree/main`, `https://fyura-productivity.vercel.app/dashboard`)  
> **Primary Language:** Professional English  
> **Target Client Segments:** Small and Medium Enterprises (SMEs / UMKM), established companies, communities, and independent founders seeking custom landing pages and practical AI agent setups.

---

## 1. Executive Summary & Positioning

The **Fyuraa Personal Branding & Project Catalog** is a public web platform designed to establish credibility, demonstrate working software, and convert qualified visitors into service contracts. Rather than relying on generic agency claims, the site uses real builds—anchored by `fyura-productivity`—and a structured catalog of web projects and AI agent workflows as proof of execution.

### Core Value Proposition
- **Working Proof Over Claims:** Visitors can inspect live deployments and GitHub repositories before starting a conversation.
- **Focused Service Scope:** Clear contract offerings for high-clarity **landing pages** and practical **AI agent setups** tailored to SMEs, companies, and communities.
- **Accessible Product Engineering:** Fast, responsive web builds paired with structured automation and agent workflows that solve real operational bottlenecks.

---

## 2. Target Audience & Client Segments

1. **SMEs (UMKM) & Local Businesses:** Need clear, trustworthy landing pages that explain products or services, answer common questions, and capture inquiries or bookings reliably.
2. **Companies & Growing Teams:** Need targeted campaign or product landing pages, internal workflow prototypes, and AI agents that assist with triage, knowledge lookup, or repetitive task routing.
3. **Communities & Organizations:** Need clean hub landing pages for events, memberships, or resources, alongside AI assistants that help members find information and stay organized.

---

## 3. Core Service Offerings (Contract Scope)

### 3.1 Custom Landing Pages (SMEs, Companies & Communities)
- **Objective:** Present a clear value offer, guide visitor action, and build trust through structured sections, responsive layouts, and real product/service proof.
- **Standard Deliverables:**
  - Information architecture and section layout tailored to the client's audience.
  - Responsive UI built with modern web standards and accessible contrast/navigation.
  - Interactive inquiry/contact flow and clear call-to-action paths.
  - Performance and layout stability checks (`LCP < 2.5s`, `INP < 200ms`, `CLS < 0.1`).

### 3.2 AI Agents Setup & Workflow Integration
- **Objective:** Configure practical AI agents and automated prompt/tool workflows that support customer inquiries, internal documentation lookup, or structured operational tasks.
- **Standard Deliverables:**
  - Use-case scoping, role/instruction definition, and guardrail rules (grounded responses, fallback handling, and human handoff when uncertain).
  - Prompt/skill configuration and tool or knowledge-source connection appropriate to the client's stack.
  - Testing across real edge cases and documentation for ongoing maintenance.

---

## 4. Functional Requirements

### FR-1: Hero & Credibility Overview
- Display a clear headline and subheadline in professional English stating the core services: **Landing Pages** and **AI Agents Setup** for SMEs, companies, and communities.
- Provide primary CTAs to **Explore Project Catalog** and **Request a Contract / Inquiry**, plus a direct link to **Fyura Productivity** (`https://fyura-productivity.vercel.app/dashboard`) and **GitHub** (`https://github.com/naufallariff`).

### FR-2: Project & Proof-of-Work Catalog
- Present a filterable catalog of web builds, dashboards, and AI/automation samples.
- Support filtering by **Category** (`All`, `Landing Pages & Web`, `Productivity & Apps`, `AI Agents & Workflows`) and **Status** (`Live`, `In Progress`, `Case Study`).
- Each catalog item must show:
  - Project title and concise one-line outcome summary.
  - Status badge and core stack/tooling tags.
  - Direct links to **Live Demo** and **GitHub Repository** when available, plus a **Project Notes** view explaining scope, architecture, and key trade-offs.

### FR-3: Service Packages & Contract Engagement Flow
- Present clear engagement options for **Landing Page Build**, **AI Agent Setup**, and **Combined Landing Page + AI Agent**.
- Include a structured **Contract Inquiry / Scope Brief** form or booking flow capturing:
  - Client name, organization/community name, and work email.
  - Segment (`SME / UMKM`, `Company`, `Community`, `Other`).
  - Service needed (`Landing Page`, `AI Agent Setup`, `Both`).
  - Target timeline, budget range (`[REAL DATA]` / optional), and brief project goals.

### FR-4: GitHub & Live Build Reference Integration
- Feature `https://github.com/naufallariff/fyura-productivity/tree/main` and `https://fyura-productivity.vercel.app/dashboard` as a primary reference sample showing UI structure, state handling, and product iteration.
- Link cleanly to `https://github.com/naufallariff` so technical reviewers can inspect repositories directly.

---

## 5. Non-Functional Requirements & Trust Guardrails

### 5.1 Anti-Fabrication & Honesty Rules
- **No Fake Metrics:** Do not display fabricated client counts, revenue figures, uptime claims, or conversion percentages. Mark unverified numbers with `[REAL DATA]` or omit until confirmed.
- **No Fake Testimonials:** Do not invent client reviews, logos, or stock portraits. Use real projects, live links, and honest status indicators instead.
- **Honest Capability Boundaries:** Clearly state what is production-ready versus experimental or in active development.

### 5.2 UX, Accessibility & Performance
- **Accessibility:** Meet WCAG AA contrast standards (`>= 4.5:1` for body text), provide `>= 44x44px` interactive targets, support full keyboard navigation, and respect `prefers-reduced-motion`.
- **Six UI States:** Handle `Empty`, `Loading`, `Stale`, `Error`, `Partial` (e.g., repo available without live URL), and `Overflow` states cleanly across catalog and form views.
- **Performance & Security:** Target `LCP < 2.5s`, `INP < 200ms`, and `CLS < 0.1`; validate and sanitize all inquiry inputs server-side and protect any private/admin routes.

---

## 6. Success Metrics & Launch Readiness

### Launch Readiness Checklist
- [ ] All English copy is clear, natural, and free of em-dashes in UI labels or placeholder hype.
- [ ] Links to `https://github.com/naufallariff`, `https://github.com/naufallariff/fyura-productivity/tree/main`, and `https://fyura-productivity.vercel.app/dashboard` are verified and working.
- [ ] Service descriptions clearly cover SMEs, companies, and communities for both landing pages and AI agent setups.
- [ ] Inquiry form validates required fields, shows clear loading/success/error states, and routes submissions reliably.

### Post-Launch Evaluation Signals (`[REAL DATA]`)
- Number of qualified project inquiries received via the contact/scope form.
- Click-through rate from catalog cards to live demos and GitHub repositories.
- Discovery calls or contract proposals initiated from landing page visitors.