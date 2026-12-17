# TORQMETRA — Design Specification

**Document:** `DESIGN.md`  
**Version:** 1.1 — Technical Alignment Revision  
**Status:** Design direction and motion behavior approved; motion tools aligned with the approved technology stack; detailed Figma screens and responsive prototypes remain subject to visual review.  
**Product:** TORQMETRA — Global Automotive Intelligence Platform  
**Tagline:** The Intelligence Behind Every Vehicle.  
**Design concept:** Precision in Motion.

### Revision History

| Version | Date | Changes |
|---|---|---|
| 1.0 | 15 December 2026 | Initial design direction and motion baseline. |
| 1.1 | 17 December 2026 | Aligned document references and motion tools with the approved project documentation; added asynchronous processing states and Balanced Class Race / Custom Race interaction guidance. |

---

## 1. Purpose & Relationship to Other Documents

`DESIGN.md` defines how TORQMETRA should look, feel, and behave from the user's perspective. It translates product requirements into visual principles, information architecture, page patterns, reusable components, interaction behavior, and motion rules.

This document is the shared design baseline for visual exploration, Figma work, prototyping, and frontend implementation. It is not a substitute for the detailed screen-by-screen Figma file or technical implementation specifications.

Related documentation:
- `README.md` introduces the project, product identity, and documentation structure.
- `PRD.md` defines product scope, requirements, business rules, user flows, priorities, and acceptance criteria.
- `TECH_STACK.md` defines the approved technologies, frameworks, and dependencies.
- `ARCHITECTURE.md` documents application architecture and architectural decisions.
- `SYSTEM_ARCHITECTURE.md` documents the overall system structure, modules, integrations, and infrastructure relationships.
- `DATA_MODEL.md` defines data entities, attributes, relationships, and data governance.
- `API_SPECIFICATION.md` defines API standards and contracts.
- `AI_SYSTEM_DESIGN.md` defines AI capabilities, local model integration, context retrieval, and evaluation.
- `SECURITY_ARCHITECTURE.md` defines security requirements and practices.
- `TESTING_STRATEGY.md` defines quality assurance and test strategies.
- `DEVELOPMENT_GUIDELINES.md` defines coding standards and development workflow.
- `DEPLOYMENT_OPERATIONS.md` defines deployment and operational practices.
- `AGENTS.md` provides repository-level instructions and constraints for AI coding assistants.

Each document has a distinct responsibility. This file owns the user-facing visual, interaction, and experience direction. It must follow approved product requirements and must not independently change technology, architecture, or data decisions.

When a design decision conflicts with a product requirement, the conflict must be reviewed rather than silently changing the product scope. Design may clarify how a requirement is experienced, but it must not invent unsupported data or functionality.

## 2. Design Objectives

TORQMETRA's experience should:
1. Communicate automotive engineering, intelligence, precision, and credibility.
2. Feel premium, modern, clean, technical, and approachable.
3. Make complex automotive information understandable without oversimplifying it.
4. Connect vehicle information with AI, comparison, simulation, 3D, learning, exploration, and ownership capabilities.
5. Support both quick discovery and deeper technical exploration.
6. Distinguish public discovery, authenticated personal workspace, immersive automotive experiences, and administration.
7. Remain consistent across desktop, tablet, and mobile devices.
8. Use motion to clarify hierarchy, feedback, and storytelling—not merely to decorate the interface.

## 3. Brand Identity & Visual Direction

### 3.1 Brand Identity

- **Product name:** TORQMETRA
- **Tagline:** The Intelligence Behind Every Vehicle.
- **Descriptor:** Global Automotive Intelligence Platform
- **TORQ:** Torque and automotive engineering.
- **METRA:** Metrics, measurement, and metrology.

The visual language should express the connection between automotive engineering and measured intelligence. TORQMETRA should not look like a generic car dealership, racing-game interface, conventional automotive news portal, or generic SaaS admin template.

### 3.2 Logo & Monogram Direction

The current logo concept uses a geometric symbol intended to combine **T** and **M** into one monogram, paired with the TORQMETRA wordmark.

Design direction:
- Preserve the recognizable outer silhouette and strong central vertical axis of the current mark.
- Make the M structure legible through the inner negative space and side geometry without turning the symbol into two disconnected letters.
- Retain the cyan-to-electric-blue identity as a restrained gradient option.
- Keep the wordmark clear, uppercase, and visually balanced with the symbol.
- Avoid excessive bevel, metallic effects, glow, or gradients that reduce legibility at small sizes.

Required logo variants for Figma:
- Primary horizontal logo: symbol + TORQMETRA wordmark.
- Standalone T+M symbol.
- Compact app icon and favicon.
- Monochrome light and dark variants.
- Versions for dark and light backgrounds.

The current mark is the approved exploration baseline, not yet a final vector master. Final geometry, clear space, minimum size, and export formats must be validated in Figma or a vector design tool.

### 3.3 Brand Personality

The desired personality is:
- **Premium:** polished and considered, not flashy.
- **Technical:** structured data, engineering detail, and clear measurement context.
- **Precise:** controlled layouts, readable labels, and purposeful interactions.
- **Modern:** contemporary interface patterns and restrained visual effects.
- **Automotive:** strong vehicle imagery and mechanical references.
- **Intelligent:** clear data relationships and transparent explanations.

### 3.4 Visual Direction: Contextual Dark and Light Environments

The reference design establishes two complementary visual environments. This is an intentional design strategy, not arbitrary theme switching.

**Dark cinematic environment** is preferred for experiences where atmosphere, imagery, depth, and immersion are central:
- Public landing page and major hero moments.
- Vehicle 3D viewer and immersive vehicle presentation.
- Race & Performance Simulator.
- TORQMETRA WORLD / Global Explorer.
- Selected high-impact media or storytelling sections.

