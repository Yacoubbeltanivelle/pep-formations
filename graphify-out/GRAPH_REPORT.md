# Graph Report - F:\PojetDev\ProjetPepFormation\Resources\New-pep-formations---prototype-v0  (2026-07-14)

## Corpus Check
- Corpus is ~5,227 words - fits in a single context window. You may not need a graph.

## Summary
- 206 nodes · 257 edges · 20 communities (16 shown, 4 thin omitted)
- Extraction: 91% EXTRACTED · 9% INFERRED · 0% AMBIGUOUS · INFERRED: 22 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- [[_COMMUNITY_Roadmap et Design System|Roadmap et Design System]]
- [[_COMMUNITY_Mouvement et Primitives UI|Mouvement et Primitives UI]]
- [[_COMMUNITY_Compilation TypeScript App|Compilation TypeScript App]]
- [[_COMMUNITY_Dépendances et Scripts Vite|Dépendances et Scripts Vite]]
- [[_COMMUNITY_Shell et Langage Visuel|Shell et Langage Visuel]]
- [[_COMMUNITY_Catalogue et Sessions Mock|Catalogue et Sessions Mock]]
- [[_COMMUNITY_Compilation TypeScript Node|Compilation TypeScript Node]]
- [[_COMMUNITY_Stack Runtime et Lancement|Stack Runtime et Lancement]]
- [[_COMMUNITY_Architecture SPA PEP|Architecture SPA PEP]]
- [[_COMMUNITY_Dépendances Motion et Provider|Dépendances Motion et Provider]]
- [[_COMMUNITY_Identité Favicon PEP|Identité Favicon PEP]]
- [[_COMMUNITY_Planche Design System|Planche Design System]]
- [[_COMMUNITY_Variantes de Badges|Variantes de Badges]]
- [[_COMMUNITY_Variantes de Boutons|Variantes de Boutons]]
- [[_COMMUNITY_Hook de Reveal GSAP|Hook de Reveal GSAP]]
- [[_COMMUNITY_Références Projets TypeScript|Références Projets TypeScript]]
- [[_COMMUNITY_Alias de Sources|Alias de Sources]]

## God Nodes (most connected - your core abstractions)
1. `PEP Impulse Design System` - 21 edges
2. `compilerOptions` - 20 edges
3. `compilerOptions` - 13 edges
4. `PEP Impulse Design System` - 11 edges
5. `PEP Formations Prototype` - 8 edges
6. `Scroll-Animated Counter` - 7 edges
7. `Formation Domain Model` - 7 edges
8. `Infinite Training Marquee` - 6 edges
9. `Validated T3-B3-C1-A3-H1 Selection` - 6 edges
10. `PEP Formations Favicon Brand Mark` - 6 edges

## Surprising Connections (you probably didn't know these)
- `Vite React and Tailwind Pipeline` --implements--> `Tailwind V4 Design Tokens and Global Materials`  [INFERRED]
  vite.config.ts → docs/superpowers/plans/2026-07-14-pep-prototype-v0.md
- `Application TypeScript Project` --implements--> `PEP V0 SPA Architecture`  [INFERRED]
  tsconfig.app.json → docs/superpowers/plans/2026-07-14-pep-prototype-v0.md
- `Vite React and Tailwind Pipeline` --implements--> `PEP V0 SPA Architecture`  [INFERRED]
  vite.config.ts → docs/superpowers/plans/2026-07-14-pep-prototype-v0.md
- `Lenis and GSAP Scroll Provider` --calls--> `Lenis`  [EXTRACTED]
  src/motion/LenisProvider.tsx → package.json
