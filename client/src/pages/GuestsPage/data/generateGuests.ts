import type { Guest } from "@/types/Guest";
import { faker } from "@faker-js/faker";
import { writeFileSync } from "fs";
import path from "path";
import { fileURLToPath } from "url";

/**
 * This script generates a set of sample users with random data. Writes to ./users.json
 *
 * TO RUN in /client:
 * npx tsx src/pages/GuestsPage/data/generateUsers.ts
 */
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const generateGuests = (numGuests: number = 50): Guest[] => {
  const possibleTags = [
    "VIP",
    "Family",
    "Speaker",
    "Performer",
    "Sponsor",
    "Press",
    "Organizer",
    "Volunteer",
    "Exhibitor",
    "Awardee",
    "Panelist",
    "Guest of Honor",
  ];
  const possibleConstraints = [
    "Vegetarian",
    "Vegan",
    "No Alcohol",
    "Wheelchair",
    "No Nuts",
    "No Dairy",
    "Gluten Free",
    "Allergy",
  ];

  return Array.from({ length: numGuests }).map(() => {
    // 75% chance guest, 12.5% planner, 12.5% admin
    let role: Guest["role"] = "guest";
    const rand = Math.random();
    if (rand > 0.75 && rand <= 0.875) role = "planner";
    else if (rand > 0.875) role = "admin";

    // If planner or admin, status must be staff
    let status: Guest["status"];
    if (role === "planner" || role === "admin") {
      status = "staff";
    } else {
      // Otherwise, pick from non-staff statuses
      status = faker.helpers.arrayElement(["invited", "accepted", "declined"]);
    }

    // Weighted random for numOfGuests: 1-3 most likely, up to 8
    const weighted = [1, 1, 1, 2, 2, 3, 3, 4, 5, 6, 7, 8];
    const numberOfGuests = faker.helpers.arrayElement(weighted);

    return {
      id: faker.string.uuid(),
      name: faker.person.fullName(),
      email: faker.internet.email(),
      status,
      tags: faker.helpers.arrayElements(possibleTags, { min: 0, max: 3 }),
      constraints: faker.helpers.arrayElements(possibleConstraints, {
        min: 0,
        max: 2,
      }),
      notes: faker.lorem.sentence(),
      createdAt: faker.date.past({ years: 2 }).toISOString(),
      role,
      numberOfGuests,
    };
  });
};

const users = generateGuests(100);
const outPath = path.join(__dirname, "users.json");
writeFileSync(outPath, JSON.stringify(users, null, 2));
console.log(`Generated ${users.length} users to ${outPath}`);