**Light analytical environment** is preferred for information-dense and task-oriented work:
- Authenticated dashboard and workspace.
- Vehicle catalog and specification tables.
- Vehicle comparison.
- AI analysis workspace.
- Learning Center and long-form learning content.
- Personal Garage and maintenance records.
- Administrative dashboards, registries, forms, and permission matrices.
- Login, registration, and account recovery forms.

Both environments must share the same brand typography, spacing, component geometry, iconography, status semantics, and blue accent family. The chosen environment must serve readability and task context; do not switch themes solely for visual variety.

### 3.5 Provisional Color Tokens

The following values establish a starting palette for Figma exploration. They are not immutable values; final contrast and usage must be checked across actual screens.

**Dark cinematic palette**

| Token | Provisional value | Intended use |
|---|---|---|
| `color-dark-bg` | `#080D16` | Main dark background |
| `color-dark-surface` | `#111A29` | Panels and cards |
| `color-dark-elevated` | `#1B2A40` | Elevated controls and selected panels |
| `color-dark-border` | `#263B55` | Borders and separators |
| `color-dark-text-primary` | `#F2F6FC` | Primary text |
| `color-dark-text-secondary` | `#A9B7C9` | Secondary text |

**Light analytical palette**

| Token | Provisional value | Intended use |
|---|---|---|
| `color-light-bg` | `#F4F6F9` | Main light background |
| `color-light-surface` | `#FFFFFF` | Cards and panels |
| `color-light-elevated` | `#EEF2F7` | Secondary surfaces and inputs |
| `color-light-border` | `#DCE3EC` | Borders and separators |
| `color-light-text-primary` | `#172235` | Primary text |
| `color-light-text-secondary` | `#66758A` | Secondary text |

**Shared accents and status colors**

| Token | Provisional value | Intended use |
|---|---|---|
| `color-accent-blue` | `#1678E8` | Primary action and active state |
| `color-accent-cyan` | `#20B8E8` | Secondary highlight and technical accent |
| `color-accent-blue-deep` | `#1554B8` | Gradient endpoint or pressed state |
| `color-success` | `#21865D` | Verified, completed, or successful state |
| `color-warning` | `#B7791F` | Needs review or caution |
| `color-danger` | `#C2414B` | Error or destructive action |
| `color-info` | `#2875B9` | Informational state |

Color usage rules:
- Blue and cyan are identity accents, not decoration for every component.
- Use glow selectively for primary actions, active states, and immersive scenes.
- Do not rely on color alone to communicate verification, warning, or error states.
- Maintain sufficient text and control contrast in both visual environments.
- Avoid introducing unrelated accent colors without a documented purpose.

### 3.6 Typography

Use a modern, highly legible sans-serif family. Candidate families for Figma evaluation include Inter, Manrope, and Geist; the final choice remains open until tested against dense specifications and large display headlines.

Typography principles:
- Establish a clear hierarchy for display, page title, section title, body, labels, and metadata.
- Use tabular numerals for comparable specifications, telemetry, time, and measurements where useful.
- Keep technical tables highly legible.
- Avoid excessive uppercase text and decorative display fonts in functional areas.
- Use comfortable line length for learning content and technical explanations.

### 3.7 Iconography, Imagery & Assets

- Use one consistent line-icon family, with limited custom icons for distinct TORQMETRA functions.
- Icons must have clear meanings and should not replace necessary labels.
- Vehicle imagery should be high quality and art-directed consistently.
- Use real vehicle imagery only when its source and usage rights are appropriate.
- Use diagrams and component illustrations when they explain technical information better than photography.
- 3D models, video, fonts, and media assets must respect licensing and attribution requirements.
- Avoid generic stock imagery, decorative car silhouettes, and excessive racing effects.
- Do not present generated mockup text, vehicle specifications, or statistics as verified product content.

## 4. Experience Principles

### 4.1 Vehicle-Centric Experience

A vehicle page acts as a central information hub. Where data and functionality are available, users can move from vehicle identity and specifications to AI explanation, comparison, 3D exploration, simulation, maintenance, modification, and learning.

### 4.2 Dual Discovery

Support two complementary paths:
- **Vehicle Discovery:** start from a manufacturer, brand, model, generation, or variant.
- **Knowledge Discovery:** start from a question, automotive concept, system, component, or learning topic.

### 4.3 Flexible Discovery

Do not force users through a rigid sequence of modules. Navigation and contextual links should allow direct access to relevant information.

### 4.4 Layered Information

Present information progressively:
- **Basic:** concise explanations for beginners.
- **Detailed:** additional specifications and context.
- **Technical / Advanced:** engineering details, measurement definitions, assumptions, and deeper analysis.

Basic explanations should be accessible by default. Advanced details remain available without overwhelming the main view.

### 4.5 Evidence-Based Presentation

Where relevant, show sources, data status, measurement context, and limitations. Do not present unavailable or unverified information as confirmed facts.

### 4.6 Transparent Calculations & Simulations

Clearly distinguish manufacturer-published specifications, independently measured results, calculated values, simulated results, and estimates. Provide units and meaningful context. A simulation replay visualizes computed simulation output; it is not real race footage.

### 4.7 Progressive Complexity

Expose advanced controls and technical detail when relevant. Avoid showing every advanced parameter to first-time users by default.

### 4.8 Consistent Feedback

Important actions should provide clear loading, success, warning, empty, error, permission-denied, and unavailable states where relevant.

## 5. Information Architecture & Navigation

### 5.1 Navigation Modes

TORQMETRA uses navigation patterns appropriate to the page context rather than forcing one shell onto every screen.

**Public navigation**
- Horizontal top navigation.
- Brand logo and primary destinations.
- Global search where appropriate.
- Language and account actions.
- Sign in / Get Started actions for guests.

**Standard authenticated workspace**
- A compact left navigation may be used for the application areas shown in the design reference.
- A top utility bar can contain global search, notifications, language/theme controls, and profile access.
- Sidebar labels and grouping must be clear; avoid a generic admin-template appearance.
- The sidebar may support compact and expanded modes.
- On mobile, navigation becomes a drawer or another touch-friendly pattern.

