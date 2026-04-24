import { authRouter } from "./auth-router";
import { artistRouter } from "./artist-router";
import { concertRouter } from "./concert-router";
import { tripRouter } from "./trip-router";
import { scraperRouter } from "./scraper-router";
import { spotifyRouter, radiusRouter } from "./spotify-router";
import { createRouter, publicQuery } from "./middleware";

export const appRouter = createRouter({
  ping: publicQuery.query(() => ({ ok: true, ts: Date.now() })),
  auth: authRouter,
  artist: artistRouter,
  concert: concertRouter,
  trip: tripRouter,
  scraper: scraperRouter,
  spotify: spotifyRouter,
  radius: radiusRouter,
});

export type AppRouter = typeof appRouter;
