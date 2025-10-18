var { faker } = require("@faker-js/faker");
var { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();
/**
 * This script generates a set of sample guests with random data.
 *
 */

module.exports = async function generateGuests(numGuests = 50) {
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
  const possibleDietary = [
    "Vegetarian",
    "Vegan",
    "No Alcohol",
    "No Nuts",
    "No Dairy",
    "Gluten Free",
    "Allergy",
  ];
  const possibleDisability = [
    "Wheelchair Access",
    "Hearing Impaired",
    "Visual Impairment",
    "Cognitive Disability",
    "Other",
  ];
  events = await prisma.events.findMany();

  return Array.from({ length: numGuests }).map(() => {
    // 75% chance guest, 12.5% planner, 12.5% admin
    let role = "guest";
    const rand = Math.random();
    if (rand > 0.75 && rand <= 0.875) role = "planner";
    else if (rand > 0.875) role = "admin";

    // If planner or admin, status must be staff
    let status;
    if (role === "planner" || role === "admin") {
      status = "staff";
    } else {
      // Otherwise, pick from non-staff statuses
      status = faker.helpers.arrayElement(["invited", "accepted", "declined"]);
    }

    // Weighted random for guest_count: 1-3 most likely, up to 8
    const weighted = [1, 1, 1, 2, 2, 3, 3, 4, 5, 6, 7, 8];
    const guestCount = faker.helpers.arrayElement(weighted);

    // Generate random table number (1-20) or null (30% chance of no table assigned)
    const tableNumber =
      Math.random() > 0.3 ? faker.number.int({ min: 1, max: 20 }) : null;

    return {
      id: faker.string.uuid(),
      name: faker.person.fullName(),
      email: faker.internet.email(),
      event_id: faker.helpers.arrayElement(events).id, // Random event from projects.json,
      status,
      role,
      guest_count: guestCount,
      table_number: tableNumber,
      tags: faker.helpers.arrayElements(possibleTags, { min: 0, max: 3 }),
      dietary: faker.helpers.arrayElements(possibleDietary, {
        min: 0,
        max: 2,
      }),
      disability: faker.helpers.arrayElements(possibleDisability, {
        min: 0,
        max: 2,
      }),
      notes: Math.random() > 0.3 ? faker.lorem.sentence() : null, // 30% chance of no notes
      created_at: faker.date.past({ years: 2 }).toISOString(),
    };
  });
};
