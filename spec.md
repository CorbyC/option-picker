# Option Picker

A public page that picks unique random numbers from 1 through a chosen **option count**.

This spec is ready to implement. Domain language lives in `GLOSSARY.md`.

## Product

The page has two inputs and one action: **Option count**, **Pick count**, and **Pick**.

**Option count** comes first. **Pick count** comes second.

Example: 12 and 5 picks 5 distinct numbers from 1 through 12 inclusive.

The page is free and public. It is plain HTML, CSS, and JavaScript. There is no framework and no backend.

## Inputs

Both inputs are whole numbers.

- **Option count** is 1 through 100.
- **Pick count** is 1 through the current **option count**.

Reject anything else with a short clear message. On a rejected **pick**, do not show a stale **result** as if it were new.

## Pick rules

A **pick** draws **pick count** distinct numbers from 1 through **option count** inclusive.

- Numbers in one **result** are unique.
- Each **pick** is independent of earlier **picks**. A later **result** may match an earlier **result**.
- Show the picked numbers sorted low to high.

Before the first valid **pick**, the **result** area is empty.

## Page

Title, in the heading and the browser tab: **Option Picker**.

The page is designed for phone use first.

- **Option count** is the first input.
- **Pick count** is the second input.
- One clear **Pick** control starts a **pick**.
- After a valid **pick**, show the sorted numbers.
- A rejected **pick** shows a short message and clears any previous **result**.
- There is no copy control, saved history, help control, or disclaimer.

## Hosting

Use a new Firebase project, separate from `shallow-sea-tiles`.

- Display name: **Option Picker**
- Project ID: `option-picker`
- Public URL: `https://option-picker.web.app`

If `option-picker` is taken when the project is created, use the nearest free ID and record the real URL.

The site is static HTML, CSS, and JavaScript on Firebase Hosting. No framework and no backend.

Custom domain is out of scope.

## Public repo

Public GitHub repo: `https://github.com/CorbyC/option-picker`.

The public repo contains:

- the site source
- `GLOSSARY.md`
- this spec
- a README
- Firebase Hosting config

Planning notes stay out of the public repo.

## Out of scope

- Custom domain
- Accounts, analytics, and saved history
- A copy-to-clipboard control
- A framework or backend

## Done when

- The public repo exists at `https://github.com/CorbyC/option-picker`.
- The page is live at `https://option-picker.web.app`, or at the fallback URL if that project ID was taken.
- Option count 12 and pick count 5 produce 5 unique numbers from 1 through 12, sorted low to high.
- Invalid inputs show a short clear message and do not show a stale **result** as if it were new.
- A second **pick** is independent of the first.
- Phone layout is usable.
