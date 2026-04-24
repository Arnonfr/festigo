import { z } from "zod";
import { createRouter, publicQuery } from "./middleware";
import { getDb } from "./queries/connection";
import { artists } from "@db/schema";
import { like } from "drizzle-orm";

export const artistRouter = createRouter({
  list: publicQuery.query(async () => {
    const db = getDb();
    return db.select().from(artists).orderBy(artists.popularity);
  }),

  search: publicQuery
    .input(z.object({ query: z.string().min(1) }))
    .query(async ({ input }) => {
      const db = getDb();
      return db
        .select()
        .from(artists)
        .where(like(artists.name, `%${input.query}%`))
        .limit(20);
    }),
});
