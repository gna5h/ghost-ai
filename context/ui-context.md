# UI Context

## Theme

Dark only. No light mode. The design language is a dark technical
workspace — near-black backgrounds, layered surfaces,
and vivid accent colors for interactive elements.

The canvas is the focus; panels and controls stay quiet around it.
Two accents carry fixed meanings:

- **Cyan = the user.** Primary buttons, links, focus rings, selection.
- **Violet = the AI agent.** Agent messages, status, cursor, and
  nodes it is currently generating or proposing.

Never use violet for ordinary controls or cyan for agent activity.

## Colors

Define these tokens as CSS custom properties in the global stylesheet.
All components must use these tokens — no hardcoded hex values.

| Role              | CSS Variable           | Value     |
| ----------------- | ---------------------- | --------- |
| Page background   | `--bg-base`            | `#08090C` |
| Surface           | `--bg-surface`         | `#101217` |
| Elevated surface  | `--bg-elevated`        | `#181B22` |
| Hover / active    | `--bg-hover`           | `#20242D` |
| Primary text      | `--text-primary`       | `#F1F3F7` |
| Secondary text    | `--text-secondary`     | `#B4BAC6` |
| Muted text        | `--text-muted`         | `#8A92A2` |
| Text on accent    | `--text-on-accent`     | `#08090C` |
| Primary accent    | `--accent-primary`     | `#22D3E6` |
| Primary, dim fill | `--accent-primary-dim` | `#0C2B31` |
| AI accent         | `--accent-ai`          | `#A08CFF` |
| AI, dim fill      | `--accent-ai-dim`      | `#1F1A38` |
| Border            | `--border-default`     | `#262B35` |
| Strong border     | `--border-strong`      | `#3A414F` |
| Error             | `--state-error`        | `#FF6370` |
| Success           | `--state-success`      | `#3DD68C` |
| Warning           | `--state-warning`      | `#F5B83D` |

Surfaces get lighter as they stack: base → surface → elevated.
Use `--text-on-accent` for text on solid accent fills, never white.

### Canvas Palette

Node colors pair a dark fill with a vivid color for the border and label.
Collaborator cursors use the same vivid colors. Cyan and violet are
left out so selection and AI activity stay unmistakable.

| Color  | Fill Variable          | Fill      | Vivid Variable    | Vivid     |
| ------ | ---------------------- | --------- | ----------------- | --------- |
| Slate  | `--canvas-slate-fill`  | `#1B1F27` | `--canvas-slate`  | `#A3ACBD` |
| Blue   | `--canvas-blue-fill`   | `#11233A` | `--canvas-blue`   | `#5CA8FF` |
| Lime   | `--canvas-lime-fill`   | `#1F2A10` | `--canvas-lime`   | `#A8D943` |
| Orange | `--canvas-orange-fill` | `#351E10` | `--canvas-orange` | `#FF9652` |
| Pink   | `--canvas-pink-fill`   | `#351728` | `--canvas-pink`   | `#FF7AB6` |

New nodes default to slate. Edges use `--text-muted`, or
`--accent-primary` when selected. Always show a collaborator's name
beside their cursor; color alone does not identify them.

## Typography

| Role      | Font       | Variable      |
| --------- | ---------- | ------------- |
| UI text   | Geist Sans | `--font-sans` |
| Code/mono | Geist Mono | `--font-mono` |

Use mono for code, technical identifiers, and protocol labels on edges.
Everything else, including node names and spec prose, uses sans.

## Border Radius

| Context           | Class        |
| ----------------- | ------------ |
| Inline / small UI | `rounded-md` |
| Cards / panels    | `rounded-lg` |
| Modals / overlays | `rounded-xl` |

## Component Library

shadcn/ui on top of Tailwind. Components live in `components/ui/`.
Use the CLI to add new components rather than writing from scratch.
Map shadcn's theme variables to the tokens above.

## Layout Patterns

- **Editor:** full-viewport split with project sidebar on the left,
  canvas in the center, and AI chat / spec sidebar on the right
- **Canvas:** `--bg-base` with a subtle dot grid in `--border-default`;
  floating toolbars use `--bg-elevated`
- **Sidebars:** fixed width, `--bg-surface`, with a border separator;
  collapsible so the canvas can take the full width
- **Navbar:** top bar with bottom border; project name on the left,
  collaborator avatars and share action on the right
- **Modals:** centered overlay on `--bg-elevated` with backdrop blur
- **Spec view:** readable single column, max width around 72 characters

## Icons

Lucide React. Stroke-based icons only. Sizes: `h-4 w-4` for inline,
`h-5 w-5` for buttons. Icons inherit the text color of their context;
use `--accent-ai` only for icons that represent the agent.
