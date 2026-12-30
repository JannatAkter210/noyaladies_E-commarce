# Client starter (React + Vite + Tailwind)

## Chalano
1. Age server chalu korun
2. `npm install`
3. `.env.example` copy kore `.env` banan
4. `npm run dev` -> http://localhost:5173

## Kon folder e ki
- `config/app.js`  project er nam, sidebar menu
- `features/`      protita feature alada (auth, users, dashboard)
- `components/`    Navbar, Sidebar, ui/ (Button, Input, Card, Loader)
- `layouts/`, `routes/` (router + guards), `api/axios.js`

## Porar order
main.jsx -> routes/router.jsx -> routes/guards.jsx -> features/auth/AuthContext.jsx -> api/axios.js

## Notun feature (e.g. products)
1. `features/products/productService.js` (api.get/post/patch/delete)
2. `features/products/pages/...`
3. `routes/router.jsx` e route, `config/app.js` e menu
