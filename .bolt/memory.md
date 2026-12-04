# Project memory

## Product intent & audience

- Bilingual (Arabic/English) choir website.
- Sections: events, members (stage view), repertoire, photo gallery, join form.
- Audience: choir members and visitors; join form suggests recruitment goal.

## Brand personality & voice

- Not yet inferred; likely community/performance-oriented given choir focus.

## Visual design & UX direction

- Stage view for member presentation implies visual/performance-flavored layout.
- Bilingual support (AR/EN) implies RTL/LTR awareness should be preserved in layout and typography.

## Decisions, constraints & rationale

- Project restored from uploaded archive; nested `project/` folder was flattened to repo root so the app runs correctly.
- Missing `package.json` error resolved; dependencies installed.
- Typecheck and production build both pass — codebase is healthy baseline.

## Open questions & assumptions

- No `.bolt/prompt` instructions present yet.
- Hosting/deployment target unknown.
- Content source for events/repertoire/gallery (hardcoded vs. CMS/API) not yet determined.
- Default language and switching behavior (default AR vs. EN) not yet confirmed.