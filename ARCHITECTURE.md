# port-folio

## How it works

The contact page delegates writes to the contact service. Firebase initializes lazily. Configure the public app values and restrictive Firestore rules before accepting real messages.

Start with [src/services/contacts.js](src/services/contacts.js).

## Build and verify

Use Node 24. Run these commands from the repository root.

```sh
npm ci --ignore-scripts
npm run build
```

The web output is in `dist/`. Test an empty configuration and a contact submission against a test project.

The root amplify.yml builds the web client only. It does not create a backend, a database or a proxy. Keep local .env files out of Git.
