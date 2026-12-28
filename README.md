# Portfolio

The site at https://mohaedgom3a09p-art.github.io/ lists every project I have built, each with a live link, the source, a screenshot, and a note on what the project actually demonstrates.

- One page, Arabic first with an English toggle, `dir` switched properly in both directions.
- Static: no build step, no framework, no tracking.
- `projects.js` holds the copy for both languages, so adding a project is one object. The
  contact list at the bottom is the same idea: `CONTACT` entries with a real `href` render as
  links, entries with `href: null` render as a dashed empty slot, so a missing link shows as
  missing instead of being guessed.
- Design: warm paper and ink rather than cards, a Kufi display face for Arabic and a serif for
  English, mono labels, hairline rules, a numbered index with a preview plate on wide screens
  and an accordion on phones.

## Licence

MIT.
