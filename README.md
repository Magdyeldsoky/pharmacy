# Creative Pharmacy

A complete pharmacy storefront built as a portfolio piece: a 3D hero, a searchable medicines catalogue with real stock and price fields, product pages with leaflet information, a cart with delivery maths, and a dose calculator that works out a dose from a patient's weight and age.

**Live demo:** https://magdyeldsoky.github.io/pharmacy/

![Creative Pharmacy home page](docs/screenshot.png)

## What is in it

- **Home** — 3D hero (drag to rotate), value line, shop-by-need categories, featured medicines, trust strip and footer.
- **Medicines** — 29 products with form, strength, pack size, price in EGP, stock status, category and a prescription-only flag. Search by name or symptom, filter by category, sort by price or name, skeleton loading while the shelf loads, and an empty state that offers a way back.
- **Medicine detail** — description, how to take it, warnings, delivery and pharmacist checks, a related-products row, and the dose calculator preloaded with that medicine where a leaflet dose exists.
- **Cart** — quantities, subtotal, delivery (free over 300 EGP), a free-delivery progress bar, prescription warnings and a demo checkout with an order reference.
- **Dose calculator** — pick a medicine, enter weight and age, and see the dose per administration, how often, the ceiling for 24 hours, the age limits and the source the numbers came from.
- **Light and dark themes** across every page, page transitions and scroll reveals through Framer Motion, full keyboard focus states, and layouts from 390px phones up to a wide desktop.

## About the dosing data

Every dose shown is transcribed from the reference named on the result card:

| Medicine | Reference |
| --- | --- |
| Paracetamol, ibuprofen, cetirizine, loratadine | [BNF (NICE)](https://bnf.nice.org.uk/) drug monographs |
| Oral rehydration salts, zinc sulfate | [WHO — Pocket Book of Hospital Care for Children](https://www.ncbi.nlm.nih.gov/books/NBK154434/), diarrhoea chapter |

Medicines whose leaflet dose could not be verified are deliberately left out of the calculator instead of being filled with a guess. Every result carries a warning, in Arabic and in English, that the calculator is a guide taken from the leaflet and that the final decision belongs to the doctor.

Prices, stock levels and the pharmacy's address are illustrative demo data.

## About the product images

Every product image is a render of a 3D model built for this project (`src/dev/ProductShots.jsx`), captured once per medicine and saved as a small WebP. Each medicine gets its own variant: the blister layout, pill shape and tint, capsule colours, bottle tint and cap colour all change from product to product, so a row of cards never repeats an image. The scene, lighting and palette stay fixed so the set reads as one. They are not photographs and not stock images, so there is no third-party licence to honour, no brand packaging and no risk of an image implying a real product. The same scene, lighting and palette are used for the home page still life, which is why the catalogue and the hero look like one set.

## Tech

React 19, Vite, Tailwind CSS v4, shadcn-style UI primitives, Framer Motion, Three.js / react-three-fiber, React Router, lucide-react.

## Run locally

```bash
npm install
npm run dev
```

Build for production with `npm run build`, which also writes `404.html` so deep links work on GitHub Pages. `npm run deploy` publishes the build to the `gh-pages` branch.

---

Built by [Magdy Eldsoky](https://magdyeldsoky.github.io/portfolio2/).
