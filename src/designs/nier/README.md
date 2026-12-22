# Nier Transportation's booking page (Classic)

The Classic design's `/book` is Nier Transportation's booking page: its
photo intro and its booking tool, copied from the nier-final repo
(`src/components/BookingPage`), with Nier's button (`NierButton`) and Nier's
site styles kept inside `NierTheme.module.css` (`.theme`), so it looks the
same as niertransportation.com/book.

What changed from Nier's copy:

- The company name in the intro comes from the demo (Company Settings).
- Phone links use the demo's phone (`SITE.phone`), not Nier's.
- The map opens on the demo's market, and addresses use the site's Places
  autocomplete and Maps loader (as the rest of this site does).
- Paths point at this folder.

Rosé keeps its own booking page (`src/designs/rose`).
