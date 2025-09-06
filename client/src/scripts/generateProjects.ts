import { faker } from "@faker-js/faker";
import { writeFileSync } from "fs";
import path from "path";
import { fileURLToPath } from "url";
/**
 * This script generates a set of sample projects with random data. Writes to ./projects.json
 *
 * TO RUN in /client:
 * npx tsx src/pages/ProjectsPage/data/generateProjects.ts
 */
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const eventTemplates = [
  {
    title: "Jack's Wedding",
    description:
      "Elegant ballroom layout for Jack and Emma's wedding, featuring a central dance floor, guest tables, and a stage for the band.",
  },
  {
    title: "Tech Expo 2025",
    description:
      "Open expo hall layout for the annual Tech Expo, with modular booths, demo zones, and a networking lounge.",
  },
  {
    title: "Startup Pitch Night",
    description:
      "Theater-style seating for a pitch event, with a main stage, judges' table, and audience area.",
  },
  {
    title: "Annual Gala Dinner",
    description:
      "Banquet layout for a formal dinner event, with round tables, a stage for speeches, and a dance floor.",
  },
  {
    title: "Medical Conference",
    description:
      "Conference layout for medical professionals, with lecture halls, poster sessions, and networking areas.",
  },
  {
    title: "Art Exhibition",
    description:
      "Gallery-style layout for an art exhibition, featuring display walls, lighting, and open walkways.",
  },
  {
    title: "Charity Auction",
    description:
      "Auction hall setup for a charity event, with item displays, a stage for bidding, and a cocktail area.",
  },
  {
    title: "Corporate Retreat",
    description:
      "Retreat layout with breakout rooms, team-building zones, and a main conference area.",
  },
  {
    title: "Fashion Show",
    description:
      "Runway layout for a fashion show, with seating for guests and backstage prep areas.",
  },
  {
    title: "Birthday Bash",
    description:
      "Party layout for a milestone birthday, with a dance floor, buffet, and lounge seating.",
  },
];

const statuses = ["planning", "active", "completed", "archived"] as const;

function randomDateInPastYear() {
  return faker.date.between({
    from: "2024-08-23T00:00:00.000Z",
    to: "2025-08-23T00:00:00.000Z",
  });
}

function randomActiveAt() {
  if (Math.random() > 0.2) {
    // 80% chance of having an active date
    // Date in the next 30 days
    const now = new Date();
    const future = new Date(
      now.getTime() + Math.floor(Math.random() * 30) * 24 * 60 * 60 * 1000,
    );
    return future.toISOString();
  }
  return null;
}

function randomStartsAt() {
  if (Math.random() > 0.3) {
    // 70% chance of having a start date
    const now = new Date();
    const future = new Date(
      now.getTime() + Math.floor(Math.random() * 60) * 24 * 60 * 60 * 1000,
    );
    return future.toISOString();
  }
  return null;
}

function randomEndsAt(startsAt: string | null) {
  if (startsAt && Math.random() > 0.2) {
    // 80% chance of having an end date if there's a start date
    const startDate = new Date(startsAt);
    const endDate = new Date(
      startDate.getTime() + Math.floor(Math.random() * 7) * 24 * 60 * 60 * 1000,
    );
    return endDate.toISOString();
  }
  return null;
}

function generateProjects(count: number) {
  return Array.from({ length: count }).map((_, i) => {
    const template = eventTemplates[i % eventTemplates.length];
    const status = faker.helpers.arrayElement(statuses);
    const createdAt = randomDateInPastYear();
    const updatedAt = faker.date.between({ from: createdAt, to: new Date() });
    const startsAt = randomStartsAt();
    const endsAt = randomEndsAt(startsAt);

    return {
      id: (i + 1).toString(),
      title: template.title,
      description: template.description,
      org_id: null, // No organization for generated data
      status,
      starts_at: startsAt,
      ends_at: endsAt,
      timezone: "Australia/Brisbane",
      venue_name: faker.company.name() + " Event Center",
      venue_address: faker.location.streetAddress({ useFullAddress: true }),
      venue_info: faker.lorem.sentence(),
      settings: null,
      created_at: createdAt.toISOString(),
      updated_at: updatedAt.toISOString(),
      active_at: randomActiveAt(),
      floorplandata: {
        tables: faker.number.int({ min: 5, max: 20 }),
        capacity: faker.number.int({ min: 50, max: 300 }),
        layout: faker.helpers.arrayElement([
          "theater",
          "banquet",
          "classroom",
          "cocktail",
        ]),
      },
      members: Array.from(
        { length: faker.number.int({ min: 1, max: 4 }) },
        () => faker.internet.username(),
      ),
    };
  });
}

const projects = generateProjects(10);

const outPath = path.join(__dirname, "../data/projects.json");
writeFileSync(outPath, JSON.stringify(projects, null, 2));
console.log(`Generated ${projects.length} projects to ${outPath}`);
