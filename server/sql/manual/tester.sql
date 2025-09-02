-- tester.sql
-- Run this AFTER the schema in your message has been executed.

BEGIN;

-- ─────────────────────────────────────────────────────────────────────────────
-- 1) Seed Organisations
-- ─────────────────────────────────────────────────────────────────────────────
INSERT INTO organisations (name, email, phone, address)
VALUES
  ('Sunshine Events Pty Ltd', 'contact@sunshine-events.com', '+61 7 3123 0001', '1 Queen St, Brisbane QLD 4000'),
  ('UnityWater Digital',      'it@unitywater.com.au',        '+61 7 3456 0002', '74 Nicklin Way, Sunshine Coast QLD');

-- Verify
-- SELECT 'Orgs' AS section, id, name, email, created_at FROM organisations ORDER BY name;

-- ─────────────────────────────────────────────────────────────────────────────
-- 2) Seed Users (staff) referencing organisations (UUID FK, citext unique)
-- ─────────────────────────────────────────────────────────────────────────────
INSERT INTO users (org_id, email, phone, full_name)
SELECT id, 'admin@sunshine-events.com', '+61 400 000 111', 'Ava Planner'
FROM organisations WHERE name = 'Sunshine Events Pty Ltd';

INSERT INTO users (org_id, email, phone, full_name)
SELECT id, 'ops@sunshine-events.com', '+61 400 000 222', 'Ben Ops'
FROM organisations WHERE name = 'Sunshine Events Pty Ltd';

-- For citext uniqueness test later we’ll use lower-case first:
INSERT INTO users (org_id, email, phone, full_name)
SELECT id, 'recruiter@unitywater.com.au', '+61 400 000 333', 'Chris Recruiter'
FROM organisations WHERE name = 'UnityWater Digital';

-- Verify
-- SELECT 'Users' AS section, id, org_id, email, full_name, created_at FROM users ORDER BY email;

-- ─────────────────────────────────────────────────────────────────────────────
-- 3) Seed Events (enum defaults & valid enum values)
-- ─────────────────────────────────────────────────────────────────────────────
-- Event 1 (defaults to status='planning', timezone='Australia/Brisbane')
INSERT INTO events (title, org_id, starts_at, ends_at, venue_name, venue_address, venue_info, settings)
SELECT
  'Gala Night 2025',
  id,
  '2025-11-20 18:00:00+10',
  '2025-11-20 22:30:00+10',
  'Brisbane City Hall',
  '64 Adelaide St, Brisbane City QLD 4000',
  'Black-tie, parking under King George Square',
  'kiosk_write_enabled=true'
FROM organisations WHERE name = 'Sunshine Events Pty Ltd';

-- Event 2 (explicit status)
INSERT INTO events (title, org_id, status, starts_at, ends_at, venue_name, venue_address, settings)
SELECT
  'UnityWater Hackathon 2025',
  id,
  'active',
  '2025-10-05 09:00:00+10',
  '2025-10-06 17:00:00+10',
  'Innovation Hub',
  'Maroochydore QLD',
  'kiosk_write_enabled=false'
FROM organisations WHERE name = 'UnityWater Digital';

-- Verify
-- SELECT 'Events' AS section, id, title, org_id, status, timezone, starts_at, ends_at FROM events ORDER BY title;

-- ─────────────────────────────────────────────────────────────────────────────
-- 4) Seed Guests (tests default claim_code(), unique per-event, arrays, enums)
-- ─────────────────────────────────────────────────────────────────────────────
-- Event 1: one guest with explicit claim_code to control uniqueness checks
INSERT INTO guests (name, email, event_id, status, role, guest_count, tags, constraints, notes, claim_code)
SELECT
  'Jordan Smith', 'jordan@example.com', e.id, 'accepted', 'guest', 2,
  ARRAY['vip','allergy'], ARRAY['allergy:nuts'], 'Severe nut allergy', '111111'
FROM events e WHERE e.title = 'Gala Night 2025';

-- Event 1: a few guests using DEFAULT claim_code (tests generate_claim_code() + CHECK)
INSERT INTO guests (name, email, event_id, status, role, guest_count, tags, constraints, notes)
SELECT 'Casey Doe', 'casey@example.com', e.id, 'invited', 'guest', 1,
       ARRAY['plusone'], ARRAY[''], 'Will confirm +1'
FROM events e WHERE e.title = 'Gala Night 2025';

INSERT INTO guests (name, email, event_id, status, role, guest_count)
SELECT 'Staff Member', 'staff@sunshine-events.com', e.id, 'staff', 'admin', 1
FROM events e WHERE e.title = 'Gala Night 2025';

-- Event 2: same claim_code '111111' should be allowed because uniqueness is per-event
INSERT INTO guests (name, email, event_id, status, role, guest_count, claim_code)
SELECT 'Pat Lee', 'pat.lee@unitywater.com.au', e.id, 'accepted', 'guest', 1, '111111'
FROM events e WHERE e.title = 'UnityWater Hackathon 2025';

-- Verify claims and format
SELECT 'Guests' AS section,
       g.id, g.event_id, g.name, g.role, g.status,
       g.claim_code,
       length(g.claim_code) AS code_len,
       (g.claim_code ~ '^[0-9]{6}$') AS code_format_ok
FROM guests g
ORDER BY g.created_at, g.name;

-- ─────────────────────────────────────────────────────────────────────────────
-- 5) NEGATIVE TESTS (wrapped in SAVEPOINTs so script can continue)
-- ─────────────────────────────────────────────────────────────────────────────