- `Point Calendar Preview` --semantically_similar_to--> `Mock Upcoming Session Schedule`  [INFERRED] [semantically similar]
  src/pages/DesignSystem.tsx → src/data/sessions.ts

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **PEP Impulse Component Showcase** — src_pages_designsystem_pep_impulse_design_system, src_components_ui_button_button, src_components_ui_badge_badge, src_components_ui_kicker_kicker, src_components_ui_glasscard_glass_card, src_components_ui_sectionpanel_section_panel, src_components_ui_bolt_logo_pep, src_components_ui_marquee_marquee, src_components_ui_counter_counter, src_motion_usereveal_use_reveal [EXTRACTED 1.00]
- **Reduced-Motion-Aware Scroll Animation Stack** — src_motion_lenisprovider_lenis_provider, src_motion_lenisprovider_prefers_reduced_motion, src_motion_lenisprovider_gsap_scrolltrigger, src_components_ui_counter_counter, src_components_ui_marquee_marquee, src_motion_usereveal_use_reveal, package_gsap, package_lenis [INFERRED 0.90]
- **Formation and Session Domain Model** — src_data_types_formation, src_data_types_session, src_data_types_theme, src_data_types_modalite, src_data_types_public, src_data_formations_formation_catalog, src_data_sessions_session_schedule [INFERRED 0.90]
- **Validated PEP Impulse Variant Mix** — docs_superpowers_specs_2026_07_14_pep_design_system_design_validated_selection, docs_superpowers_specs_2026_07_14_pep_design_system_design_t3_tech_clean_typography, docs_superpowers_specs_2026_07_14_pep_design_system_design_b3_glass_material, docs_superpowers_specs_2026_07_14_pep_design_system_design_c1_solar_direction, docs_superpowers_specs_2026_07_14_pep_design_system_design_a3_cinematic_blur, docs_superpowers_specs_2026_07_14_pep_design_system_design_h1_stretching_dot [EXTRACTED 1.00]
- **PEP Prototype V0 Implementation Layers** — docs_superpowers_plans_2026_07_14_pep_prototype_v0_implementation_plan, docs_superpowers_plans_2026_07_14_pep_prototype_v0_spa_architecture, docs_superpowers_plans_2026_07_14_pep_prototype_v0_tailwind_design_tokens, docs_superpowers_plans_2026_07_14_pep_prototype_v0_ui_primitives, docs_superpowers_plans_2026_07_14_pep_prototype_v0_motion_abstractions, docs_superpowers_plans_2026_07_14_pep_prototype_v0_formation_data_model, docs_superpowers_plans_2026_07_14_pep_prototype_v0_session_data_model, docs_superpowers_plans_2026_07_14_pep_prototype_v0_design_system_showcase, docs_superpowers_plans_2026_07_14_pep_prototype_v0_homepage_composition [EXTRACTED 1.00]
- **Two-Color Favicon Visual System** — public_favicon_purple_rounded_square, public_favicon_orange_lightning_bolt, public_favicon_purple_orange_palette [EXTRACTED 1.00]

## Communities (20 total, 4 thin omitted)

### Community 0 - "Roadmap et Design System"
Cohesion: 0.11
Nodes (28): Responsive Accessibility and Motion Performance Polish, Build and Browser Visual Verification, Design System Showcase Route, Prototype Editorial Guardrails, Formation Mock Data Model, Ten-section Home Page Composition, PEP Formations Prototype V0 Implementation Plan, Reusable Lenis and GSAP Motion Abstractions (+20 more)

### Community 1 - "Mouvement et Primitives UI"
Cohesion: 0.12
Nodes (20): GSAP, Lenis, Bolt Icon, PEP Formations Text Logo, LogoPep(), Scroll-Animated Counter, French Counter Number Formatter, GlassCard() (+12 more)

### Community 2 - "Compilation TypeScript App"
Cohesion: 0.09
Nodes (22): compilerOptions, allowImportingTsExtensions, baseUrl, isolatedModules, jsx, lib, module, moduleDetection (+14 more)

### Community 3 - "Dépendances et Scripts Vite"
Cohesion: 0.11
Nodes (17): devDependencies, tailwindcss, @tailwindcss/vite, @types/node, @types/react, @types/react-dom, typescript, vite (+9 more)

