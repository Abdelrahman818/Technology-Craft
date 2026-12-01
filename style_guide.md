# Technology Craft — Website Style Guide

**Design direction:** Hybrid Corporate + Creative Technology Studio

Technology Craft should look corporate enough to earn trust, modern enough to feel like a technology company, and distinctive enough to avoid looking like a generic agency template.

---

## 1. Color system

The color palette should feel mature, warm, professional and slightly creative.

| Role | Color | Hex | Usage |
|---|---|---|---|
| Primary | Deep Navy | `#202631` | Headers, footer, dark sections, primary text on light backgrounds |
| Background | Warm Ivory | `#F5F4F0` | Main website background and editorial sections |
| Accent | Muted Copper | `#C47B48` | Primary CTA, small highlights and selected details |
| Secondary | Slate | `#697386` | Descriptions, labels and secondary information |
| Surface | White | `#FFFFFF` | Cards, forms and navigation surfaces |
| Border | Soft Stone | `#E8E6E0` | Borders, separators and subtle backgrounds |

### Color usage proportions

- 55% Warm Ivory
- 20% White
- 18% Deep Navy
- 7% Muted Copper

These are approximate design proportions, not rigid rules.

### Color rules

- Never use copper for large backgrounds across multiple sections.
- Avoid bright electric blue and neon green.
- Avoid random gradients.
- Keep text contrast accessible.
- Use dark and light sections to create visual rhythm.

---

## 2. Typography system

### Recommended font combination

| Font | Role | Usage |
|---|---|---|
| Manrope | Primary | Headings, navigation, buttons and important labels |
| Inter | Secondary | Paragraphs, descriptions, forms and general UI |
| IBM Plex Mono | Technical | Occasional technical labels, project metadata and small annotations |

### Font scale

| Element | Desktop | Mobile | Weight |
|---|---:|---:|---|
| Hero H1 | 68–76px | 40px | 700 |
| H2 | 38–48px | 32px | 700 |
| H3 | 28px | 23px | 600 |
| H4 | 21px | 19px | 600 |
| Body large | 18px | 17px | 400 |
| Body | 16px | 15px | 400 |
| Small | 14px | 13px | 400 |
| Eyebrow | 12px | 11px | 600 |

Recommended line heights:

- Headings: 1.1–1.2.
- Body: 1.6–1.75.
- Buttons: 1.2.

Keep heading widths controlled. A large heading should not stretch across the entire screen. Use responsive typography rather than fixed sizes on mobile.

---

## 3. Spacing and layout

Use a consistent spacing scale based on multiples of 4px.

| Token | Value | Usage |
|---|---:|---|
| 1 | 4px | Tiny gaps |
| 2 | 8px | Icon spacing |
| 3 | 12px | Compact spacing |
| 4 | 16px | Standard gaps |
| 6 | 24px | Card spacing |
| 8 | 32px | Component spacing |
| 12 | 48px | Section elements |
| 16 | 64px | Large spacing |
| 20 | 80px | Section spacing |
| 24 | 96px | Major section spacing |

### Container widths

- Maximum content width: 1240px.
- Wide hero and showcase sections: 1360px.
- Reading content: 680–760px.
- Desktop side padding: 40–48px.
- Tablet side padding: 32px.
- Mobile side padding: 20px.

Use a 12-column desktop grid and a 4-column mobile grid.

---

## 4. Buttons and interactive elements

### Primary button

- Copper background: `#C47B48`.
- White text.
- Example: **Discuss your project →**

### Secondary button

- Navy background: `#202631`.
- White text.
- Example: **Explore our work**

### Outline button

- Transparent background.
- Navy border and text.
- Example: **Learn more**

### Button specifications

- Height: 46–50px.
- Horizontal padding: 20–24px.
- Border radius: 7px.
- Font: Manrope, 14–15px, weight 600.
- Transition: 180–220ms.
- Hover: Slight color shift and 1–2px movement.
- Focus: Visible keyboard focus ring.

Avoid excessive pill-shaped buttons.

---

## 5. Cards and surfaces

### Standard service card

- White background.
- Thin Soft Stone border.
- 10–14px radius.
- 24–32px padding.
- Lucide icon in Muted Copper.
- Clear heading and concise description.
- Subtle hover treatment.

### Dark feature card

- Deep Navy background.
- White heading.
- Light grey description.
- Muted Copper icon or small accent.
- Same spacing and radius as standard cards.

### Card rules

- Radius: 10–14px.
- Border: 1px solid Soft Stone.
- Padding: 24–32px.
- Shadow: None by default; very subtle on hover if needed.
- Use real imagery where it adds context.
- Don't put every piece of content inside a card.