-- 5a) Duplicate claim_code within SAME event -> should violate unique(event_id, claim_code)
SAVEPOINT sp_dup_claim;
INSERT INTO guests (name, email, event_id, claim_code)
SELECT 'Duplicate Code Within Event', 'dupwithin@example.com', e.id, '111111'
FROM events e WHERE e.title = 'Gala Night 2025';
-- Expect: ERROR:  duplicate key value violates unique constraint "unique_claim_codes"
ROLLBACK TO SAVEPOINT sp_dup_claim;
RELEASE SAVEPOINT sp_dup_claim;

-- 5b) Invalid claim_code format (non-digits) -> should violate CHECK claim_code_format
SAVEPOINT sp_bad_code;
INSERT INTO guests (name, email, event_id, claim_code)
SELECT 'Bad Code', 'badcode@example.com', e.id, '12A456'
FROM events e WHERE e.title = 'UnityWater Hackathon 2025';
-- Expect: ERROR:  new row for relation "guests" violates check constraint "claim_code_format"
ROLLBACK TO SAVEPOINT sp_bad_code;
RELEASE SAVEPOINT sp_bad_code;

-- 5c) Foreign key violation on guests.event_id
SAVEPOINT sp_guest_fk;
INSERT INTO guests (name, email, event_id) VALUES ('Ghost Guest', 'ghost@example.com', gen_random_uuid());
-- Expect: ERROR:  insert or update on table "guests" violates foreign key constraint
ROLLBACK TO SAVEPOINT sp_guest_fk;
RELEASE SAVEPOINT sp_guest_fk;

-- 5d) Foreign key violation on users.org_id
SAVEPOINT sp_user_fk;
INSERT INTO users (org_id, email, full_name) VALUES (gen_random_uuid(), 'nouser@noorg.com', 'No Org');
-- Expect: ERROR:  insert or update on table "users" violates foreign key constraint
ROLLBACK TO SAVEPOINT sp_user_fk;
RELEASE SAVEPOINT sp_user_fk;

-- 5e) CITEXT case-insensitive unique email on users
SAVEPOINT sp_citext_dupe;
INSERT INTO users (org_id, email, full_name)
SELECT id, 'Recruiter@unitywater.com.au', 'Chris Recruiter (Duplicate Case)'
FROM organisations WHERE name = 'UnityWater Digital';
-- Expect: ERROR:  duplicate key value violates unique constraint on users.email (citext)
ROLLBACK TO SAVEPOINT sp_citext_dupe;
RELEASE SAVEPOINT sp_citext_dupe;

-- 5f) Invalid enum value for events.status ('cancelled' is NOT part of your enum)
SAVEPOINT sp_bad_enum;
INSERT INTO events (title, org_id, status)
SELECT 'Cancelled Party (Should Fail)', id, 'cancelled'
FROM organisations WHERE name = 'Sunshine Events Pty Ltd';
-- Expect: ERROR:  invalid input value for enum event_status
ROLLBACK TO SAVEPOINT sp_bad_enum;
RELEASE SAVEPOINT sp_bad_enum;

-- ─────────────────────────────────────────────────────────────────────────────
-- 6) ON DELETE CASCADE chain: organisations -> events -> guests, and organisations -> users
-- Wrap in SAVEPOINT so we can roll back and keep seeded data.
-- ─────────────────────────────────────────────────────────────────────────────
SAVEPOINT sp_cascade;

-- Before delete counts
SELECT 'CascadePre:Users(SE)'  AS check, count(*) AS cnt
FROM users u JOIN organisations o ON u.org_id = o.id WHERE o.name = 'Sunshine Events Pty Ltd';

SELECT 'CascadePre:Events(SE)' AS check, count(*) AS cnt
FROM events e JOIN organisations o ON e.org_id = o.id WHERE o.name = 'Sunshine Events Pty Ltd';

SELECT 'CascadePre:Guests(SE)' AS check, count(*) AS cnt
FROM guests g
JOIN events e ON g.event_id = e.id
JOIN organisations o ON e.org_id = o.id
WHERE o.name = 'Sunshine Events Pty Ltd';

-- Delete the org; expect related users, events, guests removed
DELETE FROM organisations WHERE name = 'Sunshine Events Pty Ltd';

-- After delete counts (should be zero)
SELECT 'CascadePost:Users(SE)'  AS check, count(*) AS cnt
FROM users u JOIN organisations o ON u.org_id = o.id WHERE o.name = 'Sunshine Events Pty Ltd';

SELECT 'CascadePost:Events(SE)' AS check, count(*) AS cnt
FROM events e JOIN organisations o ON e.org_id = o.id WHERE o.name = 'Sunshine Events Pty Ltd';

SELECT 'CascadePost:Guests(SE)' AS check, count(*) AS cnt
FROM guests g
JOIN events e ON g.event_id = e.id
JOIN organisations o ON e.org_id = o.id
WHERE o.name = 'Sunshine Events Pty Ltd';

-- Roll back the org deletion so seed data remains for manual testing
ROLLBACK TO SAVEPOINT sp_cascade;
RELEASE SAVEPOINT sp_cascade;

-- ─────────────────────────────────────────────────────────────────────────────
-- 7) Summary views to eyeball everything quickly
-- ─────────────────────────────────────────────────────────────────────────────
-- Events with guest counts
SELECT e.title, e.status, e.starts_at::date AS starts_on, e.timezone,
       count(g.id) AS guest_count
FROM events e
LEFT JOIN guests g ON g.event_id = e.id
GROUP BY e.id
ORDER BY e.title;

-- Guests listing (confirm codes & arrays)
SELECT e.title AS event, g.name, g.email, g.role, g.status,
       g.guest_count, g.tags, g.constraints, g.claim_code
FROM guests g
JOIN events e ON g.event_id = e.id
ORDER BY e.title, g.name;

COMMIT;
-- End of tester.sql