**Immersive experiences**
- Vehicle 3D and simulator screens should reduce persistent navigation to preserve viewport space.
- In the specified vehicle-detail immersive views, the sidebar may auto-hide and reappear from the left edge when requested.
- Auto-hide is contextual, not a global behavior for every page.
- Always provide a discoverable click/tap control; do not make hover the only way to reveal navigation.

**Administration**
- Use a task-oriented navigation grouping for registry, verification, content, feedback, roles, permissions, and audit tasks.
- Prioritize scanning, filtering, table use, and workflow clarity over decorative navigation effects.

### 5.2 Public Experience vs. Authenticated Workspace

The landing page introduces TORQMETRA, supports discovery, and directs visitors to useful product areas. The authenticated dashboard is a personal workspace that highlights the user's garage, saved items, learning progress, activity, and relevant shortcuts. These are separate experiences and must not be treated as interchangeable pages.

### 5.3 Conceptual Site Structure

```text
TORQMETRA
├── Public Experience
│   ├── Landing Page
│   ├── Automotive Encyclopedia / Public Catalog
│   ├── Editorial Content
│   ├── Public Learning Content
│   ├── Help Center
│   └── Login / Registration / Recovery
│
├── Authenticated Workspace
│   ├── Dashboard
│   ├── Automotive Encyclopedia
│   │   └── Vehicle Detail
│   ├── AI Intelligence
│   ├── Vehicle Comparison
│   ├── Race & Performance Simulator
│   ├── Interactive 3D Experience
│   ├── TORQMETRA WORLD
│   ├── Maintenance & Ownership
│   ├── Modification & Tuning
│   ├── Learning Center
│   ├── Personal Garage
│   ├── Saved Items & Activity History
│   ├── Notifications
│   └── Account & Preferences
│
└── Administration
    ├── Admin Dashboard
    ├── User & Access Management
    ├── Brands & Vehicle Registry
    ├── Specification Verification
    ├── Sources & Data Quality
    ├── Media & Asset Management
    ├── Editorial & Learning Content
    ├── Help & Tutorials
    ├── Feedback & Bug Tickets
    ├── Roles & Permissions
    ├── Subscription Matrix
    └── Audit & System Logs
```

This is a conceptual information architecture. Final navigation labels and grouping must be validated in Figma and usability review.

## 6. Core Page Design Requirements

### 6.1 Landing Page

**Purpose:** communicate TORQMETRA's identity and value, then guide visitors into product discovery.

The reference concept includes:
1. Header with logo, public navigation, search if appropriate, and sign-in / get-started actions.
2. Cinematic hero with a vehicle visual, concise positioning statement, primary CTA, and optional demo action.
3. Brand or manufacturer showcase.
4. Product capability entry points.
5. Popular or featured vehicle exploration.
6. AI, comparison, simulator, and 3D capability highlights.
7. Platform statistics only when real data is available.
8. FAQ or common questions.
9. Closing CTA and footer.

The landing page should be clean and editorial. Do not expose every feature at once or overcrowd the first viewport.

### 6.2 Hero Carousel

The hero carousel is an approved motion direction for the landing page.

- Auto-play interval: approximately **7–8 seconds** per slide.
- Transition duration: approximately **900–1,100 ms**.
- Image transition: crossfade with subtle scale or position change.
- Text transition: short staggered reveal by line or text group.
- Controls: previous, next, slide indicator, and a visible pause/control option where appropriate.
- The carousel must pause while the user hovers over or focuses its controls/content.
- Manual interaction pauses auto-play temporarily; the exact resume behavior should be confirmed in prototype testing.
- Auto-play should only run while the hero is meaningfully visible and the page is active.
- Reduced-motion preferences must disable or simplify automatic transitions.
- Never make the carousel necessary for accessing core content.

### 6.3 Authenticated Dashboard

**Purpose:** provide a personal starting point for the user's automotive activity.

Reference content includes:
- Welcome and contextual summary.
- My Garage overview.
- Saved items or bookmarked content.
- Learning progress.
- Activity overview and recent history.
- Quick access to AI, comparison, simulator, and 3D features.
- Latest automotive content or updates.
- Explore by category.

The dashboard should feel personal and task-oriented, not like a second marketing landing page. Avoid showing artificial or unsupported statistics; use real user activity when available and useful.

### 6.4 Automotive Encyclopedia — Catalog

**Purpose:** help users discover vehicles efficiently.

Potential elements:
- Search by manufacturer, brand, model, generation, or supported terms.
- Filters for vehicle category, body style, powertrain, market, model year, and relevant attributes.
- Clear cards with vehicle identity and distinguishing information.
- Sorting and pagination or progressive loading.
- Data-status indicators where appropriate.
- Clear empty, no-result, and incomplete-data states.

The catalog reference uses an analytical/light workspace pattern with a clear filter area and structured vehicle cards.

### 6.5 Vehicle Detail & Specification Page

**Purpose:** serve as the main information hub for one vehicle identity and configuration.

Suggested structure:
1. Vehicle identity: brand, model, generation, variant, model year, and market context.
2. Main vehicle presentation, key facts, and primary actions.
3. Key specifications and classification.
4. Detailed specification groups.
5. Data status and source references.
6. Contextual actions such as compare, ask AI, save to garage, open 3D, or launch supported tools.
7. Related generations, variants, components, or learning material.

The reference concept uses an immersive dark vehicle presentation at the top, followed by detailed specification content when the user scrolls. The immersive viewing area should receive enough viewport space to showcase the vehicle. The sidebar can auto-hide in the relevant immersive sections and be revealed through an accessible control or left-edge interaction.

Do not combine specifications from different variants or markets without identifying their context.

### 6.6 Interactive 3D Vehicle Experience

**Purpose:** allow users to inspect supported vehicles and components.

