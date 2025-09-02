CREATE EXTENSION IF NOT EXISTS pg_trgm;  -- for fuzzy matching
CREATE EXTENSION IF NOT EXISTS pgcrypto; -- for gen_random_uuid()
CREATE EXTENSION IF NOT EXISTS citext;   -- for case-insensitive text

DROP TABLE IF EXISTS users CASCADE;
DROP TABLE IF EXISTS organisations CASCADE;

-- Organisations

CREATE TABLE organisations (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name        text NOT NULL,
  email       citext,
  phone       text, 
  address     text,
  created_at  timestamptz NOT NULL DEFAULT now()
);

-- Users (staff)

CREATE TABLE users (
  id            uuid PRIMARY KEY DEFAULT gen_random_uuid(), -- add organisations
  org_id        uuid REFERENCES organisations(id) ON DELETE CASCADE,
  email         citext UNIQUE NOT NULL, -- case-insensitive unique
  phone         text,                   -- stored as string +614...
  full_name     text,
  created_at    timestamptz NOT NULL DEFAULT now()
);

-- Events

DO $$ BEGIN
  CREATE TYPE event_status AS ENUM ('planning', 'active', 'completed', 'archived');
END $$;

DROP TABLE IF EXISTS events CASCADE;
CREATE TABLE events (
  id           uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title       text NOT NULL,
  org_id       uuid NOT NULL REFERENCES organisations(id) ON DELETE CASCADE,
  status       event_status NOT NULL DEFAULT 'planning',     -- planning|active|archived|cancelled
  starts_at    timestamptz,                                  -- event local times preferred
  ends_at      timestamptz,
  timezone     text DEFAULT 'Australia/Brisbane',   -- IANA tz, e.g. "Australia/Brisbane"
  venue_name   text,
  venue_address text,
  venue_info   text,                                        -- free-form (parking, notes, etc.)
  settings     text,                                        -- flags (kiosk_write_enabled, etc.)
  created_at   timestamptz NOT NULL DEFAULT now()
);


-- Guests

CREATE FUNCTION generate_claim_code()
RETURNS char(6)
LANGUAGE sql
AS $$
  -- Pick a random number between [0, 1) then multiply it to get range [0, 999999]
  SELECT lpad((floor(random() * 1000000))::text, 6, '0'); -- pad with leading zeros to ensure 6 digits
$$;

DO $$ BEGIN
  CREATE TYPE guest_status AS ENUM ('invited', 'accepted', 'declined', 'staff');
  CREATE TYPE guest_role AS ENUM ('admin', 'planner', 'guest');
END $$;

DROP TABLE IF EXISTS guests CASCADE;
CREATE TABLE guests (
  id             uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name           text NOT NULL,
  email          citext,
  event_id       uuid NOT NULL REFERENCES events(id) ON DELETE CASCADE,
  status         guest_status NOT NULL DEFAULT 'invited',
  role           guest_role NOT NULL DEFAULT 'guest',
  guest_count    integer NOT NULL DEFAULT 1,        -- if no +1 is specified, default to 1 guest
  tags           text[],
  constraints    text[],
  notes          text,
  claim_code     char(6) NOT NULL DEFAULT generate_claim_code(), -- 6 digit random code for kiosk/QR
  created_at     timestamp NOT NULL DEFAULT now(),

  CONSTRAINT unique_claim_codes UNIQUE (event_id, claim_code), -- make sure that claim codes are unique per event
  CONSTRAINT claim_code_format CHECK (claim_code ~ '^[0-9]{6}$') -- ensure claim code is 6 digits and correct format
);


-- Floorplan

CREATE TABLE floorplans (
  -- The same event_id may have multiple floor plans
  floorplan_id  uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  event_id      uuid NOT NULL REFERENCES events(id) ON DELETE CASCADE,
  width         double precision NOT NULL,
  height        double precision NOT NULL,
  created_at     timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE floorplan_walls (
  wall_id        uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  floorplan_id   uuid NOT NULL REFERENCES floorplans(floorplan_id) ON DELETE CASCADE,
  wall_id        uuid DEFAULT gen_random_uuid(),
  start_x        double precision NOT NULL,
  start_y        double precision NOT NULL,
  end_x          double precision NOT NULL,
  end_y          double precision NOT NULL,
  created_at     timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE floorplan_tables (
  table_id      uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  floorplan_id  uuid NOT NULL REFERENCES floorplans(floorplan_id) ON DELETE CASCADE,
  type          text NOT NULL,
  wall_id       uuid DEFAULT gen_random_uuid(),
  x             double precision NOT NULL,
  y             double precision NOT NULL,
  rotation      double precision NOT NULL DEFAULT 0,
  created_at    timestamptz NOT NULL DEFAULT now()
);