---

## 6. Navigation and footer

### Header

- Height: 76–84px desktop.
- Sticky header.
- Warm Ivory or White background.
- Subtle bottom border.
- Dropdown for services.
- Mobile menu with a clear contact CTA.

Recommended navigation:

- Home
- Services
- Our Work
- About
- Contact

Use a dropdown or mega-menu for Services, but keep it easy to navigate. Avoid putting every individual service in the main navigation.

### Footer

Use Deep Navy as the main background with:

- Company description.
- Four service divisions.
- Quick navigation.
- Contact information.
- WhatsApp.
- Email.
- Social links.
- Copyright.

Keep it structured and readable, not a giant decorative footer.

---

## 7. Photography and imagery style

This is especially important for avoiding the AI-generated appearance.

### Recommended visual treatment

- Natural lighting.
- Neutral color grading.
- Realistic working environments.
- Genuine technology equipment.
- Real website and application screenshots.
- Authentic business environments.
- Consistent image ratios.

### Avoid

- Blue glowing circuit backgrounds.
- Random robots and AI heads.
- Floating abstract glass objects.
- Fake employees.
- Unrelated stock photos.

Prioritize actual company photographs and project screenshots. If actual photography is limited, combine a small number of high-quality stock images with original screenshots, diagrams and product visuals.

---

## 8. Animation and motion

| Interaction | Specification |
|---|---|
| Button hover | 180ms |
| Card hover | 220ms |
| Navigation | 180ms |
| Section entrance | 400–550ms |
| Image reveal | 400ms |
| Page transitions | Optional, subtle |

### Recommended tools

- Framer Motion for controlled animations.
- CSS transitions for simple interactions.
- Lottie for occasional custom illustrations.

### Avoid

- Continuous floating animations.
- Excessive parallax.
- Scroll hijacking.
- Large bouncing elements.
- Animating every element independently.

Respect `prefers-reduced-motion`.

---

## 9. Iconography

Use Lucide icons consistently.

| Category | Icon |
|---|---|
| Software | `code-2` |
| IT infrastructure | `network` |
| Marketing | `chart-no-axes-combined` |
| Design | `pen-tool` |
| Support | `headset` |
| Security | `shield-check` |
| Business | `building-2` |
| Contact | `message-circle` |

Use 20–24px for standard UI icons and 28–32px for service illustrations. Avoid mixing different icon libraries or illustration styles.

---

## 10. Developer-ready design tokens

These are the recommended starting tokens for implementation.

```css
:root {
  /* Brand */
  --color-primary: #202631;
  --color-background: #F5F4F0;
  --color-accent: #C47B48;
  --color-secondary: #697386;
  --color-surface: #FFFFFF;
  --color-border: #E8E6E0;

  /* Typography */
  --font-heading: "Manrope", sans-serif;
  --font-body: "Inter", sans-serif;
  --font-mono: "IBM Plex Mono", monospace;

  /* Typography scale */
  --text-hero: clamp(2.5rem, 5vw, 4.75rem);
  --text-h2: clamp(2rem, 3.5vw, 3rem);
  --text-h3: clamp(1.4rem, 2vw, 1.75rem);
  --text-body: 1rem;

  /* Layout */
  --container-width: 1240px;
  --container-wide: 1360px;

  /* Spacing */
  --section-spacing: clamp(4rem, 8vw, 7rem);
  --card-padding: 1.5rem;
  --page-padding: clamp(1.25rem, 4vw, 3rem);

  /* Borders */
  --radius-sm: 7px;
  --radius-md: 10px;
  --radius-lg: 14px;

  /* Motion */
  --transition-fast: 180ms ease;
  --transition-normal: 220ms ease;
}
```

---

## 11. Non-negotiable design rules

1. Use the approved brand color palette consistently.
2. Use Manrope, Inter and IBM Plex Mono only for their defined roles.
3. Maintain consistent spacing and typography scales.
4. Use actual project screenshots and authentic imagery wherever possible.
5. Keep the layout clean and avoid unnecessary decorative elements.
6. Use subtle, purposeful animations.
7. Maintain accessibility and readable contrast.
8. Ensure responsive layouts on mobile, tablet and desktop.
9. Avoid fabricated statistics, testimonials and client references.
10. Maintain a consistent visual language across every page.

---

## Final design recommendation

### The Technology Craft aesthetic

- Professional.
- Approachable.
- Modern.
- Authentic.
- Business-focused.

**The key principle:** Make it look like a real technology company with a clear identity, real expertise, and a thoughtful design—not a collection of trendy web design effects.

Use this guide as the single source of truth for all future Technology Craft website design and development.
