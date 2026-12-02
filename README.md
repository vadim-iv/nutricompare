# NutriCompare

A mobile application for scanning food barcodes, exploring nutritional information, and comparing
food products.

Built with **React Native, Expo, and TypeScript** as a university project focused on working with
external APIs, device hardware, and modern mobile development patterns.

## Getting Started

### Prerequisites

- [Bun](https://bun.sh/)
- [Node.js](https://nodejs.org/)
- [Expo Go](https://expo.dev/go) on a mobile device, or a compatible emulator

### Installation

Clone the repository and install dependencies:

```bash
git clone https://github.com/vadim-iv/NutriCompare.git
cd NutriCompare
bun install
```

Start the development server:

```bash
bun expo start
```

Scan the QR code using Expo Go or launch the application in an emulator.

A physical device is recommended for testing the barcode scanner. Manual barcode entry is available
as an alternative.

No backend, database, or API key configuration is required.

## Tech Stack

| Technology              | Purpose                                       |
| ----------------------- | --------------------------------------------- |
| **React Native**        | Cross-platform mobile development             |
| **Expo**                | Development tooling and native APIs           |
| **Expo Router**         | File-based navigation and modal screens       |
| **TypeScript**          | Static typing                                 |
| **Expo Camera**         | Camera access and barcode scanning            |
| **TanStack Query**      | API requests, caching, and asynchronous state |
| **Zod**                 | Runtime validation of external API responses  |
| **Open Food Facts API** | Food products and nutritional information     |
| **Bun**                 | Package management and development commands   |
| **Ionicons**            | Interface icons                               |

## Features

- **Barcode Scanner** — Scan food products using the device camera.
- **Manual Search** — Find products by entering their barcode.
- **Product Details** — View product images, brands, quantities, and nutritional values.
- **Product Comparison** — Compare two products side by side.
- **Nutritional Breakdown** — Compare calories, protein, carbohydrates, fat, sugars, and salt.
- **Difference Calculation** — Display numerical differences between available nutrient values.
- **Error Handling** — Handle missing products, incomplete information, network errors, and camera
  permissions.
- **In-Memory Selection** — Keep two selected products available across screens during the app
  session.

## Project Structure

```text
src/
├── app/
│   ├── _layout.tsx
│   ├── index.tsx
│   ├── scanner.tsx
│   ├── compare.tsx
│   └── product/
│       └── [barcode].tsx
│
├── components/
│   └── ui/
│       ├── app-button.tsx
│       └── barcode-input.tsx
│
├── features/
│   ├── products/
│   │   ├── api/
│   │   ├── components/
│   │   ├── hooks/
│   │   └── schemas/
│   │
│   └── comparison/
│       ├── components/
│       └── context/
│
├── constants/
│   └── theme.ts
│
└── lib/
    └── query-client.ts
```

The application uses a **feature-based architecture**, grouping related logic and components by
functionality.

- **Screens** handle navigation and page composition.
- **Components** provide reusable interface elements.
- **API clients** encapsulate external HTTP requests.
- **Hooks** manage API queries and expose data to React components.
- **Schemas** validate external data using Zod.
- **Context** shares the selected products between screens.

Component-specific styles are kept alongside their components, while shared design tokens are
centralized in `theme.ts`.

## API Integration

NutriCompare uses the public [Open Food Facts API](https://world.openfoodfacts.org/) to retrieve
product information using barcodes.

The data flow follows this structure:

```text
Barcode Input / Camera Scanner
              │
              ▼
       Product Details
              │
              ▼
       useProduct Hook
              │
              ▼
       TanStack Query
              │
              ▼
        ProductApi
              │
              ▼
       Open Food Facts
              │
              ▼
       Zod Validation
              │
              ▼
       Product Data Model
              │
              ▼
         React UI
```

API responses are validated and mapped into a simplified internal `Product` model, keeping the UI
independent of the original response structure.

## Key Concepts Explored

This project focuses on several concepts beyond basic React Native development:

- **REST APIs** — Fetching and processing external JSON data.
- **TanStack Query** — Query keys, caching, loading states, retries, and error handling.
- **Zod** — Runtime validation, optional fields, and safe parsing.
- **Expo Camera** — Native permissions, camera preview, and barcode detection.
- **React Context** — Sharing state between screens without prop drilling.
- **Expo Router** — Dynamic routes, modal presentation, and programmatic navigation.
- **TypeScript** — Typed API models, component props, and data transformations.
- **Reusable Components** — Building modular, maintainable mobile interfaces.

## Design

NutriCompare follows a **Clean Editorial** design direction:

- Light backgrounds with sage-green accents.
- Minimalist cards and typography.
- A dark camera-scanning interface.
- Consistent spacing, colors, and rounded corners.
- Reusable components and centralized design tokens.

The interface prioritizes readability and straightforward nutritional comparisons.

## Notes

- Product information depends on the availability and accuracy of Open Food Facts data.
- Missing nutritional values are displayed as `N/A`.
- Nutritional comparisons are informational and do not determine which product is healthier.
- Nutritional reference quantities may differ between products, particularly solids and liquids;
  comparisons should be interpreted accordingly.
- Selected products are stored in React state and are not persisted after an application restart.
- Camera scanning requires a compatible device and camera permission.
- The application does not require authentication or a custom backend.

## License

Created for educational purposes.
