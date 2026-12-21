-- PROPOSED ONLY: requires a separately reviewed migration controller and policy.
-- No runtime DDL. An attestation records the owner's assertion, not independent proof.
CREATE TABLE `body_cinema_creator_attestations` (
  `creator_id` int NOT NULL,
  `method` varchar(32) NOT NULL,
  `status` varchar(16) NOT NULL,
  `updated_by` int NOT NULL,
  `created_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updated_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3) ON UPDATE CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`creator_id`),
  CONSTRAINT `bc_attestation_creator_fk` FOREIGN KEY (`creator_id`) REFERENCES `users` (`id`) ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE `body_cinema_attestation_events` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `event_type` varchar(32) NOT NULL,
  `actor_id` int DEFAULT NULL,
  `creator_id` int DEFAULT NULL,
  `source_asset_id` varchar(191) DEFAULT NULL,
  `reason` varchar(48) DEFAULT NULL,
  `created_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  PRIMARY KEY (`id`),
  KEY `bc_attestation_event_creator_idx` (`creator_id`, `id`),
  KEY `bc_attestation_event_type_idx` (`event_type`, `id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
