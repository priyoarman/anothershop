# AnotherShop

An online storefront with an AI shopping assistant and Stripe test checkout, built with React and Vite.

**Live Demo:** https://anothershop.vercel.app/

https://github.com/user-attachments/assets/47be5042-af44-4d91-aa74-fb5630e686db

## What it does

- **Browse the catalog.** 204 products (from FakeStoreAPI and DummyJSON) on a paginated grid, with search and a category filter. Each product has its own details page.
- **Shopping cart.** Add, remove and change quantities. The cart is saved in the browser's `localStorage`, so it is still there after a reload.
- **Checkout with Stripe.** Checkout opens a Stripe-hosted payment page and charges in euros (EUR). The server looks up each product's price in its own catalog, so prices sent by the browser are never trusted. Stripe's test card works: `4242 4242 4242 4242`, any future expiry date and any CVC.
- **AI shopping assistant.** A chat widget, also available full-screen at `/chat`, answers questions about products, orders, shipping and returns. It uses retrieval-augmented generation (RAG): for each question, the server picks the best-matching entries from a product catalog PDF and passes them to the model, so answers come from real catalog data. Recommended products show up in the chat as clickable cards. Replies stream in as they are generated.
- **Account page.** Stores the shopper's name, email and address in the browser. There are no server-side user accounts. The saved email is filled in on the Stripe checkout page.
- **Light and dark theme**, with a layout that works on phones.

## Tech stack

| Area      | Used                                                                     |
| --------- | ------------------------------------------------------------------------ |
| Frontend  | React 19, React Router 7, Tailwind CSS 4, Vite 6                         |
| AI        | Vercel AI SDK; Groq (`openai/gpt-oss-120b`) by default, Google Gemini as an option |
| Payments  | Stripe Checkout                                                          |
| Backend   | Vercel serverless functions in `api/`, and a small Node server in `server/` for local development |

## Project structure

```
src/                 React app (pages, components, cart context)
api/                 Vercel serverless functions
  chat.js              AI assistant endpoint (streams replies)
  create-checkout-session.js   Creates the Stripe Checkout session
server/index.js      Local Node server that serves both endpoints in development
lib/
  products.js          Product catalog shared by the storefront and the checkout
  checkoutCatalog.js   Server-side price lookup for checkout
  productCatalogRag.js Reads the catalog PDF and finds entries that match a question
public/
  product_data_catalog.pdf   Source document for the assistant's answers
```

## Running locally

Requires Node.js 18 or newer.

1. Install dependencies:

   ```bash
   npm install
   ```

2. Copy `.env.example` to `.env` and fill in your keys:

   ```bash
   # AI assistant: Groq (free key at https://console.groq.com/keys)
   AI_PROVIDER=groq
   GROQ_API_KEY=your-groq-key

   # Or Google Gemini instead
   # AI_PROVIDER=gemini
   # GOOGLE_GENERATIVE_AI_API_KEY=your-gemini-key
   # GEMINI_MODEL=gemini-2.0-flash-lite

   # Checkout: use a Stripe test key (sk_test_...)
   STRIPE_SECRET_KEY=sk_test_...

   # Port for the local API server
   PORT=3002
   ```

   Optional: `GROQ_MODEL` changes the Groq model, and `CLIENT_URL` sets where Stripe returns after checkout (default `http://localhost:5173`). Live Stripe keys are refused unless you set `STRIPE_ALLOW_LIVE_PAYMENTS=true`.

3. Start the app and the API server together:

   ```bash
   npm run dev
   ```

   The storefront runs at http://localhost:5173 and the API at http://localhost:3002.

### Scripts

| Command              | What it does                                  |
| -------------------- | --------------------------------------------- |
| `npm run dev`        | Starts the Vite app and the API server together |
| `npm run dev:client` | Starts only the Vite app                      |
| `npm run dev:server` | Starts only the API server                    |
| `npm run build`      | Builds the app into `dist/`                   |
| `npm run preview`    | Serves the built app                          |
| `npm run lint`       | Runs ESLint                                   |

## Deploying

The project is set up for Vercel: the files in `api/` deploy as serverless functions, and `vercel.json` sends every other route to the React app. Add the same environment variables from your `.env` in the Vercel project settings.

## Author

Built by [Arman Hossain](https://github.com/priyoarman).
