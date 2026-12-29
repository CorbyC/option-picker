# Option Picker

Pick unique random numbers from 1 through a chosen option count.

Live site: not deployed yet. Intended URL: https://option-picker-1.web.app

## Use

Open the page on a phone or computer.

- Enter an **option count** from 1 through 100.
- Enter a **pick count** from 1 through that option count.
- Tap **Pick**.

Example: 12 and 5 picks 5 distinct numbers from 1 through 12. The numbers are shown sorted low to high. Each pick is independent, so a later result may match an earlier one.

## Repo

This repository contains the static site, `GLOSSARY.md`, and `spec.md`.

The site is plain HTML, CSS, and JavaScript. There is no framework and no backend.

## Hosting

Firebase Hosting project: `option-picker-1`.

```bash
firebase deploy --only hosting
```