Potential elements:
- Large 3D viewing area.
- Rotate, zoom, pan, reset-camera, and supported view controls.
- Exterior and interior views where supported.
- Component hotspots and annotations.
- Optional interactive actions such as opening doors, hood, and trunk or toggling lights, only when the 3D asset supports those states.
- Component information panel.
- Loading, unsupported-device, and unavailable-asset states.
- Static image fallback when 3D assets are unavailable.

The design may express the long-term vision of interactive vehicle inspection, but it must not imply that every vehicle already has a fully interactive model. Capability availability must be communicated accurately.

### 6.7 Vehicle Comparison

**Purpose:** make differences between selected vehicles easy to understand.

Potential elements:
- Vehicle selection area, with the reference concept supporting up to three vehicles in the main comparison view.
- Clear identity and configuration labels.
- Structured specification table.
- Consistent units and measurement definitions.
- Highlighted differences without implying an unexplained universal winner.
- Missing-data and conflicting-context indicators.
- Optional charts and analysis summaries where useful.
- Save and export actions where supported.

The comparison table should remain the primary source of truth; cards and charts should support rather than obscure the detailed values.

### 6.8 User Workspace & Personal Garage

**Purpose:** organize a user's vehicles, collections, records, and saved activity.

Potential elements:
- Garage fleet overview.
- Distinctions between owned, in-use, wanted, and favorite vehicles.
- Vehicle cards with contextual information.
- Maintenance records and upcoming service indicators.
- Modification builds and saved configurations.
- Saved comparisons and simulation history.
- Notes, bookmarks, and learning activity.

Vehicle collection, personal ownership, and modification builds are related but separate concepts and must not be visually or semantically conflated.

### 6.9 Automotive AI Intelligence

**Purpose:** provide a contextual automotive assistant for questions and image-based analysis.

Potential elements:
- Conversational engineering assistant.
- Suggested automotive tasks and prompts.
- Image recognition for supported vehicles and components.
- Linked vehicle/component context.
- Source references and verification context.
- Explanation of limitations or uncertainty.
- Related actions such as opening the Encyclopedia, comparing vehicles, or viewing supported simulation information.
- Clear upload, validation, pending, processing, completed, and failed states for image analysis.
- A recoverable result view when an analysis runs as an asynchronous job and the product supports returning to that job.

AI must remain scoped to automotive topics in line with the product requirements. TORQMETRA's approved AI approach is local-first through Ollama, with requests routed through the backend. The frontend must not connect directly to Ollama or expose internal runtime details. The interface should communicate service availability in user-facing language.

The interface must distinguish sourced information, catalog verification status, model interpretation, estimated identification, and uncertainty. AI-generated content must not appear as verified catalog data or silently update canonical vehicle records. It must not look like an unrelated generic chatbot.

### 6.10 Automotive Learning Center

**Purpose:** make automotive knowledge understandable across experience levels.

Potential elements:
- Learning categories and topic search.
- Beginner, Intermediate, and Advanced levels.
- Articles, technical diagrams, glossary, and learning paths.
- Bilingual technical glossary where available.
- Related vehicle and component references.
- Saved content and learning progress for authenticated users.

A recommended lesson structure is: concept, explanation, diagram, technical details, real-vehicle application, and related topics. Dense technical information must remain readable and progressively disclosed.

### 6.11 Race & Performance Simulator

**Purpose:** communicate simulation inputs, outputs, and replay in a clear and immersive way.

The reference concept uses a full-screen, track-focused view and a separate results/telemetry analysis area.

Potential elements:
- Mode selection between **Balanced Class Race** and **Custom Race**.
- Vehicle and configuration selection.
- Simulation type and condition controls supported by the calculation model.
- Validated input parameters and clear constraints for the selected mode.
- Run simulation action and visible pending/queued or processing state.
- Full-screen vehicle/track visualization.
- Camera modes and replay/timeline controls where implemented.
- Result summary and telemetry charts.
- Physics/environment assumptions, model version, and limitations.

**Balanced Class Race** should communicate the relevant vehicle class and applicable balancing rules before the user starts. **Custom Race** should allow a more flexible vehicle selection and configuration, while still enforcing input validation and the limitations of the supported calculation model. The available race type and settings must not imply capabilities that have not been implemented or validated.

The initial Drag Race scope must follow the PRD's defined standardized simulation requirements. Later simulation types and additional inputs may be added only when supported by the calculation model. The interface must distinguish a submitted job from a completed simulation. Animation must follow simulation output; it must not invent vehicle movement or modify computed results.

### 6.12 TORQMETRA WORLD — Global Explorer

**Purpose:** organize automotive information geographically.

Potential elements:
- Interactive globe in global view.
- Zoomable geographic map for regions and countries.
- Layer filters for brand origins, assembly plants, R&D centers, manufacturing facilities, and racing circuits where data is available.
- Selected region profile and related industry information.
- Links to brands, vehicles, facilities, and circuits.
- Clear source, date, and verification context.

The interface should manage marker density through clustering, layers, and progressive detail. Country of origin, headquarters, manufacturing location, and sales market must remain distinct.

### 6.13 Maintenance & Ownership Center

**Purpose:** organize vehicle-specific maintenance information and user records.

Potential elements:
- Selected vehicle identity.
- Maintenance schedule and interval context.
- Service and inspection records.
- Component-level information.
- Reminder and due-status indicators.
- Notes and ownership history where supported.

Recommendations should identify their vehicle context and relevant source or limitation.

### 6.14 Modification & Tuning Intelligence

**Purpose:** help users explore modifications and understand compatibility and technical effects.

Potential elements:
- Vehicle and configuration context.
- Modification categories.
- Component information and compatibility status.
- Expected effects and trade-offs where evidence is available.
- Build or configuration summary.
- Safety, reliability, and regulatory caveats where relevant.

### 6.15 Authentication & Account Recovery

The reference flow includes Sign In, Create Account, and Password Recovery.

Potential elements:
- Email and password login.
- Google sign-in when supported by the authentication implementation.
- Registration form with clear validation.
- Forgot-password flow.
- Email OTP verification for account recovery where implemented.
- New-password form and success state.
- Clear error, expired-code, resend, and rate-limit states.

