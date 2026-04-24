import { z } from "zod";
import { createRouter, publicQuery } from "./middleware";
import { runScraper, getScraperStatus } from "./services/concert-scraper";

export const scraperRouter = createRouter({
  run: publicQuery
    .input(
      z.object({
        ticketmasterApiKey: z.string().optional(),
        demoMode: z.boolean().default(false),
        artistsToScrape: z.array(z.string()).optional(),
      })
    )
    .mutation(async ({ input }) => {
      const result = await runScraper({
        ticketmasterApiKey: input.ticketmasterApiKey,
        demoMode: input.demoMode,
        artistsToScrape: input.artistsToScrape,
      });
      return result;
    }),

  status: publicQuery.query(async () => {
    return getScraperStatus();
  }),
});
