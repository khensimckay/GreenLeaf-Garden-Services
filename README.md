# GreenLeaf Garden Services

A responsive student UI/UX website prototype for a garden-care business. The project demonstrates a simple customer journey from discovering services to submitting a booking request.

## Live preview

This repository is configured for GitHub Pages. After enabling Pages in **Settings → Pages** and selecting the `main` branch with `/ (root)`, the website will be available at:

`https://khensimckay.github.io/GreenLeaf-Garden-Services/`

## Screens and features

- **Home:** introductory hero section and navigation
- **Services:** Lawn Mowing, Garden Design, Planting and Garden Clean-up
- **About:** short business introduction
- **Booking:** accessible form with name, email, service, preferred date and optional details
- **Confirmation:** on-page booking confirmation and option to start another booking
- Responsive navigation and mobile-friendly layout

## Run locally

1. Download or clone this repository.
2. Open `index.html` in a modern web browser.
3. Choose a service or use the booking form to test the prototype.

No build tools or package installation are required.

## Design system

| Element | Specification |
|---|---|
| Primary green | `#1B5E20` |
| Secondary green | `#43A047` |
| Light green | `#E8F5E9` |
| Main text | `#263238` |
| Surface | `#F5F7F5` |
| Typeface | Poppins |
| H1 | 28–64px, bold (responsive) |
| H2 | 22–42px, semibold |
| Body | 14–16px |
| Buttons | 16px, semibold |

## Accessibility considerations

- Semantic page landmarks and labelled form controls
- Keyboard-accessible links, buttons and inputs
- Visible focus indicators
- Confirmation message announced with an ARIA live region
- Responsive layouts and reduced-motion support
- Form validation using browser constraints

## Prototype limitation

The booking form is a front-end demonstration only. It validates the fields and displays a confirmation message in the browser; it does not send, store or process booking data.

## Figma design reference

The related Information Architecture / GreenLeaf design file is available here:
[Open the Figma design](https://www.figma.com/design/Bv4HpB7ZZjdiy7aNvGicXD/Information-Architecture-Template--Community-?node-id=2-2).

## Project structure

```
GreenLeaf-Garden-Services/
├── index.html
├── styles.css
├── script.js
└── README.md
```

---
Student UI/UX prototype — GreenLeaf Garden Services.