OTP for password recovery must not be represented as equivalent to multi-factor authentication unless a separate MFA flow is implemented.

### 6.16 Administration & Content Management

**Purpose:** provide an operational interface for authorized internal users.

Reference areas include:
- Administration dashboard and overview.
- Brands and vehicle registry.
- Specification verification queue.
- Add/edit vehicle specification forms.
- Data source and conflict review.
- Learning and glossary CMS.
- Editorial and media assets.
- Feedback and bug tickets.
- Roles, permissions, and subscription matrix.
- Audit and system logs.

Use a clear administrative workflow such as **Draft → Validation → Review → Approval → Published**, where applicable. Admin pages should prioritize tables, forms, filtering, status clarity, and permission boundaries over decorative visuals.

### 6.17 Dashboard Onboarding & Feature Tutorials

Onboarding is shown after a user first enters the authenticated dashboard, not as an interruption on the public landing page.

Potential elements:
- A short sequence introducing the dashboard and relevant features.
- Previous, Next, Skip, and completion actions.
- Contextual feature tours that can be launched later from Help or Tutorials.
- Progress indicator and clear step title.
- Ability to adapt the tutorial as platform features evolve.

Onboarding should be optional, skippable, and concise. It must not block access to the product unnecessarily.

## 7. Component & Design-System Foundations

### 7.1 Layout & Grid

- Use a consistent responsive grid and alignment system.
- Keep predictable content widths for reading and data-heavy pages.
- Use clear section spacing and consistent card alignment.
- Give immersive experiences enough viewport space.
- Define exact grid widths, breakpoints, and spacing units in Figma after screen review.

### 7.2 Spacing & Density

Use a consistent spacing scale. Balance premium whitespace with the information density required by automotive specifications. Avoid both overly sparse pages and dense layouts that overwhelm users.

### 7.3 Surfaces, Borders & Elevation

- Use surface contrast to establish hierarchy.
- Use borders and subtle elevation to separate panels.
- Reserve stronger emphasis for active, selected, or important states.
- Avoid excessive glow, gradients, glass effects, and shadows.
- Avoid using the same rounded-card pattern for every UI element; component geometry should reflect its function.

### 7.4 Core Reusable Components

The Figma system should define variants, sizes, states, and behavior for:
- Primary, secondary, tertiary, and destructive buttons; icon buttons.
- Text inputs, password inputs, search, selectors, filters, and upload controls.
- Public navbar, application navigation, compact/expanded sidebar, mobile drawer, and breadcrumbs.
- Vehicle cards, feature cards, editorial cards, and data panels.
- Tabs, segmented controls, accordions, and dropdowns.
- Specification rows, comparison tables, and technical data chips.
- Verification badges, status badges, and data provenance labels.
- Dialogs, drawers, popovers, tooltips, and contextual help.
- Toasts, inline feedback, loading indicators, and progress states.
- Charts, telemetry visualizations, maps, and 3D viewer controls.
- Process/job status indicators and result panels for long-running operations.
- Empty, loading, pending/queued, processing, completed, failed, cancelled (when supported), unsupported, offline, and permission states.

### 7.5 TORQMETRA-Specific Component Character

To avoid a generic template appearance, develop a small set of recognizable product components:
- **Technical data chips:** compact units for power, torque, acceleration, drivetrain, and other specifications.
- **Data provenance labels:** source and verification context shown clearly without dominating content.
- **Vehicle identity selector:** clear make/model/generation/variant hierarchy.
- **Telemetry controls:** precise, readable controls for timeline, playback, speed, and camera selection.
- **Engineering tabs:** functional tabs with understated active indicators.
- **Component hotspots:** accessible markers and linked information for 3D and diagrams.
- **Performance indicators:** consistent gauge, metric, and comparison patterns.

Do not force every control into a pill shape. Use rounded geometry selectively and preserve visual distinction between navigation, buttons, inputs, badges, and data labels.

### 7.6 Data Visualization

- Use charts only when they help explain a relationship, difference, or change.
- Label units, axes, conditions, and relevant context.
- Do not rely on color alone.
- Keep comparison scales and simulation graphs interpretable.
- Distinguish measured, calculated, simulated, and estimated data visibly.

## 8. Interaction & State Standards

Important interfaces should define relevant states:
- Default.
- Hover and keyboard focus.
- Selected and active.
- Pressed.
- Disabled.
- Loading: a short-lived request or view-loading state.
- Pending / Queued: a request has been accepted and is waiting to be processed.
- Processing: the system is actively performing the requested operation.
- Completed: the operation has finished and the result is available.
- Success: a user action or operation has succeeded.
- Warning.
- Failed / Error: the operation could not be completed or the request was invalid.
- Cancelled: shown only when the relevant operation supports cancellation.
- Empty / no results.
- Permission denied.
- Unavailable / unsupported.
- Offline or connection failure.

### 8.1 Asynchronous Processing States

AI image analysis, racing simulation, and other long-running operations may be processed asynchronously. Their interfaces must clearly distinguish request submission from actual completion.

| State | User-facing meaning | Design guidance |
|---|---|---|
| Pending / Queued | The request has been accepted and is waiting to start. | Confirm that the request was received; show a queue/waiting label when relevant. |
| Processing | The operation is currently running. | Show a clear processing indicator and concise explanation of what is happening. |
| Completed | Processing has finished successfully. | Present the result and relevant context, sources, assumptions, or limitations. |
| Failed | Processing could not be completed. | Explain the failure in user-facing language and provide a retry action only when retry is supported and safe. |
| Cancelled | The operation was stopped. | Show only when cancellation is supported and the system confirms the cancellation. |

