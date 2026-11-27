# Fast React Pizza Co.

Fast React Pizza Co. is a responsive single-page pizza ordering application built with React and Vite. Users can enter a name, browse the restaurant menu, manage a cart, place an order, look up an existing order, view estimated delivery status, and mark an order as priority.

The application uses a public pizza API for menu and order data and the browser's geolocation API with a reverse-geocoding service to help prefill a delivery address.

## Features

- Enter a customer name and continue to the menu
- Browse pizzas with images, ingredients, prices, and sold-out status
- Add available pizzas to the cart
- Increase or decrease item quantities
- Remove pizzas or clear the entire cart
- View live cart quantity and total price in a fixed overview
- Place an order with:
  - Customer name
  - Phone number validation
  - Delivery address
  - Optional browser-based location lookup
  - Optional priority delivery
- Search for an order by order ID
- View order status, estimated delivery time, line items, and payment total
- Fetch menu ingredients while displaying an order
- Upgrade a non-priority order to priority
- Responsive Tailwind CSS layout
- Loading and route-error states

## Tech Stack

### Core

- React 18
- Vite 4
- JavaScript / JSX
- React Router DOM 6
- Redux Toolkit
- React Redux

### Styling and Tooling

- Tailwind CSS 3
- PostCSS
- Autoprefixer
- ESLint 8
- Prettier 3
- `prettier-plugin-tailwindcss`
- `eslint-plugin-react`
- `eslint-plugin-react-hooks`
- `eslint-plugin-react-refresh`

### External Services

- Pizza and order REST API: `https://react-fast-pizza-api.jonas.io/api`
- BigDataCloud reverse geocoding: `https://api.bigdatacloud.net/data/reverse-geocode-client`
- Google Fonts / Roboto Mono
- Browser Geolocation API

## Project Structure

```text
fast-react-pizza/
├── public/
│   └── vite.svg
├── src/
│   ├── features/
│   │   ├── cart/
│   │   │   ├── Cart.jsx             # Cart page
│   │   │   ├── CartItem.jsx         # Individual cart row
│   │   │   ├── CartOverview.jsx     # Fixed cart summary
│   │   │   ├── DeleteItem.jsx       # Remove cart item
│   │   │   ├── EmptyCart.jsx        # Empty-cart state
│   │   │   ├── UpdateItemQty.jsx    # Quantity controls
│   │   │   └── cartSlice.js         # Cart Redux state and selectors
│   │   ├── menu/
│   │   │   ├── Menu.jsx             # Menu loader and page
│   │   │   └── MenuItem.jsx         # Menu pizza card
│   │   ├── order/
│   │   │   ├── CreateOrder.jsx      # Order form and submission action
│   │   │   ├── Order.jsx            # Order details loader and page
│   │   │   ├── OrderItem.jsx        # Order line item
│   │   │   ├── SearchOrder.jsx      # Order ID search form
│   │   │   └── UpdateOrder.jsx      # Priority update action
│   │   └── user/
│   │       ├── CreateUser.jsx       # Customer name form
│   │       ├── Username.jsx         # Header username
│   │       └── userSlice.js         # Name and geolocation state
│   ├── services/
│   │   ├── apiRestaurant.js         # Menu and order API operations
│   │   └── apiGeocoding.js          # Reverse-geocoding operation
│   ├── ui/
│   │   ├── AppLayout.jsx            # Shared page layout and loading state
│   │   ├── Button.jsx               # Shared button and link styles
│   │   ├── Error.jsx                # Route error UI
│   │   ├── Header.jsx               # Application header
│   │   ├── Home.jsx                 # Welcome screen
│   │   ├── LinkButton.jsx           # Shared navigation link
│   │   └── Loader.jsx               # Route loading indicator
│   ├── utils/
│   │   └── helpers.js               # Currency, date, and delivery helpers
│   ├── App.jsx                      # Route and router configuration
│   ├── index.css                    # Tailwind setup and shared loader styles
│   ├── main.jsx                     # React entry point and Redux provider
│   └── store.js                     # Redux Toolkit store
├── index.html
├── postcss.config.js
├── prettier.config.js
├── tailwind.config.js
├── vite.config.js
├── package.json
└── package-lock.json
```

## Prerequisites

- Node.js 18 or newer is recommended
- npm
- Internet access for the remote APIs and Google Fonts
- A browser that supports the Geolocation API when using address lookup

The project does not require a backend or database to run locally.

## Installation and Setup

1. Clone the repository:

   ```bash
   git clone <repository-url>
   cd fast-react-pizza
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

   The repository includes `package-lock.json`, so `npm ci` can also be used for a clean, reproducible install:

   ```bash
   npm ci
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open the local URL printed by Vite, normally:

   ```text
   http://localhost:5173
   ```

## Environment Variables

This project currently does not read any environment variables.

The API endpoints are hardcoded in the source:

