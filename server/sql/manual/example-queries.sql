-- Example manual query file
-- This file can be run manually after connecting to the database

-- Query to count users
SELECT COUNT(*) AS user_count FROM "User";

-- Query to find users by email domain
SELECT * 
FROM "User" 
WHERE "email" LIKE '%@example.com';

-- Query to get the most recent users
SELECT * 
FROM "User" 
ORDER BY "createdAt" DESC 
LIMIT 5;