Additional rules:
- Do not show a success state or final result before the backend confirms completion.
- Do not invent percentage progress. Use an indeterminate progress indicator when the actual progress cannot be measured reliably.
- Preserve user input or uploaded-file context after a recoverable failure where feasible.
- Prevent accidental duplicate submissions or clearly explain when a new submission creates a separate job.
- Where job history or background continuation is supported, provide a clear way to return to the relevant job and its latest status. Do not imply that a job continues in the background unless the system supports it.
- Communicate unavailable AI runtime or simulator services without exposing internal infrastructure details.
- Make important state changes perceivable to keyboard and assistive-technology users, not only through animation or color.

### 8.2 General Interaction Principles

- Provide immediate feedback for user actions.
- Prevent accidental destructive actions through confirmation or undo where appropriate.
- Keep form validation close to the relevant input.
- Preserve recoverable user input after errors.
- Avoid unexpected navigation or state changes.
- Make keyboard focus visible.
- Do not make hover the only way to access an important action.

## 9. Motion Design & Interaction System

### 9.1 Motion Concept

**Motion concept:** **Precision in Motion.**

TORQMETRA's motion language should feel controlled, fluid, technically precise, and responsive. Motion communicates hierarchy, cause-and-effect, spatial relationships, and product storytelling. It must not distract from vehicle information or make the interface feel like a generic animation showcase.

Four approved motion directions:
1. **Hero carousel:** auto-play with direct user control.
2. **Motion intensity:** balanced premium—restrained for interface elements and more expressive for cinematic automotive experiences.
3. **Landing-page scroll:** hybrid storytelling—mostly normal scrolling and reveal, with only one or two selected pinned storytelling sections.
4. **Vehicle motion:** interactive—vehicle visuals respond to user input; ambient movement remains subtle and optional.

### 9.2 Motion Levels

| Level | Purpose | Examples |
|---|---|---|
| Micro Motion | Immediate feedback | Buttons, icons, focus, tooltip |
| Interface Motion | Clarify UI state and hierarchy | Cards, tabs, dropdowns, panels, modals |
| Experience Motion | Create spatial or cinematic experience | Landing hero, pinned storytelling, 3D viewer, simulator, globe |

The intensity and duration must match the importance of the action. A small control should not move like a cinematic hero.

### 9.3 Motion Timing Tokens

Initial values for Figma prototypes and implementation evaluation:

| Token | Duration | Typical use |
|---|---:|---|
| `motion-micro` | 120–180 ms | Button, icon, toggle feedback |
| `motion-ui` | 180–260 ms | Tabs, filters, navigation state |
| `motion-panel` | 220–360 ms | Dropdowns, drawers, dialogs |
| `motion-reveal` | 350–550 ms | Cards and content entering viewport |
| `motion-story` | 500–800 ms | Section transitions and story sequences |
| `motion-hero` | 700–1,100 ms | Hero image and cinematic transitions |
| `motion-vehicle` | 500–900 ms | Camera/view transition in 3D contexts |

These durations are starting ranges, not mandatory values for every element. Scroll-linked animations may map progress to scroll distance rather than use a fixed duration.

### 9.4 Easing Rules

- **Ease-out:** default for elements entering the screen.
- **Ease-in:** for elements leaving the screen.
- **Ease-in-out:** for position changes and state transitions.
- **Custom smooth cubic-bezier:** for hero and cinematic sequences.
- **Spring motion:** limited to interactions that benefit from a natural response; avoid playful bouncing in technical or administrative UI.

Use consistent easing within one interaction sequence. Avoid abrupt linear movement for major interface transitions.

### 9.5 Landing Hero Carousel Rules

- Auto-play interval: approximately **7–8 seconds** per slide.
- Transition duration: approximately **900–1,100 ms**.
- Vehicle image: crossfade with subtle scale or position change.
- Text: staggered reveal by line or content group.
- Controls: previous, next, slide indicator, and clear pause/control behavior.
- Pause while the user hovers over or focuses carousel content and controls.
- Manual interaction pauses auto-play temporarily; final resume behavior is validated in prototype testing.
- Auto-play only while the hero is meaningfully visible and the page is active.
- Reduced-motion preference disables automatic slide changes or replaces them with a simple user-controlled transition.
- Core information and navigation must remain accessible without waiting for a slide.

### 9.6 Hybrid Scroll Storytelling

Use a hybrid model:
- Most page sections follow normal document scrolling.
- Most content sections use a subtle reveal as they enter the viewport.
- Only **one or two selected sections** may use pinned scroll storytelling.
- A pinned section keeps a key visual or vehicle composition in place while adjacent text, data, or supporting visuals change with scroll progress.
- Pinned storytelling must have a clear narrative purpose, a visible progress or continuation cue where useful, and a reasonable end point.
- Never pin the entire landing page or make all sections depend on scroll-triggered animation.
- Do not trap scroll, disable ordinary page movement, or make the user wait for long animation sequences.
- Mobile and reduced-motion modes should use a simplified sequential layout instead of complex pinning.

Potential candidates for a pinned section include a vehicle-to-intelligence story (vehicle identity → specification → AI analysis → comparison) or a focused engineering showcase. The exact pinned section(s) are not final until reviewed in Figma.

### 9.7 Vehicle Interaction Rules

**Landing page and vehicle cards**
- Pointer movement may create a subtle parallax response.
- Keep hero-vehicle rotation extremely small (approximately 2–3 degrees maximum) and avoid motion that looks like the vehicle is unstable.
- Card hover may apply a small image scale and border/lighting change.
- Respect touch devices; do not require hover for essential content.

**3D vehicle viewer**
- Drag: rotate the model.
- Scroll or pinch: zoom, with clear limits and reset control.
- Pan: only when supported and discoverable.
- Reset camera: return to the default view.
- Exterior/interior: use a camera transition or clearly labeled view change.
- Door, hood, trunk, and light interactions are available only where the 3D asset supports the required states.
- Hotspots should have accessible labels and a clear selected state.
- The user must be able to pause or stop ambient movement.
- If a model is unavailable or unsupported, show an appropriate fallback rather than a broken viewer.

### 9.8 Micro-Interaction Rules

