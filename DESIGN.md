# DESIGN.md — Lattice & Proof System

**Owner:** Hari Saravanan M (Final-year B.Tech AI & ML, Post-Quantum Cryptography & Security Researcher)  
**Stack:** React 19 + Vite + Motion (`motion/react`) + Lenis + HTML5 Canvas Lattice  
**Concept:** Cryptographic Ledger & Quantum-Lattice Observatory

---

## Concept Card

- **Idea:** Every claim, project, and credential is presented as a signed cryptographic proof resting on a live post-quantum lattice that locks into alignment as you explore.
- **Metaphor:** An archival cryptographic ledger and NIST telemetry observatory.
- **Signature:** Interactive Post-Quantum Kill-Chain & Lattice Visualizer in the hero stage, driven by `motion/react` spring physics and a live 3D-projected vector lattice canvas.
- **Emotion:** Precision, authority, calm technical mastery.
- **Motion verb:** Snap & Lock (`stiffness: 380, damping: 32, mass: 0.8`).
- **Screenshot:** Asymmetric split hero with oversized `HARI SARAVANAN M` display type, live interactive PQC lattice stage on the right, and a verifiable telemetry bar at the base.

---

## Palette (Carbon Obsidian & Aerospace Telemetry)

| Role | Hex | Usage |
| :--- | :--- | :--- |
| **Ground** | `#090B0E` | Primary matte obsidian backdrop |
| **Surface** | `#11151B` | Card and panel surfaces |
| **Elevated** | `#171C24` | Interactive hover/active surfaces |
| **Ink Primary** | `#F2F0EA` | Warm archival chalk headings and copy |
| **Ink Muted** | `#8B94A3` | Metadata, coordinates, secondary labels |
| **Hairline** | `rgba(242, 240, 234, 0.12)` | Precision 1px structural grid borders |
| **Accent Signal** | `#FF6B35` | International orange for active nodes, CTAs, highlights |
| **Verified** | `#10B981` | Live status and verified credential badges |

---

## Typography

- **Display:** `Space Grotesk` (500, 700), tight negative tracking (`-0.035em`), fluid `clamp(2.75rem, 6.2vw, 5.25rem)`.
- **Body:** `Inter` (400, 500), `16px–18px`, `1.55` line-height.
- **Telemetry / Mono:** `JetBrains Mono` (400, 500, 600), `12px–14px`, uppercase labels and cryptographic identifiers.

---

## Motion Architecture (`motion/react`)

- Global `<MotionConfig reducedMotion="user">` wrapper in `RootLayout`.
- Shared-element `layoutId` tab indicators on navigation and category filters.
- `AnimatePresence mode="wait"` route transitions with crisp clip/opacity choreography.
- `useScroll` + `useSpring` top reading-progress bar and scroll-linked parallax/reveals (`viewport={{ once: true, amount: 0.15 }}`).
- Reduced motion: disables lattice rotation, scroll parallax, and spring overshoots while keeping all content immediately visible.
