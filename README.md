# Product Comparison Widget

A React + TypeScript widget that lets users compare up to 3 products side by side.

## Features

- Browse a catalog of 7 smartphones
- Select up to 3 products to compare
- Comparison table with features as rows and products as columns
- Rows with differing values are highlighted in amber
- Remove any product from the comparison
- Selected products persist across page refreshes via localStorage

## Tech Stack

- React 19 + TypeScript
- Vite
- Tailwind CSS v4

## Getting Started

```bash
npm install
npm run dev
```

## Project Structure
src/

├── data/products.ts         # Hardcoded product data

├── types/product.ts         # TypeScript type definitions

├── components/

│   ├── ProductCard.tsx      # Single product card with compare button

│   ├── ProductGrid.tsx      # Grid of all product cards

│   └── ComparisonTable.tsx  # Side-by-side comparison table

└── App.tsx                  # Root component, state management

## Design Decisions

**State management** — Used React's built-in `useState` hook. No external library
(like Redux) was needed for a widget of this scale.

**localStorage** — Persists selected product IDs on page refresh without needing
a backend or external dependency.

**Highlighting differences** — A `isDifferent` helper checks if a field has more
than one unique value across selected products using a `Set`. If yes, the row gets
an amber background.

**Max 3 products** — Once 3 are selected, all other Compare buttons are disabled
to prevent adding more. Removing a product re-enables them.

**Component structure** — Kept components small and focused. Each one has a single
responsibility, making the code easy to follow and extend.