| Component | Motion behavior | Starting duration |
|---|---|---:|
| Button | Subtle color, border, or elevation response; concise pressed feedback | 120–180 ms |
| Navbar item | Underline or restrained active indicator; small dropdown reveal | 160–220 ms |
| Dropdown | Fade with small vertical movement | 160–220 ms |
| Card | Slight elevation/border change and restrained image scale | 180–280 ms |
| Tab/filter | Active indicator moves; content panel changes smoothly | 180–260 ms |
| Modal/drawer | Fade and small scale/slide transition | 220–360 ms |
| Toast/notification | Short slide and fade | 220–320 ms |
| Chart/metric | Controlled draw or count-up when it supports understanding | Context-dependent |

Do not apply the same glow, scale, and movement to every component. Use distinct, restrained responses based on component role.

### 9.9 Signature Motion Motifs

Three possible TORQMETRA motion signatures are approved as design direction:

1. **Precision Sweep:** a restrained blue light or line sweep used selectively for active dividers, selected components, or important transitions.
2. **Automotive Reveal:** a vehicle or component is revealed through controlled lighting, depth, and camera composition.
3. **Mechanical Response:** gauges, telemetry, and technical indicators respond to user input or simulation output with measured movement.

These motifs should be recognizable but used sparingly. They must not become permanent decorative animation on every screen.

### 9.10 Page-Specific Motion

| Page / experience | Primary motion behavior |
|---|---|
| Landing Page | Auto hero carousel, hybrid scroll storytelling, restrained parallax, staggered reveal |
| Dashboard | Widget reveal on entry, controlled chart drawing, count-up for meaningful user metrics, micro-interactions |
| Vehicle Catalog | Card reveal, filter transition, image hover response |
| Vehicle Detail | Section reveal, tab transition, optional immersive navigation hide/reveal |
| 3D Viewer | User-controlled rotation, zoom, camera/view transitions, component interactions |
| Comparison | Vehicle selection transition, controlled chart/bar reveal, highlighted differences |
| My Garage | Vehicle card transitions, collection and status feedback, activity update |
| AI Assistant | Processing indicator, response reveal, short image-analysis scanning cue, expandable sources |
| Learning Center | Lesson/diagram sequence, progress feedback, interactive diagram motion |
| Simulator | Countdown, simulation-synchronized vehicle/camera movement, telemetry and replay controls |
| Global Explorer | Globe/map camera movement, zoom transition, marker reveal and clustering |
| Maintenance | Timeline/status transitions, reminder feedback, progress updates |
| Modification | Component selection, build configuration, compatibility feedback |
| Admin | Minimal table, form, modal, validation, loading, and status transitions |
| Authentication | Form validation, step transition, OTP and recovery-state feedback |

### 9.11 Performance, Accessibility & Motion Safety

- Prefer `transform` and `opacity` for UI animations where practical.
- Keep interaction smooth on supported devices; target approximately 60 FPS where device and rendering complexity allow.
- Avoid continuous animation on large areas when not needed.
- Pause or reduce off-screen animation when appropriate.
- Lazy-load heavy media and 3D assets.
- Do not autoplay video with sound.
- Provide `prefers-reduced-motion` support.
- In reduced-motion mode, replace parallax, large transforms, auto-playing carousels, and pinned sequences with static or simple transitions.
- Ensure keyboard, touch, and screen-reader-friendly alternatives for important controls.
- Do not communicate state solely through motion or color.
- Avoid flashing or rapid high-contrast changes.

### 9.12 Approved Motion & Rendering Tools

The motion and rendering tools below are part of TORQMETRA's approved technology baseline. `TECH_STACK.md` remains the authoritative source for technology versions and dependency decisions. This section defines their intended design responsibilities.

| Technology | Intended design responsibility |
|---|---|
| CSS transitions and animations | Simple state changes, hover/focus feedback, and lightweight interface motion. |
| Motion for React | React component transitions and UI motion that benefit from declarative interaction handling. |
| GSAP + ScrollTrigger | Advanced timelines, selected scroll-linked sequences, and the limited pinned storytelling sections approved in this design direction. |
| Embla | Carousel behavior, including the landing hero carousel where appropriate. |
| Three.js + React Three Fiber + WebGL | Interactive 3D vehicle and component experiences. |

Usage rules:
- Select the simplest approved tool that fits the interaction.
- Do not use multiple motion libraries to implement the same behavior without a clear technical reason.
- Do not introduce a new animation, carousel, or 3D dependency without approval.
- Keep motion behavior consistent with the timing, easing, accessibility, and performance principles in this section.
- Use GSAP and ScrollTrigger selectively; ordinary content sections should continue to use normal page scrolling.
- Three.js and React Three Fiber are rendering technologies, not a reason to animate every page.
- Detailed versions and dependency configuration remain in `TECH_STACK.md`; broader application architecture remains in `ARCHITECTURE.md` and `SYSTEM_ARCHITECTURE.md`.

## 10. Responsive Design

TORQMETRA must support desktop, tablet, and mobile.

General principles:
- Desktop may use side navigation and multi-column layouts where they improve efficiency.
- Tablet layouts should reorganize panels and navigation without hiding essential functions.
- Mobile should prioritize the main task, simplify secondary navigation, and stack content clearly.
- Wide tables may use horizontal scrolling or carefully designed mobile alternatives.
- 3D, simulator, maps, and charts must adapt to device capability and viewport size.
- Touch targets must be comfortable to use.
- Hover-only behavior must have touch and keyboard equivalents.
- Pinned scroll storytelling should be simplified or replaced by normal sequential content on small screens.

Exact breakpoints and mobile component behavior will be defined in Figma.

## 11. Accessibility & Usability

Designs should aim for WCAG 2.2 AA as a target for accessibility evaluation, subject to implementation and testing.

