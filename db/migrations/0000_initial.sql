CREATE TABLE `users` (
	`id` serial AUTO_INCREMENT NOT NULL,
	`unionId` varchar(255) NOT NULL,
	`name` varchar(255),
	`email` varchar(320),
	`avatar` text,
	`role` enum('user','admin') NOT NULL DEFAULT 'user',
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()),
	`lastSignInAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `users_id` PRIMARY KEY(`id`),
	CONSTRAINT `users_unionId_unique` UNIQUE(`unionId`)
);

CREATE TABLE `artists` (
	`id` serial AUTO_INCREMENT NOT NULL,
	`name` varchar(255) NOT NULL,
	`spotifyId` varchar(255),
	`imageUrl` text,
	`genre` varchar(255),
	`popularity` bigint DEFAULT 0,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `artists_id` PRIMARY KEY(`id`)
);

CREATE TABLE `user_artists` (
	`id` serial AUTO_INCREMENT NOT NULL,
	`userId` bigint unsigned NOT NULL,
	`artistId` bigint unsigned NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `user_artists_id` PRIMARY KEY(`id`)
);

CREATE TABLE `concerts` (
	`id` serial AUTO_INCREMENT NOT NULL,
	`artistId` bigint unsigned NOT NULL,
	`venue` varchar(255) NOT NULL,
	`city` varchar(255) NOT NULL,
	`country` varchar(255) NOT NULL,
	`date` varchar(50) NOT NULL,
	`time` varchar(50),
	`ticketUrl` text,
	`lat` decimal(10,6),
	`lng` decimal(10,6),
	`imageUrl` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `concerts_id` PRIMARY KEY(`id`)
);

CREATE TABLE `trips` (
	`id` serial AUTO_INCREMENT NOT NULL,
	`userId` bigint unsigned NOT NULL,
	`destination` varchar(255) NOT NULL,
	`country` varchar(255),
	`startDate` varchar(50) NOT NULL,
	`endDate` varchar(50) NOT NULL,
	`itinerary` json,
	`estimatedCost` bigint DEFAULT 0,
	`status` enum('draft','saved','booked') NOT NULL DEFAULT 'draft',
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `trips_id` PRIMARY KEY(`id`)
);

CREATE TABLE `trip_concerts` (
	`id` serial AUTO_INCREMENT NOT NULL,
	`tripId` bigint unsigned NOT NULL,
	`concertId` bigint unsigned NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `trip_concerts_id` PRIMARY KEY(`id`)
);
