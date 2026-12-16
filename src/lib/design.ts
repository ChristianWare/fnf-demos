// The design this site shows (see src/designs). A demo has its own, picked
// when it was made; the main site uses the DEMO_DESIGN env var (Classic
// when it's not set).

import { cache } from "react";
import { designById, type DesignId } from "@/designs";
import { getDemoContext } from "@/lib/platform/context";

export const getDesign = cache(async (): Promise<DesignId> => {
  const ctx = await getDemoContext();
  return designById(
    ctx.kind === "demo" ? ctx.demo.design : process.env.DEMO_DESIGN,
  );
});
