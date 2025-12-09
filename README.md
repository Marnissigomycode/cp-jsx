# CP React App (JSX)

This small project demonstrates React components written using `.jsx` files, a shared `product.js` object, and assembly in `App.jsx` using `react-bootstrap`.

Run (PowerShell):

```powershell
cd c:\Users\user\cpreact
npm install
npm start
```

Files created:
- `src/index.jsx` — React entry (uses `createRoot`)
- `src/App.jsx` — root component assembling the card and greeting
- `src/product.js` — exported product JSON
- `src/components/*.jsx` — `Name.jsx`, `Price.jsx`, `Description.jsx`, `Image.jsx`
- `src/index.css` — local styles

To use your own name, edit the `firstName` constant in `src/App.jsx`.