### Community 4 - "Shell et Langage Visuel"
Cohesion: 0.17
Nodes (14): PEP Application, Home Placeholder, Pill Button, H1 Stretching-Dot Hover, Button Variant Style Maps, B3 Frosted Glass, Glass Card, Grained Section Panel (+6 more)

### Community 5 - "Catalogue et Sessions Mock"
Cohesion: 0.18
Nodes (12): Formation Catalog, formations, Future ISO Date Generator, Mock Upcoming Session Schedule, sessions, Formation Domain Model, Training Modality Taxonomy, Training Audience Taxonomy (+4 more)

### Community 6 - "Compilation TypeScript Node"
Cohesion: 0.13
Nodes (14): compilerOptions, allowImportingTsExtensions, isolatedModules, lib, module, moduleDetection, moduleResolution, noEmit (+6 more)

### Community 7 - "Stack Runtime et Lancement"
Cohesion: 0.22
Nodes (11): pep-dev Launch Configuration, PEP Formations Prototype, React, React DOM, React Router, Tailwind CSS v4, TypeScript, TypeScript and Vite Build Script (+3 more)

### Community 8 - "Architecture SPA PEP"
Cohesion: 0.25
Nodes (9): PEP V0 SPA Architecture, PEP Prototype V0 Scope, Main TypeScript Entry Module, PEP Formations Application Shell, React Root Mount Point, Application TypeScript Project, TypeScript Project References, Vite Node TypeScript Project (+1 more)

### Community 9 - "Dépendances Motion et Provider"
Cohesion: 0.25
Nodes (8): dependencies, gsap, lenis, react, react-dom, react-router-dom, LenisProvider(), prefersReducedMotion()

### Community 10 - "Identité Favicon PEP"
Cohesion: 0.43
Nodes (7): Browser-Tab Brand Identification, Orange Lightning-Bolt Motif (#EC520B), PEP Energy and Dynamism Identity, PEP Formations Favicon Brand Mark, Purple-and-Orange Two-Color Palette, Purple Rounded-Square Tile (#5B2E91), Small-Scale Brand Recognition

### Community 12 - "Variantes de Badges"
Cohesion: 0.40
Nodes (4): Badge, BadgeTone, Badge Tone Classes, toneClasses

### Community 13 - "Variantes de Boutons"
Cohesion: 0.40
Nodes (4): ButtonProps, ButtonVariant, dotClasses, variantClasses

## Knowledge Gaps
- **88 isolated node(s):** `name`, `private`, `version`, `type`, `dev` (+83 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `PEP Impulse Design System` connect `Shell et Langage Visuel` to `Mouvement et Primitives UI`, `Planche Design System`, `Variantes de Badges`, `Catalogue et Sessions Mock`?**
  _High betweenness centrality (0.112) - this node is a cross-community bridge._
- **Why does `GSAP` connect `Mouvement et Primitives UI` to `Stack Runtime et Lancement`?**
  _High betweenness centrality (0.031) - this node is a cross-community bridge._
- **Why does `PEP Formations Prototype` connect `Stack Runtime et Lancement` to `Mouvement et Primitives UI`?**
  _High betweenness centrality (0.030) - this node is a cross-community bridge._
- **What connects `name`, `private`, `version` to the rest of the system?**
  _88 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Roadmap et Design System` be split into smaller, more focused modules?**
  _Cohesion score 0.10582010582010581 - nodes in this community are weakly interconnected._
- **Should `Mouvement et Primitives UI` be split into smaller, more focused modules?**
  _Cohesion score 0.1168091168091168 - nodes in this community are weakly interconnected._
- **Should `Compilation TypeScript App` be split into smaller, more focused modules?**
  _Cohesion score 0.08695652173913043 - nodes in this community are weakly interconnected._