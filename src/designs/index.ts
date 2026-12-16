// The site's designs. Every demo has one, picked when it's made in the
// F&F admin (fnf_27 has the same list). Booking, the admin, driver and
// rider screens, and the data are the same in every design; a design
// changes how the public pages look.
//
// Classic is the original design (globals.css). Rosé has its own fonts and
// colors (designs/rose/rose.css, applied only on <html data-design="rose">)
// and its own home hero so far; the rest of its pages come next.

export const DESIGNS = [
  { id: "classic", label: "Classic" },
  { id: "rose", label: "Rosé" },
] as const;

export type DesignId = (typeof DESIGNS)[number]["id"];

/** A known design id, or Classic for anything else. */
export function designById(id: string | null | undefined): DesignId {
  const found = DESIGNS.find((d) => d.id === id?.trim().toLowerCase());
  return found ? found.id : "classic";
}
