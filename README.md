# Minecraft Drinks UK

Consumer website built with Next.js 14, TypeScript and Tailwind. Use npm ci and npm run dev to work locally. Run npm run build then npm start to serve the production build.

The shared layout contains navigation and footer links. Public routes are /, /products, /products/[slug], /about, /gallery, /faq, /contact, /stores and /trademarks. Legacy trade and quote URLs redirect to /contact. Product facts live in lib/products.ts. Keep nutrition and age notices consistent with the approved product labels.

The contact form opens an email draft addressed to team@urbanpouch.co.uk. The visitor must send it in their mail app. The previous /api/quote stub is not used by this form and does not deliver email.

Store data and the map components remain in lib/stores.ts and components/StoreLocator.tsx. See .env.example for the optional Google Maps key. Without a key the locator uses Leaflet.

Jersey 10 is served locally under the licence in public/fonts/Jersey10-OFL.txt. The existing metadata base and sitemap use urbanpouch.co.uk. Verify that domain and the contact address before release.
