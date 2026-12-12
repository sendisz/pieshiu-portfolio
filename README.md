# PIESHIU – Web Development Portfolio

PIESHIU.LT is an independent Lithuanian web development project. This repository extracts two customer journeys from its public frontend: finding a service at a detailing studio and choosing a product in a hair-care shop. Both run locally, without an account or environment file.

[Live business website](https://pieshiu.lt) · [Route definitions](src/router/routes.js) · [Behaviour tests](tests/portfolio.test.js)

![PIESHIU landing page in a desktop browser](docs/screenshots/home.png)

## Try it

Use Node.js 24.14 or later in the 24.x line and npm 11. Clone this repository using its **Code** URL, open the `pieshiu-portfolio` directory, then run:

```sh
npm ci --ignore-scripts
npm run dev
```

Open the local address Vite prints. For a production build, run `npm run build` and then `npm run preview`. For checks, run `npm run lint` and `npm test`.

| Path | What to try |
| --- | --- |
| `/` | Open the work index from the landing page. |
| `/atlikti-darbai` | Switch one project preview to phone format. The other preview keeps its own state. |
| `/demos/detail-lab` | Expand a studio service to see what the starting price covers. |
| `/demos/gloss-hair` | Combine a category with a search term, open an item, then add or remove a unit in the basket. |
| `/demos/gloss-hair/preke/volume` | Open or reload a specific product directly. |

The shop has twelve sample products. The basket survives navigation within the app but resets on refresh. There is deliberately no checkout, payment, enquiry submission or analytics. This is a selection of the live site's work, not a backup or production deployment.

## How it fits together

The UI uses React, JavaScript/JSX and CSS. Vite serves and builds it; Node runs the tests. The original catalogue, CSS packaging artwork, brand mark and path navigation hook are reused. The two project views are smaller than their live counterparts. In particular, the studio's finish sample is an illustration, not a photograph of completed work.

```text
src/
  main.jsx        App shell, route selection and basket lifetime
  Portfolio.jsx   Project index and independent device previews
  router/         History API navigation, links and route matching
  detail/         Studio services and finish illustration
  gloss/          Catalogue, packaging, search and basket
tests/            Route and shop behaviour
docs/screenshots/ Local browser captures
```

- **URL as navigation state.** An internal link keeps its real `href`. Plain clicks use the History API; modified clicks retain native browser behaviour. Back and Forward update the route through the same hook. Unknown paths or product IDs render a recovery link. A static host must serve the HTML entry for deep links.
- **State follows its owner.** Search and category belong to the catalogue view. The basket reducer sits above the router so opening another product does not lose the previous selection. Totals are calculated in integer cents, not by repeatedly adding decimal prices.
- **One illustration, several contexts.** The same packaging component draws the preview, catalogue tiles and product detail from local data. CSS controls scale and responsive layout; there are no stock image downloads or embedded live sites.
- **A deliberate boundary.** The public frontend imports no business integrations. Selecting an item changes local state only. It also means the examples cannot demonstrate real availability, order processing or server-side validation.

## Screens

| Project index | DetailLab studio |
| --- | --- |
| ![Index with separate device previews](docs/screenshots/work.png) | ![Service list and finish sample](docs/screenshots/studio.png) |

![Gloss Hair catalogue with category and search controls](docs/screenshots/shop.png)

<details><summary>Mobile landing page</summary>

<img src="docs/screenshots/mobile.png" width="300" alt="Single-column mobile landing page with the first project preview">

</details>

## Checks and boundaries

The Node tests cover every catalogue URL, missing paths, combined filters, quantity bounds and basket totals. ESLint checks the source, including React hook usage. The GitHub Actions workflow installs from the lockfile, lints, tests and builds; it has no deployment step. Keyboard navigation includes a skip link, focus on route changes and native disclosure controls. The layout respects reduced motion.

The screenshots were captured from this edition. The project includes no third-party photographs, packaged fonts or client records. No open-source licence has been granted for the project code or brand assets. Third-party packages retain their own licences.

**Author:** Nojus Baranauskas · [PIESHIU.LT](https://pieshiu.lt)
