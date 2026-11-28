# Creative Portfolio

A responsive React + Vite portfolio with editable project and skills data, category filters, persistent light/dark themes, and a validated contact-form demo.

## Run locally

```sh
npm install
npm run dev
```

Create a production build with `npm run build` and check code with `npm run lint`.

## Personalize

- Update the name, contact details, and social links in `src/data.js`.
- Update verified profile, experience, education, skills, certification, seminar, and project details in `src/data.js`.
- Add project screenshots as `{ src, alt }` entries to `featuredProject.screenshots`; add actual repository and demo URLs to `featuredProject.github` and `featuredProject.demo`.
- The project preview uses a labeled placeholder until real screenshots are added.
- Update the page title and description in `index.html`.
- The contact form intentionally does not send or store messages. Connect a backend or email service before using it as a live form.
