# Progress Tracker

Update this file after every meaningful implementation
change.

## Current Phase

- Editor chrome complete; authentication and projects not started

## Current Goal

- None active. See Next Up.

## Completed

- Design system and UI primitive components (`01-design-system`):
  shadcn/ui, Lucide, `cn()`, and dark theme tokens
- Editor chrome (`02-editor`): `EditorNavbar`, `ProjectSidebar`, and the
  `EditorDialog` pattern in `components/editor/`

## In Progress

- None.

## Next Up

- Authentication and projects

## Open Questions

- None yet.

## Architecture Decisions

- UI primitives come from the shadcn CLI. Generated files in
  `components/ui/*` stay unmodified after install.
- Theme colors are the CSS custom properties in `ui-context.md`.
  shadcn variables map onto those tokens so components stay dark-only.
- `<html>` always has the `dark` class so the `dark:` variants in
  generated components apply. There is no light palette.
- shadcn uses its default `base-nova` style, built on Base UI (not
  Radix). Compose with the `render` prop instead of `asChild`.
- `ProjectSidebar` is absolutely positioned over the canvas. Its parent
  must be `relative` and `overflow-hidden`.
- `EditorShell` composes the navbar and sidebar, owns the sidebar open
  state, and wraps every route from `app/layout.tsx`.
- Editor dialogs compose `EditorDialog` (title, description, footer).

## Session Notes

- Specs: `context/feature-specs/01-design-system.md`, `02-editor.md`
- Components: Button, Card, Dialog, Input, Tabs, Textarea, ScrollArea
- `lib/utils.ts` re-exports `cn` from shadcn's `cn` package, which
  replaces `clsx` + `tailwind-merge`
- `New Project` has no action yet; the spec does not define one
