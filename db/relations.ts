import { relations } from "drizzle-orm";
import { users, artists, userArtists, concerts, trips, tripConcerts } from "./schema";

export const usersRelations = relations(users, ({ many }) => ({
  artists: many(userArtists),
  trips: many(trips),
}));

export const artistsRelations = relations(artists, ({ many }) => ({
  userArtists: many(userArtists),
  concerts: many(concerts),
}));

export const userArtistsRelations = relations(userArtists, ({ one }) => ({
  user: one(users, { fields: [userArtists.userId], references: [users.id] }),
  artist: one(artists, { fields: [userArtists.artistId], references: [artists.id] }),
}));

export const concertsRelations = relations(concerts, ({ one }) => ({
  artist: one(artists, { fields: [concerts.artistId], references: [artists.id] }),
}));

export const tripsRelations = relations(trips, ({ one, many }) => ({
  user: one(users, { fields: [trips.userId], references: [users.id] }),
  concerts: many(tripConcerts),
}));

export const tripConcertsRelations = relations(tripConcerts, ({ one }) => ({
  trip: one(trips, { fields: [tripConcerts.tripId], references: [trips.id] }),
  concert: one(concerts, { fields: [tripConcerts.concertId], references: [concerts.id] }),
}));
