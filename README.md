# Abhishek C N · Portfolio

A React and Vite portfolio with six case studies, an interactive SVG trefoil, and a contact page that works through LinkedIn without database credentials.

## Local setup

Use Node 24. Run `npm ci --ignore-scripts` followed by `npm run dev`. Run `npm run lint` and `npm run build` before publishing. Preview the generated site with `npm run preview`.

## Editing

- Edit `src/projects.js` to change case study data. Home shows the first three entries.
- Update the bio in `src/pages/About.jsx` and the introduction in `src/pages/Home.jsx`.
- The contact form loads only when all public Firebase app settings in `.env.example` are present. Configure Firestore access rules, submission limits and validation before enabling it. Never provide server credentials in Vite variables.
- Publish `dist/` at the domain root. The postbuild script generates directory indexes for the known routes. On hosting services without directory indexes, rewrite extensionless routes to /index.html.

The site links to source branches. The linked apps run separately.
