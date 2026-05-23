# Cursor AI Rules — Barber Shop Monika Małek

## Design Constraints (ENFORCE STRICTLY)
- NEVER use grey backgrounds — only #E8D5B0 or darker sepia variants
- NEVER use pure black — use #1A1208 (warm ink)
- NEVER use modern sans-serif fonts in visible UI — only the 5 defined fonts
- NEVER use border-radius > 4px on ad-boxes (newspaper ads have sharp corners)
- ALWAYS add text-shadow: var(--ink-bleed) to headings

## Colour palette
- `--paper: #E8D5B0` — main background
- `--paper-dk: #D4BE98` — secondary background
- `--paper-lt: #F2E6CC` — light background
- `--ink: #1A1208` — primary text/button fill
- `--ink-lt: #3A2E22` — secondary text
- `--ink-fade: #5A4A36` — muted text
- `--red: #8B2015` — accent/price/closed
- `--gold: #8B6914` — ornamental accent

## Font stack
| Use          | Font                  |
|--------------|-----------------------|
| Headlines    | Big Shoulders Display |
| Script deco  | Pinyon Script         |
| Small caps   | Cinzel                |
| Numbers      | Abril Fatface         |
| Body text    | IM Fell English       |

## Code Style
- Functional React components only
- No class components
- JSDoc on all props
- Early returns for guards
- date-fns for all date operations
- CSS variables from paper.css — no hardcoded hex in JSX

## When editing components
- Check this file for brand constants
- Use CSS variables from paper.css
- Import service definitions from @/components/Engravings.jsx
- Booking state lives in localStorage key `bookings_monika`
- Admin route: ?key=monika2024 (password gate, hardcoded)
- Phone: 663 156 807
- Address: Tychów Nowy 137

## Responsive breakpoints
- Mobile-first: min-width design
- < 640px: stack all grids to 1 col, reduce font sizes
- 640–1024px: 2-col grids
- > 1024px: full 3-col newspaper layout
