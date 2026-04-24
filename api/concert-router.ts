import { z } from "zod";
import { createRouter, publicQuery } from "./middleware";
import { getDb } from "./queries/connection";
import { concerts, artists } from "@db/schema";
import { eq, inArray } from "drizzle-orm";

export const concertRouter = createRouter({
  listByArtist: publicQuery
    .input(z.object({ artistId: z.number() }))
    .query(async ({ input }) => {
      const db = getDb();
      return db
        .select({
          id: concerts.id,
          venue: concerts.venue,
          city: concerts.city,
          country: concerts.country,
          date: concerts.date,
          time: concerts.time,
          ticketUrl: concerts.ticketUrl,
          lat: concerts.lat,
          lng: concerts.lng,
          artistName: artists.name,
          artistImage: artists.imageUrl,
        })
        .from(concerts)
        .innerJoin(artists, eq(concerts.artistId, artists.id))
        .where(eq(concerts.artistId, input.artistId))
        .orderBy(concerts.date);
    }),

  listByArtists: publicQuery
    .input(z.object({ artistIds: z.array(z.number()) }))
    .query(async ({ input }) => {
      const db = getDb();
      if (input.artistIds.length === 0) return [];
      return db
        .select({
          id: concerts.id,
          venue: concerts.venue,
          city: concerts.city,
          country: concerts.country,
          date: concerts.date,
          time: concerts.time,
          ticketUrl: concerts.ticketUrl,
          lat: concerts.lat,
          lng: concerts.lng,
          artistId: artists.id,
          artistName: artists.name,
          artistImage: artists.imageUrl,
        })
        .from(concerts)
        .innerJoin(artists, eq(concerts.artistId, artists.id))
        .where(inArray(concerts.artistId, input.artistIds))
        .orderBy(concerts.date);
    }),

  findConcentrations: publicQuery
    .input(z.object({ artistIds: z.array(z.number()) }))
    .query(async ({ input }) => {
      const db = getDb();
      if (input.artistIds.length === 0) return [];

      const allConcerts = await db
        .select({
          id: concerts.id,
          venue: concerts.venue,
          city: concerts.city,
          country: concerts.country,
          date: concerts.date,
          time: concerts.time,
          ticketUrl: concerts.ticketUrl,
          lat: concerts.lat,
          lng: concerts.lng,
          artistId: artists.id,
          artistName: artists.name,
          artistImage: artists.imageUrl,
        })
        .from(concerts)
        .innerJoin(artists, eq(concerts.artistId, artists.id))
        .where(inArray(concerts.artistId, input.artistIds))
        .orderBy(concerts.date);

      const cityGroups = new Map<string, typeof allConcerts>();
      for (const concert of allConcerts) {
        const key = concert.city;
        if (!cityGroups.has(key)) {
          cityGroups.set(key, []);
        }
        cityGroups.get(key)!.push(concert);
      }

      interface Concentration {
        city: string;
        country: string;
        startDate: string;
        endDate: string;
        artistCount: number;
        concerts: typeof allConcerts;
        uniqueArtists: string[];
        totalPriceEstimate: number;
      }

      const concentrations: Concentration[] = [];

      for (const [city, cityConcerts] of cityGroups) {
        cityConcerts.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

        for (let i = 0; i < cityConcerts.length; i++) {
          const window: typeof allConcerts = [cityConcerts[i]];
          const startDate = new Date(cityConcerts[i].date);

          for (let j = i + 1; j < cityConcerts.length; j++) {
            const endDate = new Date(cityConcerts[j].date);
            const diffDays = (endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24);
            if (diffDays <= 14) {
              window.push(cityConcerts[j]);
            }
          }

          const uniqueArtistsInWindow = [...new Set(window.map(c => c.artistName))];
          if (uniqueArtistsInWindow.length >= 2) {
            const dates = window.map(c => new Date(c.date));
            const minDate = new Date(Math.min(...dates.map(d => d.getTime())));
            const maxDate = new Date(Math.max(...dates.map(d => d.getTime())));

            concentrations.push({
              city,
              country: window[0].country,
              startDate: minDate.toISOString().split('T')[0],
              endDate: maxDate.toISOString().split('T')[0],
              artistCount: uniqueArtistsInWindow.length,
              concerts: window,
              uniqueArtists: uniqueArtistsInWindow,
              totalPriceEstimate: uniqueArtistsInWindow.length * 120 + 800,
            });
            break;
          }
        }
      }

      const bestByCity = new Map<string, Concentration>();
      for (const c of concentrations) {
        const existing = bestByCity.get(c.city);
        if (!existing || c.artistCount > existing.artistCount) {
          bestByCity.set(c.city, c);
        }
      }

      return Array.from(bestByCity.values()).sort((a, b) => b.artistCount - a.artistCount);
    }),
});
