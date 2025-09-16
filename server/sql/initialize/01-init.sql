CREATE EXTENSION IF NOT EXISTS pgcrypto; -- for gen_random_uuid()
CREATE EXTENSION IF NOT EXISTS citext;   -- for case-insensitive text

-- Organisations

DROP TABLE IF EXISTS organisations CASCADE;
CREATE TABLE organisations (
  id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name        text NOT NULL,
  email       citext,
  phone       text,
  address     text,
  created_at  timestamptz NOT NULL DEFAULT now()
);

-- Users (staff)

DROP TABLE IF EXISTS users CASCADE;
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
  id            uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title         text NOT NULL,
  description   text,
  owner         uuid REFERENCES users(id) ON DELETE SET NULL, -- allows null
  status        event_status NOT NULL DEFAULT 'planning',     -- planning|active|archived|cancelled
  org_id        uuid REFERENCES organisations(id) ON DELETE CASCADE, -- allows null
  starts_at     timestamptz,                                 -- event local times preferred
  ends_at       timestamptz,
  timezone      text DEFAULT 'Australia/Brisbane',   -- IANA tz, e.g. "Australia/Brisbane"
  venue_name    text,
  venue_address text,
  venue_info    text,                                        -- free-form (parking, notes, etc.)
  settings      text,                                        -- flags (kiosk_write_enabled, etc.)
  created_at    timestamptz NOT NULL DEFAULT now(),
  updated_at    timestamptz NOT NULL DEFAULT now(),
  active_at     timestamptz NOT NULL DEFAULT now(),
  floorplan_data JSONB NOT NULL DEFAULT '{}'::JSONB  -- Added for easy storage and retrieval of floorplan JSON
);

DROP TABLE IF EXISTS event_members CASCADE;
CREATE TABLE event_members (
  event_id      uuid NOT NULL REFERENCES events(id) ON DELETE CASCADE,
  user_id       uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  PRIMARY KEY (event_id, user_id)
);

-- Guests

DROP FUNCTION IF EXISTS generate_claim_code();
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
  guest_count    integer NOT NULL DEFAULT 1,         -- if no +1 is specified, default to 1 guest (themselves)
  table_number   integer,                            -- optional table assignment
  tags           text[],
  constraints    text[],
  notes          text,
  claim_code     char(6) NOT NULL DEFAULT generate_claim_code(), -- 6 digit random code for kiosk/QR
  created_at     timestamptz NOT NULL DEFAULT now(),

  CONSTRAINT unique_claim_codes UNIQUE (event_id, claim_code), -- make sure that claim codes are unique per event
  CONSTRAINT claim_code_format CHECK (claim_code ~ '^[0-9]{6}$') -- ensure claim code is 6 digits and correct format
);

-- Store guests who have not been sent an invite (+1s)
-- For now they will be associated with the parent guest's same table
DROP TABLE IF EXISTS guest_dependants CASCADE;
CREATE TABLE guest_dependants (
  id             uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  parent_id      uuid NOT NULL REFERENCES guests(id) ON DELETE CASCADE,
  name           text,   -- can be null
  tags           text[], -- dietary tags (vegan, etc.)
  constraints    text[],
  notes          text,
  created_at     timestamp NOT NULL DEFAULT now()
);

-- Floorplan
DROP TABLE IF EXISTS floorplans CASCADE;
CREATE TABLE floorplans (
  -- The same event_id may have multiple floor plans
  floorplan_id   uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  event_id       uuid NOT NULL REFERENCES events(id) ON DELETE CASCADE,
  width          double precision NOT NULL,
  height         double precision NOT NULL,
  created_at     timestamptz NOT NULL DEFAULT now()
);

DROP TABLE IF EXISTS floorplan_walls CASCADE;
CREATE TABLE floorplan_walls (
  wall_id        uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  floorplan_id   uuid NOT NULL REFERENCES floorplans(floorplan_id) ON DELETE CASCADE,
  start_x        double precision NOT NULL,
  start_y        double precision NOT NULL,
  end_x          double precision NOT NULL,
  end_y          double precision NOT NULL,
  created_at     timestamptz NOT NULL DEFAULT now()
);

DROP TABLE IF EXISTS floorplan_tables CASCADE;
CREATE TABLE floorplan_tables (
  table_id      uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  floorplan_id  uuid NOT NULL REFERENCES floorplans(floorplan_id) ON DELETE CASCADE,
  table_number  integer NOT NULL,  -- This should never be specified on insert, it is auto-incremented
  table_label   text,              -- Optional label (e.g. "VIP", etc.)
  num_seats     integer NOT NULL,
  type          text NOT NULL,
  wall_id       uuid DEFAULT gen_random_uuid(),
  x             double precision NOT NULL,
  y             double precision NOT NULL,
  rotation      double precision NOT NULL DEFAULT 0,
  created_at    timestamptz NOT NULL DEFAULT now(),

  -- Ensure that each table has a unique number within its floorplan, but allowed across different floorplans
  CONSTRAINT unique_table_number_per_floorplan UNIQUE (floorplan_id, table_number)
);

DROP FUNCTION IF EXISTS increment_table_numbers();
CREATE FUNCTION increment_table_numbers()
RETURNS TRIGGER AS $$
BEGIN
  -- Increment table numbers within each floorplan
  IF NEW.table_number IS NULL THEN
      SELECT COALESCE(MAX(table_number), 0) + 1 -- Select the next highest table number, or 1 if none exist
      INTO NEW.table_number
      FROM floorplan_tables
      WHERE floorplan_id = NEW.floorplan_id;
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- This trigger will call this function everytime before inserting a new table
CREATE TRIGGER trg_assign_table_number
BEFORE INSERT ON floorplan_tables
FOR EACH ROW EXECUTE FUNCTION increment_table_numbers();

-- Indexes for performance
CREATE INDEX idx_guests_event_id ON guests(event_id); -- for querying guests by which event they belong to
CREATE INDEX idx_floorplan_event ON floorplans(event_id); -- for querying floorplans by which event they belong to


-- Views for caterer export

-- To protect guest privacy, we only export initials instead of full names
DROP FUNCTION IF EXISTS get_guest_initials(text);
CREATE FUNCTION get_guest_initials(name text)
RETURNS text LANGUAGE sql IMMUTABLE STRICT AS $$
  SELECT coalesce(string_agg(upper(substr(part,1,1)), ''), '') -- For each split, take the first character as a substring, uppercase it, then aggregate
  FROM regexp_split_to_table(trim(name), '-\s+') AS part; -- Trim removes leading/trailing spaces, then split by whitespace or hyphens
$$; -- If a guest's name is null or whitespaces, this returns null. If a guest's name is "John Doe-Smith", this returns "JDS"

DROP VIEW IF EXISTS caterer_export CASCADE;
CREATE VIEW caterer_export AS
SELECT e.title AS event_title,
       get_guest_initials(g.name) AS guest_initials,
       g.table_number,
       g.tags,
       g.constraints,
       g.notes
FROM guests g 
JOIN events e ON g.event_id = e.id
WHERE g.status = 'accepted' OR g.status = 'invited'  -- Include invited guests for planning

UNION ALL -- Include dependants (+1s) in the same export
SELECT e.title AS event_title,
       get_guest_initials(d.name) AS guest_initials,
       g.table_number, -- Inherit table number from parent guest
       d.tags,
       d.constraints,
       d.notes
FROM guest_dependants d
JOIN guests g ON d.parent_id = g.id
JOIN events e ON g.event_id = e.id
WHERE g.status = 'accepted' OR g.status = 'invited'
ORDER BY event_title, table_number, guest_initials;