- `src/services/apiRestaurant.js` — pizza API base URL
- `src/services/apiGeocoding.js` — reverse-geocoding endpoint

No `.env` file or secret is required. If these integrations are later made configurable, the values may be supplied through Vite variables such as `VITE_PIZZA_API_URL` and `VITE_GEOCODING_API_URL`, but no such variables are implemented now.

## Running the Project

### Development

```bash
npm run dev
```

### Production Build

```bash
npm run build
```

The generated static site is written to `dist/`.

### Preview the Production Build

```bash
npm run preview
```

### Lint

```bash
npm run lint
```

## Application Architecture and Workflow

### Routing

React Router DOM uses a browser-based router configured in `src/App.jsx`. `AppLayout` provides the persistent header, page outlet, cart overview, and route loader display.

| Route | Purpose |
| --- | --- |
| `/` | Customer name entry |
| `/menu` | Menu loaded through a route loader |
| `/cart` | Cart review and quantity management |
| `/order/new` | Order creation form and submission action |
| `/order/:id` | Order lookup, status, and optional priority upgrade |

### State Management

Redux Toolkit stores two slices:

- `user`
  - Customer name
  - Geolocation position
  - Reverse-geocoded address
  - Address lookup status and error
- `cart`
  - Cart items
  - Derived quantity and price through selector functions

Redux state is currently kept in memory only. A page refresh resets the name and cart.

### Menu and Cart Flow

1. React Router calls `menuLoader` and requests `GET /menu`.
2. The menu is rendered with each pizza's availability and ingredients.
3. Adding a pizza dispatches `addItem` to the Redux cart slice.
4. Quantity controls update item quantities and line totals.
5. `CartOverview` derives the total quantity and price from the cart.
6. The user proceeds to the order form when the cart contains an item.

### Order Flow

1. The order form reads the cart, customer name, and geolocation state.
2. The browser location button dispatches `fetchAddress`.
3. The geolocation API supplies coordinates, and BigDataCloud converts them to an address string.
4. React Router submits the form to the `createOrderAction`.
5. The action validates the phone number and sends the order to `POST /order`.
6. The cart is cleared and the browser redirects to `/order/<id>`.

## API Integration

The application is connected to a public REST API. No API key or authentication header is used.

### Restaurant API

Base URL:

```text
https://react-fast-pizza-api.jonas.io/api
```

| Operation | Method | Endpoint | Implementation |
| --- | --- | --- | --- |
| Fetch menu | `GET` | `/menu` | `getMenu()` |
| Fetch order | `GET` | `/order/:id` | `getOrder(id)` |
| Create order | `POST` | `/order` | `createOrder(newOrder)` |
| Upgrade order priority | `PATCH` | `/order/:id` | `updateOrder(id, updateObj)` |

Example order payload assembled by the order form:

```json
{
  "customer": "Customer name",
  "phone": "+123456789",
  "address": "Locality, City PostalCode, Country",
  "priority": true,
  "position": "51.5074, -0.1278",
  "cart": [
    {
      "pizzaId": 1,
      "name": "Margherita",
      "quantity": 2,
      "unitPrice": 12,
      "totalPrice": 24
    }
  ]
}
```

The order page uses `useFetcher` to request `/menu` again so it can display ingredient lists for the pizzas contained in an existing order.

### Reverse Geocoding

The optional address lookup uses:

```text
https://api.bigdatacloud.net/data/reverse-geocode-client
```

It sends `latitude` and `longitude` query parameters. If browser location permission or the geocoding request fails, the application reports an address lookup error and leaves the address field available for manual entry.

## Authentication and Authorization

This application does not implement authentication or authorization.

It stores only a user-entered display name in Redux. This name is used to personalize the interface and is not a login identity. There are no accounts, passwords, sessions, protected routes, or role-based permissions.

Order and menu routes are public. Existing orders are accessible when their ID is known.

## Deployment

The project produces a standard Vite static build:

```bash
npm run build
```

Deploy the contents of `dist/` to any static host that supports a client-side application, such as Netlify, Vercel, Cloudflare Pages, GitHub Pages with a configured base path, or an object-storage/static-web-server setup.

Because React Router uses browser history URLs, the host must rewrite unknown routes back to `index.html`. For example, `/order/123` must serve the application shell and let React Router handle the route.

Before deploying to a different subdirectory or domain, verify Vite's `base` setting and the host's SPA rewrite configuration.

## Future Improvements

Potential enhancements include:

- Persist cart and customer name in `localStorage`
- Replace or configure hardcoded API endpoints through environment variables
- Add loading and retry states for individual API operations
- Add stronger address and checkout validation
- Add automated unit and end-to-end tests
- Add real authentication and order ownership
- Improve privacy so users cannot list or retrieve unrelated orders
- Add payment integration and confirmation workflows
- Add delivery tracking refresh and cancellation options
- Improve accessibility, especially keyboard and screen-reader behavior
