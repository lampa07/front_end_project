# GearRent

GearRent is a React web application for browsing and booking gaming and computer equipment for short-term rental.

The project is a frontend demonstration. Equipment is supplied by local mock data; authentication, favorites, cart contents, and theme preferences are handled in the browser rather than by a backend service.

## Technologies

- React
- Vite
- React Router
- Context API
- CSS Modules and global CSS
- JavaScript (ES modules)
- Vitest and React Testing Library

## Features

- Equipment catalog with category filtering, text search, sorting, and pagination
- Equipment detail pages
- Quick-view booking modal with rental period, color selection, and promo code entry
- Favorites
- Cart and booking flow with rental-day and quantity totals
- Mock authentication and registration forms
- Light and dark theme switching
- Responsive layouts and accessible form and dialog controls
- Browser `localStorage` persistence for app state

## Pages and routes

| Route | Page | Access |
| --- | --- | --- |
| `/` | Home | Public |
| `/catalog` | Equipment catalog | Public |
| `/equipment/:id` | Equipment details | Public |
| `/about` | About GearRent | Public |
| `/login` | Sign in | Public |
| `/register` | Registration | Public |
| `/favorites` | Favorite equipment | Protected |
| `/bookings` | Bookings and checkout | Protected |
| `/booking-confirmed` | Booking confirmation | Protected |
| Any unmatched route | 404 page | Public |

Protected routes redirect unauthenticated visitors to sign in and preserve the requested destination for return after login.

## React concepts

- **JSX and components:** The interface is composed from reusable function components.
- **Props:** Equipment data and event handlers are passed to components such as `EquipmentCard` and `EquipmentCatalog`.
- **`useState`:** Manages form input, modal state, catalog loading, and other interactive UI state.
- **`useEffect`:** Handles document titles, local data loading, browser persistence, and event-listener cleanup.
- **`useContext`:** Shared authentication, favorites/cart, and theme state are exposed through context providers and wrapper hooks.
- **`useMemo`:** Avoids recalculating filtered and sorted catalog results unless their inputs change.
- **`useCallback`:** Stabilizes callbacks passed to equipment cards.
- **`React.memo`:** Memoizes `EquipmentCard` when its props are unchanged.
- **React Router:** Provides route rendering, protected pages, equipment IDs, navigation, and query-string catalog state.

## Project structure

```text
src/
  App.jsx                   Active routes and home page
  main.jsx                  React entry point and top-level providers
  assets/                   Equipment, logo, and review images
  components/               Shared UI and equipment components
    EquipmentCard/
    EquipmentCatalog/
    QuickViewModal/
    ...
  context/                  Authentication, favorites/cart, and theme contexts
  data/mockData.js           Local equipment and display data
  hooks/usePageTitle.js      Dynamic document title hook
  pages/Pages.jsx            Active route page components
  pages/Pages.css            Shared page styles
  test/                      Test setup, smoke, and booking tests
  utils/                     Formatting helpers
```

## Getting started

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Create a production build:

```bash
npm run build
```

## Testing and linting

The scripts below are defined in `package.json`:

```bash
npm run test       # Start Vitest in watch mode
npm run test:run   # Run tests once
npm run lint       # Run ESLint
```

## Responsive design and accessibility

The layout adapts to smaller screens, and shared color variables support both themes. Forms use associated labels and expose validation feedback; the quick-view booking dialog has dialog semantics, an accessible name, and closes with Escape. Interactive controls include keyboard focus styling.
