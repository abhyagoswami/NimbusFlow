BEGIN;

-- ============================================================================
-- 1) Users (owners/admins for events) — minimal, plain-text passwords for demo
-- ============================================================================
INSERT INTO users (email, phone, name, role, password)
VALUES
  ('ava.planner@example.com',  '+61 400 000 111', 'Ava Planner',  'admin', 'demo123'),
  ('ben.ops@example.com',      '+61 400 000 222', 'Ben Ops',      'staff', 'demo123')
ON CONFLICT (email) DO NOTHING;

-- Quick check
-- SELECT id, email, role, created_at FROM users ORDER BY created_at;

-- ============================================================================
-- 2) Events (one planning, one active) — owner references users.id
-- ============================================================================
INSERT INTO events (title, description, owner, status, starts_at, ends_at, venue_name, venue_address, settings)
SELECT
  'Gala Night 2025',
  'Black-tie event with seated dinner.',
  u.id,
  'planning',
  '2025-11-20 18:00:00+10',
  '2025-11-20 22:30:00+10',
  'Brisbane City Hall',
  '64 Adelaide St, Brisbane City QLD 4000',
  'kiosk_write_enabled=true'
FROM users u WHERE u.email = 'ava.planner@example.com'
ON CONFLICT DO NOTHING;

INSERT INTO events (title, description, owner, status, starts_at, ends_at, venue_name, venue_address, settings)
SELECT
  'Unity Hackathon 2025',
  'Two-day internal hackathon.',
  u.id,
  'active',
  '2025-10-05 09:00:00+10',
  '2025-10-06 17:00:00+10',
  'Innovation Hub',
  'Maroochydore QLD',
  'kiosk_write_enabled=false'
FROM users u WHERE u.email = 'ben.ops@example.com'
ON CONFLICT DO NOTHING;

-- Optional membership links
INSERT INTO event_members (event_id, user_id)
SELECT e.id, u.id
FROM events e, users u
WHERE e.title = 'Gala Night 2025' AND u.email IN ('ava.planner@example.com','ben.ops@example.com')
ON CONFLICT DO NOTHING;

-- SELECT id, title, status, owner FROM events ORDER BY created_at;

-- ============================================================================
-- 3) Floorplan + tables (auto-numbering should assign table_number 1,2,…)
-- ============================================================================
-- One floorplan for 'Gala Night 2025'
INSERT INTO floorplans (event_id)
SELECT id FROM events WHERE title = 'Gala Night 2025'
ON CONFLICT DO NOTHING;

-- Insert two tables (seats = capacity). table_number should auto-increment.
INSERT INTO floorplan_tables (floorplan_id, label, seats, typeId, x, y)
SELECT f.id, 'Front-Left',  4, '4-seat-round', 120, 100
FROM floorplans f JOIN events e ON f.event_id = e.id
WHERE e.title = 'Gala Night 2025'
ON CONFLICT DO NOTHING;

INSERT INTO floorplan_tables (floorplan_id, label, seats, typeId, x, y)
SELECT f.id, 'Front-Right', 4, '4-seat-round', 300, 100
FROM floorplans f JOIN events e ON f.event_id = e.id
WHERE e.title = 'Gala Night 2025'
ON CONFLICT DO NOTHING;

-- See table numbers
-- SELECT ft.table_number, ft.label, ft.seats FROM floorplan_tables ft
-- JOIN floorplans f ON f.id = ft.floorplan_id
-- JOIN events e ON e.id = f.event_id
-- WHERE e.title = 'Gala Night 2025'
-- ORDER BY table_number;

-- ============================================================================
-- 4) Guests (use DEFAULT claim_code; statuses, arrays). guest_count includes +1s.
-- ============================================================================
-- Three groups for Gala: 4, 3, 1
INSERT INTO guests (name, email, event_id, status, role, guest_count, tags, dietary, disability, notes)
SELECT
  'Alex Carter', 'alex@example.com', e.id, 'accepted', 'guest', 4,
  ARRAY['vip'], ARRAY['allergy:nuts'], ARRAY[]::text[], 'Severe nut allergy'
FROM events e WHERE e.title = 'Gala Night 2025';

INSERT INTO guests (name, email, event_id, status, role, guest_count, tags, dietary, disability)
SELECT
  'Priya Singh', 'priya@example.com', e.id, 'accepted', 'guest', 3,
  ARRAY['speaker'], ARRAY['vegetarian'], ARRAY[]::text[]
FROM events e WHERE e.title = 'Gala Night 2025';

INSERT INTO guests (name, email, event_id, status, role, guest_count, tags)
SELECT
  'Bo Li', 'bo@example.com', e.id, 'invited', 'guest', 1,
  ARRAY['plusone-pending']
FROM events e WHERE e.title = 'Gala Night 2025';

-- One group for Hackathon (shows per-event claim_code uniqueness)
INSERT INTO guests (name, email, event_id, status, role, guest_count)
SELECT
  'Pat Lee', 'pat.lee@unitywater.com.au', e.id, 'accepted', 'guest', 1
FROM events e WHERE e.title = 'Unity Hackathon 2025';

-- Peek at claim codes (6-digit, unique per event)
-- SELECT g.name, g.status, g.guest_count, g.claim_code, length(g.claim_code) AS len
-- FROM guests g JOIN events e ON g.event_id = e.id
-- WHERE e.title IN ('Gala Night 2025','Unity Hackathon 2025')
-- ORDER BY e.title, g.name;

-- ============================================================================
-- 5) Dependants (+1s) — associated with parent guest; inherit table assignment later
-- ============================================================================
-- Add two dependants for 'Priya Singh' (total party size already set to 3 above)
INSERT INTO guest_dependants (parent_id, name, tags, dietary)
SELECT g.id, 'Child A', ARRAY['child'], ARRAY[]::text[]
FROM guests g JOIN events e ON g.event_id = e.id
WHERE e.title = 'Gala Night 2025' AND g.name = 'Priya Singh';

INSERT INTO guest_dependants (parent_id, name, tags, dietary)
SELECT g.id, 'Child B', ARRAY['child'], ARRAY['gluten-free']
FROM guests g JOIN events e ON g.event_id = e.id
WHERE e.title = 'Gala Night 2025' AND g.name = 'Priya Singh';

-- ============================================================================
-- 6) Optional: simulate simple assignments (planner action)
--    In practice, backend allocation would UPDATE these.
-- ============================================================================
-- Assign Alex(4) to table 1, Priya(3) + dependants to table 2, Bo unassigned (invited)
UPDATE guests g
SET table_number = 1
FROM events e
WHERE g.event_id = e.id AND e.title = 'Gala Night 2025' AND g.name = 'Alex Carter';

UPDATE guests g
SET table_number = 2
FROM events e
WHERE g.event_id = e.id AND e.title = 'Gala Night 2025' AND g.name = 'Priya Singh';

-- ============================================================================
-- 7) Useful views/queries for demo
-- ============================================================================
-- Caterer export: initials only, table numbers, tags and constraints
SELECT * FROM caterer_export
WHERE event_title IN ('Gala Night 2025')
ORDER BY event_title, table_number, guest_initials;

-- Quick counts per event
SELECT e.title,
       COUNT(*) FILTER (WHERE g.status = 'accepted') AS accepted_guests,
       COUNT(*) FILTER (WHERE g.status = 'invited')  AS invited_guests
FROM events e
LEFT JOIN guests g ON g.event_id = e.id
GROUP BY e.id
ORDER BY e.title;

COMMIT;
