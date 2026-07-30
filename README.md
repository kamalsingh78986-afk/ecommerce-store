# John Doe Store — Angular Ecommerce App

A simple Angular ecommerce storefront built with standalone components.

## Features
- Header with store name, live search box, and cart button (with item count badge)
- Left sidebar with 5 categories: Electronics, Home, Garden, Clothes, Books
- Product grid with 15 products, each showing name, description, stock status, and price
- Click a category to filter products; search box filters by name/description/category
- Slide-out cart panel with add/remove items and running total

## Tech Stack
- Angular 18 (standalone components, no NgModules)
- TypeScript, CSS (no external UI library)

## Run Locally
```bash
npm install
npm start
```
Visit http://localhost:4200

## Build for Production
```bash
npm run build
```
Output goes to `dist/ecommerce-store/browser`.

## Deploy to Vercel
This repo includes a `vercel.json` already configured with:
- Build command: `npm run build`
- Output directory: `dist/ecommerce-store/browser`

Steps:
1. Push this project to a public GitHub repository.
2. Go to https://vercel.com and sign up / log in (you can use your GitHub account).
3. Click "Add New Project", import your GitHub repo.
4. Vercel will auto-detect the settings from `vercel.json`. Click Deploy.
5. Once deployed, copy the live URL Vercel gives you.

## Push to GitHub
```bash
git init
git add .
git commit -m "Initial commit: Angular ecommerce store"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo-name>.git
git push -u origin main
```
Make sure the repository visibility is set to **Public** when you create it on GitHub.