Considerations:
- Adequate text and interface contrast in both dark and light environments.
- Keyboard-accessible navigation and controls.
- Visible focus indicators.
- Meaningful labels and accessible names.
- Clear error identification and instructions.
- No color-only status communication.
- Reduced-motion preferences.
- Readable text sizes and clear hierarchy.
- Alternatives for essential visual information.
- Controls for pausing or stopping non-essential motion.

## 12. Content & Microcopy

- Use concise, direct, and consistent language.
- Explain technical terms when they first appear in beginner-facing contexts.
- Keep labels consistent across navigation, pages, and documentation.
- Use precise wording for measurement status and data confidence.
- Avoid claims such as “official”, “verified”, “best”, or “most accurate” unless the underlying evidence supports them.
- Error messages should explain what happened and what the user can do next.
- Support Bahasa Indonesia and English through the Localization capability.
- Treat vehicle names, technical values, statistics, and source labels as factual content requiring validation.

## 13. Figma Workflow & Design Governance

The PDF concept supplied for TORQMETRA and the generated mockups are reference material. They communicate intent and page structure but are not automatically implementation-ready specifications.

Recommended workflow:
1. Treat the current PDF as the reference baseline for page intent and initial screen composition.
2. Collect external references for automotive interfaces, premium product design, motion, technical dashboards, and 3D experiences.
3. Identify which patterns fit TORQMETRA and which should not be copied.
4. Refine the logo and brand system.
5. Establish Figma foundations: color variables, typography, spacing, grids, iconography, and component variants.
6. Create low-fidelity wireframes for important pages.
7. Apply high-fidelity visual design and motion studies.
8. Prototype critical user journeys and responsive behavior.
9. Review designs against `PRD.md`, accessibility, performance, and data-integrity requirements.
10. Record approved decisions and update this document when the design direction changes.

Suggested Figma sequence:
1. Brand identity and design system.
2. Landing Page and hero carousel.
3. Authenticated Dashboard and navigation.
4. Automotive Encyclopedia Catalog.
5. Vehicle Detail and 3D Experience.
6. Vehicle Comparison.
7. AI Intelligence.
8. Learning Center.
9. Personal Garage and Maintenance.
10. Race & Performance Simulator.
11. TORQMETRA WORLD.
12. Login, Registration, and Recovery.
13. Administration & Content Management.
14. Responsive mobile/tablet variants.
15. Motion prototypes and accessibility review.

## 14. Design Acceptance Checklist

A page or component is ready for design review when:
- Its purpose and primary user task are clear.
- Its content hierarchy is understandable.
- Its layout follows the shared visual direction.
- Dark or light environment is chosen intentionally.
- Important states are defined.
- Motion supports the task and follows the motion system.
- Auto-play, scroll, and interactive motion have appropriate user controls.
- Responsive behavior has been considered.
- Accessibility and readability have been reviewed.
- Relevant PRD requirements are covered.
- Sources, uncertainty, or calculation limitations are visible where necessary.
- Reusable components are used consistently.
- The design has been reviewed before being treated as Figma-approved.

## 15. Open Design Decisions

The following details remain subject to Figma exploration and technical validation:
- Final vector geometry and usage specification for the T+M monogram.
- Final color values and contrast validation.
- Final typography family and type scale.
- Final sidebar behavior and navigation grouping on each screen.
- Exact landing-page section order and content.
- Which one or two landing-page sections use pinned storytelling.
- Exact hero carousel resume behavior after manual interaction.
- Exact component variants, sizes, spacing, and breakpoints.
- Detailed mobile layouts.
- Availability and quality tiers for 3D vehicle assets.
- Exact 3D interaction capabilities per vehicle asset.
- Simulator camera modes and telemetry layout.
- Final motion curves and scroll distances after prototype testing.
- Final Figma component library and file organization.

These open design details do not invalidate the approved design direction. They should be resolved when the relevant screens are prototyped.

## 16. Reference Assets

The following materials are used as design references:

- `docs/design/references/Design-Torqmetra.pdf` — user-provided 13-page design reference showing logo, landing page, dashboard, vehicle encyclopedia, vehicle detail, comparison, garage, AI, learning, simulator, authentication, Global Explorer, administration, and onboarding concepts.
- `docs/design/concepts/01-landing-page-concept.png` — early generated landing-page direction.
- `docs/design/concepts/02-product-ecosystem-overview.png` — early overview of the product interface areas.
- `docs/design/concepts/03-landing-and-dashboard-overview.png` — early public landing and authenticated dashboard exploration.
- `docs/design/concepts/04-application-screens-overview.png` — early application screen exploration.
- `docs/design/concepts/05-tm-logo-exploration.png` — exploratory T+M monogram study; not final vector artwork.
- `docs/design/concepts/06-motion-landing-exploration.png` — exploratory landing-page visual used to communicate cinematic and motion direction.

Review these materials for hierarchy, layout, visual language, and interaction ideas. Replace or refine them after Figma designs are reviewed and approved. Vehicle names, specifications, statistics, and interface text shown in generated mockups are illustrative placeholders and must not be treated as verified product data or final content.

## 17. Expected Outcomes

This design specification provides a shared foundation for:
- A recognizable TORQMETRA identity, including the combined T+M monogram direction.
- Intentional dark cinematic and light analytical environments.
- Consistent navigation across public, authenticated, immersive, and administrative areas.
- Page structures aligned with the twelve product modules and eight cross-platform capabilities.
- Reusable product-specific components and technical data patterns.
- A balanced, controlled motion language implemented using the approved CSS, Motion for React, GSAP + ScrollTrigger, and Embla tools where appropriate.
- A clear transition from visual references to Figma wireframes, high-fidelity screens, and prototypes.
- Responsive and accessible interfaces.
- Evidence-based presentation of automotive information.

**Document status:** The conceptual visual direction and motion behavior in this baseline have been agreed, and the motion/rendering tools are aligned with the approved `TECH_STACK.md`. Detailed screen compositions, final design tokens, responsive variants, and Figma prototypes must still be completed and reviewed before frontend implementation is treated as visually finalized.
