import Nav from "@/components/shared/Nav/Nav";
import RoseNav from "@/designs/rose/RoseNav/RoseNav";
import { getDesign } from "@/lib/design";

/** The nav for a page with a light top and no hero of its own (a blog
 *  post): dark text in Classic, the solid bar in Rosé. */
export default async function PageNav() {
  return (await getDesign()) === "rose" ? (
    <RoseNav solid />
  ) : (
    <Nav variant='dark' />
  );
}
