import { faker } from "@faker-js/faker";
import { writeFileSync } from "fs";
import path from "path";
import { fileURLToPath } from "url";
import type { Wall, Table, CustomTable, FloorplanImage } from "../types/Konva";
/**
 * This script generates a set of sample projects with random data. Writes to ./projects.json
 *
 * Features:
 * - Generates walls, tables, and custom table types
 * - Includes floorplan background images from public/images/ (floorplan1-3.png)
 * - 70% chance of projects having a floorplan background
 * - Randomized image transforms (position, scale, rotation)
 *
 * TO RUN in /client:
 * npx tsx src/scripts/generateProjects.ts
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

function generateWalls(count: number): Wall[] {
  return Array.from({ length: count }).map((_, i) => ({
    id: `wall-${i + 1}`,
    start: {
      x: faker.number.int({ min: -500, max: 500 }),
      y: faker.number.int({ min: -500, max: 500 }),
    },
    end: {
      x: faker.number.int({ min: -500, max: 500 }),
      y: faker.number.int({ min: -500, max: 500 }),
    },
  }));
}

function generateTables(count: number): Table[] {
  // Use the custom table IDs that will match the customTables
  const tableTypeIds = [
    "custom-2-seat-round",
    "custom-4-seat-round",
    "custom-6-seat-round",
    "custom-2-seat-rect",
    "custom-4-seat-rect",
    "custom-6-seat-rect",
  ];

  return Array.from({ length: count }).map((_, i) => ({
    id: `table-${i + 1}`,
    typeId: faker.helpers.arrayElement(tableTypeIds),
    x: faker.number.int({ min: -500, max: 500 }),
    y: faker.number.int({ min: -500, max: 500 }),
    rotation: faker.number.int({ min: 0, max: 360 }),
    assignedCount: faker.number.int({ min: 0, max: 6 }),
  }));
}

function generateCustomTables(): CustomTable[] {
  const customTables: CustomTable[] = [];

  // Standard round tables: 2-seat, 4-seat, 6-seat
  const roundCapacities = [2, 4, 6];
  roundCapacities.forEach((capacity) => {
    customTables.push({
      id: `custom-${capacity}-seat-round`,
      name: `Custom ${capacity}-Seat Round`,
      kind: "round",
      capacity,
      width: capacity === 2 ? 60 : capacity === 4 ? 80 : 100,
      height: capacity === 2 ? 60 : capacity === 4 ? 80 : 100,
      fill: faker.color.rgb({ format: "hex", casing: "lower" }),
      stroke: faker.color.rgb({ format: "hex", casing: "lower" }),
    });
  });

  // Standard rectangle tables: 2-seat, 4-seat, 6-seat
  const rectCapacities = [2, 4, 6];
  rectCapacities.forEach((capacity) => {
    customTables.push({
      id: `custom-${capacity}-seat-rect`,
      name: `Custom ${capacity}-Seat Rectangle`,
      kind: "rect",
      capacity,
      width: capacity === 2 ? 100 : capacity === 4 ? 140 : 160,
      height: capacity === 2 ? 50 : capacity === 4 ? 70 : 80,
      fill: faker.color.rgb({ format: "hex", casing: "lower" }),
      stroke: faker.color.rgb({ format: "hex", casing: "lower" }),
    });
  });

  // Add 2 additional random custom tables
  for (let i = 0; i < 2; i++) {
    const isRound = faker.datatype.boolean();
    const capacity = faker.number.int({ min: 2, max: 8 });

    // For round tables, use the same value for width and height
    const width = faker.number.int({ min: 60, max: 200 });
    const height = isRound ? width : faker.number.int({ min: 50, max: 150 });

    customTables.push({
      id: `custom-random-${i + 1}`,
      name: `Random ${capacity}-Seat ${isRound ? "Round" : "Rectangle"}`,
      kind: isRound ? "round" : "rect",
      capacity,
      width,
      height,
      fill: faker.color.rgb({ format: "hex", casing: "lower" }),
      stroke: faker.color.rgb({ format: "hex", casing: "lower" }),
    });
  }

  return customTables;
}

function generateFloorplanImages(projectIndex: number): FloorplanImage[] {
  // Available floorplan images in public/images/
  const availableFloorplans = [
    "/images/floorplan1.png",
    "/images/floorplan2.png",
    "/images/floorplan3.png",
  ];

  // 70% chance of having a floorplan image
  if (Math.random() > 0.3) {
    // Select a floorplan based on project index to ensure variety
    const floorplanSrc =
      availableFloorplans[projectIndex % availableFloorplans.length];

    return [
      {
        id: `floorplan-bg-${projectIndex + 1}`,
        src: floorplanSrc,
        alt: `Floorplan background for project ${projectIndex + 1}`,
        transform: (() => {
          // Generate dimensions first, then center around origin with some random offset
          const width = faker.number.int({ min: 600, max: 1000 });
          const height = faker.number.int({ min: 400, max: 800 });
          const randomOffsetX = faker.number.int({ min: -50, max: 50 });
          const randomOffsetY = faker.number.int({ min: -50, max: 50 });

          return {
            width,
            height,
            scaleX: faker.number.float({
              min: 0.8,
              max: 1.2,
              fractionDigits: 2,
            }),
            scaleY: faker.number.float({
              min: 0.8,
              max: 1.2,
              fractionDigits: 2,
            }),
            rotation: faker.number.int({ min: -15, max: 15 }),
            // Center at origin with small random offset for variety
            x: randomOffsetX - width / 2,
            y: randomOffsetY - height / 2,
          };
        })(),
        visible: true,
        createdAt: new Date().toISOString(),
      },
    ];
  }

  return [];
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
        walls: generateWalls(5),
        tables: generateTables(5),
        customTables: generateCustomTables(),
        images: generateFloorplanImages(i),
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
