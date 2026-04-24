import { z } from "zod";
import { createRouter, publicQuery } from "./middleware";
import { getDb } from "./queries/connection";
import { artists, concerts } from "@db/schema";
import { eq } from "drizzle-orm";
import { runScraper } from "./services/concert-scraper";

export const spotifyRouter = createRouter({
  // Connect with access token (sent from client after PKCE flow)
  connect: publicQuery
    .input(z.object({ accessToken: z.string() }))
    .mutation(async ({ input }) => {
      // Fetch top artists with user's access token
      const topRes = await fetch(
        "https://api.spotify.com/v1/me/top/artists?limit=50&time_range=medium_term",
        { headers: { Authorization: `Bearer ${input.accessToken}` } }
      );

      if (!topRes.ok) {
        throw new Error("Failed to fetch Spotify top artists");
      }

      const topData = await topRes.json() as any;
      const spotifyArtists = topData.items || [];

      const db = getDb();
      const dbArtists = await db.select().from(artists);
      const dbNames = new Map(dbArtists.map((a) => [a.name.toLowerCase(), a.id]));

      const matched: Array<{ id: number; name: string; genre: string | null; imageUrl: string | null }> = [];
      const newlyInserted: Array<{ id: number; name: string; genre: string | null; imageUrl: string | null }> = [];

      for (const sa of spotifyArtists) {
        const name = sa.name as string;
        const lowerName = name.toLowerCase();
        const dbId = dbNames.get(lowerName);

        if (dbId) {
          matched.push({
            id: dbId,
            name,
            genre: sa.genres?.[0] || null,
            imageUrl: sa.images?.[0]?.url || null,
          });
        } else {
          // Insert new artist into DB
          try {
            const [inserted] = await db.insert(artists).values({
              name,
              spotifyId: sa.id as string,
              genre: sa.genres?.[0] || null,
              popularity: sa.popularity || null,
              imageUrl: sa.images?.[0]?.url || null,
            });
            const newId = (inserted as any).insertId;
            newlyInserted.push({ id: newId, name, genre: sa.genres?.[0] || null, imageUrl: sa.images?.[0]?.url || null });
          } catch {
            // Artist might already exist from concurrent insert — skip
          }
        }
      }

      // Scrape concerts for newly inserted artists in background
      if (newlyInserted.length > 0) {
        const names = newlyInserted.map((a) => a.name);
        runScraper({ artistsToScrape: names, demoMode: false }).catch(() => {});
      }

      const allArtists = [...matched, ...newlyInserted];
      return { matched: allArtists, newlyInserted, totalFetched: spotifyArtists.length };
    }),
});

// Radius search router — find concerts near a lat/lng point
export const radiusRouter = createRouter({
  findNearby: publicQuery
    .input(
      z.object({
        lat: z.number(),
        lng: z.number(),
        radiusKm: z.number().default(500),
      })
    )
    .mutation(async ({ input }) => {
      const db = getDb();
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
        .innerJoin(artists, eq(concerts.artistId, artists.id));

      // Haversine formula for distance
      const R = 6371;
      const toRad = (deg: number) => (deg * Math.PI) / 180;

      const nearby = allConcerts
        .map((c) => {
          const dLat = toRad(parseFloat(c.lat || "0") - input.lat);
          const dLng = toRad(parseFloat(c.lng || "0") - input.lng);
          const a =
            Math.sin(dLat / 2) * Math.sin(dLat / 2) +
            Math.cos(toRad(input.lat)) * Math.cos(toRad(parseFloat(c.lat || "0"))) *
              Math.sin(dLng / 2) * Math.sin(dLng / 2);
          const distance = R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
          return { ...c, distance };
        })
        .filter((c) => c.distance <= input.radiusKm)
        .sort((a, b) => a.distance - b.distance);

      // Group by city
      const cityGroups = new Map<string, typeof nearby>();
      for (const concert of nearby) {
        if (!cityGroups.has(concert.city)) cityGroups.set(concert.city, []);
        cityGroups.get(concert.city)!.push(concert);
      }

      // Find concentrations
      const concentrations = [];
      for (const [city, cityConcerts] of cityGroups) {
        cityConcerts.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
        for (let i = 0; i < cityConcerts.length; i++) {
          const window = [cityConcerts[i]];
          const start = new Date(cityConcerts[i].date);
          for (let j = i + 1; j < cityConcerts.length; j++) {
            const end = new Date(cityConcerts[j].date);
            if ((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24) <= 14) {
              window.push(cityConcerts[j]);
            }
          }
          const unique = [...new Set(window.map((w) => w.artistName))];
          if (unique.length >= 2) {
            concentrations.push({
              city,
              country: window[0].country,
              concerts: window,
              artistCount: unique.length,
              avgDistance: window.reduce((s, w) => s + w.distance, 0) / window.length,
            });
            break;
          }
        }
      }

      return {
        nearbyConcerts: nearby.slice(0, 100),
        concentrations: concentrations.sort((a, b) => b.artistCount - a.artistCount),
        totalNearby: nearby.length,
        uniqueCities: cityGroups.size,
      };
    }),
});
