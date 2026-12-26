# GearRent

GearRent is a React web application for renting gaming and computer equipment. It provides a browsable equipment catalog and client-side flows for saving favorites and preparing bookings.

> This project uses local mock data and browser `localStorage`. Authentication and booking confirmation are demonstrations; there is no backend, production authentication service, payment processing, or database connection.

## Technologies

- React 19 and React DOM
- Vite for development and production builds
- React Router for client-side routing
- React Context API for authentication, favorites/cart, and theme state
- CSS Modules and application-wide CSS
- JavaScript ES modules
- Vitest and Testing Library for tests
- ESLint for linting

## Features

- Browse gaming laptops, monitors, consoles, and peripherals in the equipment catalog
- Search equipment by title and filter by category
- Sort equipment by daily price or rating
- View equipment details
- Open a quick-view booking modal, select options, and add equipment to the booking cart
- Save and remove favorite equipment
- Review and confirm a client-side booking
- Demo sign-in state stored in `localStorage`
- Light and dark themes, with the system color-scheme preference used until a theme is selected manually
- Persist favorites and cart contents in `localStorage`

## Pages and routes

| Route | Page | Access |
| --- | --- | --- |
| `/` | Home | Public |
| `/catalog` | Equipment catalog | Public |
| `/cars/:id` | Equipment details | Public |
| `/favorites` | Favorite equipment | Public |
| `/about` | About GearRent | Public |
| `/login` | Demo sign-in | Public |
| `/register` | Registration form | Public |
| `/bookings` | Booking cart and checkout | Protected; requires demo sign-in |
| `/booking-confirmed` | Booking confirmation | Protected; requires demo sign-in |
| `*` | Not found | Public |

The application uses a shared layout with header and footer. Catalog search, category, sort, and pagination state is reflected in the URL query parameters.

## React concepts demonstrated

- **JSX and components:** the application is composed from page-level and reusable UI components.
- **Props:** equipment data and event callbacks are passed to components such as `CarCard` and `CarsCatalog`.
- **`useState`:** manages form input, modal state, rental periods, filters, cart, favorites, authentication, and theme.
- **`useEffect`:** synchronizes document titles and browser storage, and manages subscriptions and cleanup.
- **`useContext`:** custom hooks read the authentication, favorites/cart, and theme contexts.
- **`useMemo`:** caches the filtered and sorted equipment list and context values.
- **`useCallback`:** stabilizes selected callbacks passed to equipment cards and context consumers.
- **`React.memo`:** memoizes `CarCard` when its props are unchanged.
- **React Router:** provides nested layouts, parameterized routes, protected pages, and URL-based catalog state.

## Project structure

```text
src/
  assets/       Product, logo, and review images
  components/   Shared UI, equipment cards, forms, and layout components
  context/      Authentication, favorites/cart, and theme providers and hooks
  data/         Local mock equipment and review data
  hooks/        Reusable data-fetching and debounce hooks
  pages/        Page-level components
  test/         Shared test setup
  utils/        Shared formatting helpers
  App.jsx       Application layout and active route configuration
  main.jsx      React entry point and top-level providers
```

Component and page styles are organized in CSS Modules alongside their related components, with shared styles in `src/index.css` and `src/App.css`.

## Installation and development

Install dependencies:

```bash
npm install
```

Start the Vite development server:

```bash
npm run dev
```

Create a production build:

```bash
npm run build
```

## Testing and quality checks

The following commands are defined in `package.json`:

```bash
npm test
npm run test:run
npm run lint
```

`npm test` starts Vitest; `npm run test:run` executes the tests once. `npm run lint` runs ESLint.

## Responsive design and accessibility

The interface uses responsive CSS breakpoints for smaller screens and includes keyboard focus styles, semantic page landmarks, associated form labels, image alternative text, and ARIA attributes for relevant controls, errors, status messages, and the quick-view dialog.
