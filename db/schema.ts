import {
  mysqlTable,
  mysqlEnum,
  serial,
  varchar,
  text,
  timestamp,
  json,
  decimal,
  bigint,
} from "drizzle-orm/mysql-core";

export const users = mysqlTable("users", {
  id: serial("id").primaryKey(),
  unionId: varchar("unionId", { length: 255 }).notNull().unique(),
  name: varchar("name", { length: 255 }),
  email: varchar("email", { length: 320 }),
  avatar: text("avatar"),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt")
    .defaultNow()
    .notNull()
    .$onUpdate(() => new Date()),
  lastSignInAt: timestamp("lastSignInAt").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

export const artists = mysqlTable("artists", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  spotifyId: varchar("spotifyId", { length: 255 }),
  imageUrl: text("imageUrl"),
  genre: varchar("genre", { length: 255 }),
  popularity: bigint("popularity", { mode: "number" }).default(0),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type Artist = typeof artists.$inferSelect;
export type InsertArtist = typeof artists.$inferInsert;

export const userArtists = mysqlTable("user_artists", {
  id: serial("id").primaryKey(),
  userId: bigint("userId", { mode: "number", unsigned: true }).notNull(),
  artistId: bigint("artistId", { mode: "number", unsigned: true }).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type UserArtist = typeof userArtists.$inferSelect;

export const concerts = mysqlTable("concerts", {
  id: serial("id").primaryKey(),
  artistId: bigint("artistId", { mode: "number", unsigned: true }).notNull(),
  venue: varchar("venue", { length: 255 }).notNull(),
  city: varchar("city", { length: 255 }).notNull(),
  country: varchar("country", { length: 255 }).notNull(),
  date: varchar("date", { length: 50 }).notNull(),
  time: varchar("time", { length: 50 }),
  ticketUrl: text("ticketUrl"),
  lat: decimal("lat", { precision: 10, scale: 6 }),
  lng: decimal("lng", { precision: 10, scale: 6 }),
  imageUrl: text("imageUrl"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type Concert = typeof concerts.$inferSelect;
export type InsertConcert = typeof concerts.$inferInsert;

export const trips = mysqlTable("trips", {
  id: serial("id").primaryKey(),
  userId: bigint("userId", { mode: "number", unsigned: true }).notNull(),
  destination: varchar("destination", { length: 255 }).notNull(),
  country: varchar("country", { length: 255 }),
  startDate: varchar("startDate", { length: 50 }).notNull(),
  endDate: varchar("endDate", { length: 50 }).notNull(),
  itinerary: json("itinerary"),
  estimatedCost: bigint("estimatedCost", { mode: "number" }).default(0),
  status: mysqlEnum("status", ["draft", "saved", "booked"]).default("draft").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type Trip = typeof trips.$inferSelect;
export type InsertTrip = typeof trips.$inferInsert;

export const tripConcerts = mysqlTable("trip_concerts", {
  id: serial("id").primaryKey(),
  tripId: bigint("tripId", { mode: "number", unsigned: true }).notNull(),
  concertId: bigint("concertId", { mode: "number", unsigned: true }).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type TripConcert = typeof tripConcerts.$inferSelect;
