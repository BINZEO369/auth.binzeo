# Home page redesign outcomes

- Upgrade the Home page into a pure liquid-glass / neo-futurist visual system while preserving the existing authentication-aware CTA behavior.
- Add a responsive CSS-only 3D technology object in the hero with orbital rings, nodes, depth, and ambient movement.
- Keep the black-and-white BINZEO foundation with restrained ice-cyan and violet refractions, frosted surfaces, light-sweep edges, and reduced-motion safeguards.
- Validate the redesign with ESLint and the existing production build, then publish the change through GitHub/Vercel.


## URL structure update outcomes

- [ ] Implement every URL in the uploaded BINZEO website list, keeping existing valid pages and adding working placeholder pages for missing static routes and the listed `[slug]` detail patterns; do not add database tables or connect data yet.
- [ ] Correct legacy URL paths with canonical redirects while keeping the requested About, Story, product, service, discover, company, support, developer, business, legal, and system URLs resolvable.
- [ ] Keep all `/account/*` pages behind the existing authenticated account layout; make `/login` resolve to the current sign-in page and make `/logout` use an explicit POST-based central sign-out action.
- [ ] Synchronize Header/Footer links, page metadata, HTML/XML sitemaps, robots rules, `public/manus-routes.json`, `/manifest.json`, `/security.txt`, `/404`, and `/500` with the route map.
- [ ] Run lint, TypeScript, production build, and HTTP route checks; commit and push the URL update to the existing Auth repository without deploying unless separately requested.
