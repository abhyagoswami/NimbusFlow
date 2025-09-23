import { faker } from "@faker-js/faker";
import { writeFileSync } from "fs";
import path from "path";
import { fileURLToPath } from "url";
import type { Wall, Table, CustomTable, FloorplanImage } from "../types/Konva";

/**
 * This script generates realistic event floorplans with proper layouts.
 * Creates layouts that mimic real event planning with appropriate spacing,
 * logical arrangements, and realistic quantities of tables and walls.
 *
 * Features:
 * - Different layout patterns based on event type
 * - Realistic table arrangements (rows, circles, U-shapes, etc.)
 * - Proper room boundaries with walls
 * - Appropriate spacing between elements
 * - Varied table types and sizes
 * - Professional looking layouts
 *
 * TO RUN in /client:
 * npx tsx src/scripts/generateRealisticProjects.ts
 */

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Grid size used by the canvas (20px)
const GRID_SIZE = 20;

// Helper function to snap coordinates to grid
const snapToGrid = (value: number): number => {
  return Math.round(value / GRID_SIZE) * GRID_SIZE;
};

// Event templates with layout specifications
const eventTemplates = [
  {
    title: "Jack's Wedding",
    description:
      "Elegant ballroom layout for Jack and Emma's wedding, featuring a central dance floor, guest tables, and a stage for the band.",
    layoutType: "wedding",
    expectedGuests: 120,
  },
  {
    title: "Tech Expo 2025",
    description:
      "Open expo hall layout for the annual Tech Expo, with modular booths, demo zones, and a networking lounge.",
    layoutType: "expo",
    expectedGuests: 300,
  },
  {
    title: "Startup Pitch Night",
    description:
      "Theater-style seating for a pitch event, with a main stage, judges' table, and audience area.",
    layoutType: "theater",
    expectedGuests: 80,
  },
  {
    title: "Annual Gala Dinner",
    description:
      "Banquet layout for a formal dinner event, with round tables, a stage for speeches, and a dance floor.",
    layoutType: "banquet",
    expectedGuests: 200,
  },
  {
    title: "Medical Conference",
    description:
      "Conference layout for medical professionals, with lecture halls, poster sessions, and networking areas.",
    layoutType: "conference",
    expectedGuests: 150,
  },
  {
    title: "Art Exhibition",
    description:
      "Gallery-style layout for an art exhibition, featuring display walls, lighting, and open walkways.",
    layoutType: "gallery",
    expectedGuests: 60,
  },
  {
    title: "Charity Auction",
    description:
      "Auction hall setup for a charity event, with item displays, a stage for bidding, and a cocktail area.",
    layoutType: "auction",
    expectedGuests: 100,
  },
  {
    title: "Corporate Retreat",
    description:
      "Retreat layout with breakout rooms, team-building zones, and a main conference area.",
    layoutType: "retreat",
    expectedGuests: 50,
  },
  {
    title: "Fashion Show",
    description:
      "Runway layout for a fashion show, with seating for guests and backstage prep areas.",
    layoutType: "runway",
    expectedGuests: 120,
  },
  {
    title: "Birthday Bash",
    description:
      "Party layout for a milestone birthday, with a dance floor, buffet, and lounge seating.",
    layoutType: "party",
    expectedGuests: 40,
  },
];

const statuses = ["planning", "active", "completed", "archived"] as const;

// Room dimensions for different event types (in grid units)
const roomDimensions = {
  wedding: { width: 60, height: 40 },
  expo: { width: 80, height: 60 },
  theater: { width: 50, height: 35 },
  banquet: { width: 70, height: 45 },
  conference: { width: 55, height: 40 },
  gallery: { width: 45, height: 30 },
  auction: { width: 55, height: 35 },
  retreat: { width: 40, height: 30 },
  runway: { width: 70, height: 30 },
  party: { width: 35, height: 25 },
};

function randomDateInPastYear() {
  return faker.date.between({
    from: "2024-08-23T00:00:00.000Z",
    to: "2025-08-23T00:00:00.000Z",
  });
}

function randomActiveAt() {
  if (Math.random() > 0.2) {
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
    const startDate = new Date(startsAt);
    const endDate = new Date(
      startDate.getTime() + Math.floor(Math.random() * 7) * 24 * 60 * 60 * 1000,
    );
    return endDate.toISOString();
  }
  return null;
}

function generateRoomWalls(layoutType: string): Wall[] {
  const dims = roomDimensions[layoutType as keyof typeof roomDimensions];
  const halfWidth = (dims.width * GRID_SIZE) / 2;
  const halfHeight = (dims.height * GRID_SIZE) / 2;

  const walls: Wall[] = [];
  let wallId = 1;

  // Main room walls (rectangle)
  walls.push(
    // Top wall
    {
      id: `wall-${wallId++}`,
      start: { x: -halfWidth, y: -halfHeight },
      end: { x: halfWidth, y: -halfHeight },
    },
    // Right wall
    {
      id: `wall-${wallId++}`,
      start: { x: halfWidth, y: -halfHeight },
      end: { x: halfWidth, y: halfHeight },
    },
    // Bottom wall
    {
      id: `wall-${wallId++}`,
      start: { x: halfWidth, y: halfHeight },
      end: { x: -halfWidth, y: halfHeight },
    },
    // Left wall
    {
      id: `wall-${wallId++}`,
      start: { x: -halfWidth, y: halfHeight },
      end: { x: -halfWidth, y: -halfHeight },
    },
  );

  // Add specific walls based on layout type
  switch (layoutType) {
    case "expo": {
      // Add booth dividers
      for (let i = 0; i < 6; i++) {
        const x = snapToGrid(
          -halfWidth + (i + 1) * ((dims.width * GRID_SIZE) / 7),
        );
        walls.push({
          id: `wall-${wallId++}`,
          start: { x, y: snapToGrid(-halfHeight + 100) },
          end: { x, y: snapToGrid(-halfHeight + 300) },
        });
      }
      break;
    }

    case "theater": {
      // Stage wall
      walls.push({
        id: `wall-${wallId++}`,
        start: {
          x: snapToGrid(-halfWidth + 100),
          y: snapToGrid(-halfHeight + 100),
        },
        end: {
          x: snapToGrid(halfWidth - 100),
          y: snapToGrid(-halfHeight + 100),
        },
      });
      break;
    }

    case "gallery": {
      // Display walls
      walls.push(
        {
          id: `wall-${wallId++}`,
          start: {
            x: snapToGrid(-halfWidth + 200),
            y: snapToGrid(-halfHeight + 150),
          },
          end: {
            x: snapToGrid(-halfWidth + 200),
            y: snapToGrid(halfHeight - 150),
          },
        },
        {
          id: `wall-${wallId++}`,
          start: {
            x: snapToGrid(halfWidth - 200),
            y: snapToGrid(-halfHeight + 150),
          },
          end: {
            x: snapToGrid(halfWidth - 200),
            y: snapToGrid(halfHeight - 150),
          },
        },
      );
      break;
    }

    case "retreat": {
      // Breakout room walls
      walls.push(
        {
          id: `wall-${wallId++}`,
          start: { x: 0, y: snapToGrid(-halfHeight + 100) },
          end: { x: 0, y: 0 },
        },
        {
          id: `wall-${wallId++}`,
          start: { x: 0, y: 0 },
          end: { x: snapToGrid(halfWidth - 100), y: 0 },
        },
      );
      break;
    }

    case "runway": {
      // Runway barriers
      const runwayWidth = 200;
      walls.push(
        {
          id: `wall-${wallId++}`,
          start: {
            x: snapToGrid(-runwayWidth / 2),
            y: snapToGrid(-halfHeight + 200),
          },
          end: {
            x: snapToGrid(-runwayWidth / 2),
            y: snapToGrid(halfHeight - 200),
          },
        },
        {
          id: `wall-${wallId++}`,
          start: {
            x: snapToGrid(runwayWidth / 2),
            y: snapToGrid(-halfHeight + 200),
          },
          end: {
            x: snapToGrid(runwayWidth / 2),
            y: snapToGrid(halfHeight - 200),
          },
        },
      );
      break;
    }
  }

  return walls;
}

function generateTablesForLayout(
  layoutType: string,
  expectedGuests: number,
): Table[] {
  const dims = roomDimensions[layoutType as keyof typeof roomDimensions];
  const halfWidth = (dims.width * GRID_SIZE) / 2;
  const halfHeight = (dims.height * GRID_SIZE) / 2;
  const tables: Table[] = [];
  let tableId = 1;

  // Calculate number of tables based on expected guests
  const guestsPerTable = 6; // Average
  const numTables = Math.ceil(expectedGuests / guestsPerTable);

  switch (layoutType) {
    case "wedding":
    case "banquet": {
      // Round tables in a grid pattern with dance floor in center
      const tablesPerRow = Math.ceil(Math.sqrt(numTables));
      const tableSpacing = 200;
      const danceFloorSize = 400;

      let tableCount = 0;
      for (let row = 0; row < tablesPerRow && tableCount < numTables; row++) {
        for (let col = 0; col < tablesPerRow && tableCount < numTables; col++) {
          const x = snapToGrid(-halfWidth + 150 + col * tableSpacing);
          const y = snapToGrid(-halfHeight + 150 + row * tableSpacing);

          // Skip center area for dance floor
          const centerX = 0;
          const centerY = 0;
          const distFromCenter = Math.hypot(x - centerX, y - centerY);
          if (distFromCenter < danceFloorSize / 2) continue;

          if (
            x > -halfWidth + 100 &&
            x < halfWidth - 100 &&
            y > -halfHeight + 100 &&
            y < halfHeight - 100
          ) {
            tables.push({
              id: `table-${tableId++}`,
              typeId: faker.helpers.arrayElement([
                "custom-6-seat-round",
                "custom-4-seat-round",
              ]),
              x,
              y,
              rotation: 0,
              assignedCount: faker.number.int({ min: 2, max: 6 }),
            });
            tableCount++;
          }
        }
      }
      break;
    }

    case "theater": {
      // Rows of rectangular tables facing stage
      const rowSpacing = 120;
      const seatSpacing = 100;
      const seatsPerRow = 8;
      const numRows = Math.ceil(numTables / seatsPerRow);

      for (let row = 0; row < numRows; row++) {
        for (let seat = 0; seat < seatsPerRow && tableId <= numTables; seat++) {
          const x = snapToGrid(-halfWidth + 200 + seat * seatSpacing);
          const y = snapToGrid(-halfHeight + 300 + row * rowSpacing);

          if (x < halfWidth - 100 && y < halfHeight - 100) {
            tables.push({
              id: `table-${tableId++}`,
              typeId: "custom-2-seat-rect",
              x,
              y,
              rotation: 0,
              assignedCount: faker.number.int({ min: 1, max: 2 }),
            });
          }
        }
      }
      break;
    }

    case "conference": {
      // Mix of round tables for networking and rectangular for presentations
      const networkingTables = Math.floor(numTables * 0.6);
      const presentationTables = numTables - networkingTables;

      // Networking area (round tables)
      for (let i = 0; i < networkingTables; i++) {
        const angle = (i / networkingTables) * 2 * Math.PI;
        const radius = 300;
        const x = snapToGrid(Math.cos(angle) * radius);
        const y = snapToGrid(Math.sin(angle) * radius + 200);

        if (Math.abs(x) < halfWidth - 100 && Math.abs(y) < halfHeight - 100) {
          tables.push({
            id: `table-${tableId++}`,
            typeId: faker.helpers.arrayElement([
              "custom-4-seat-round",
              "custom-6-seat-round",
            ]),
            x,
            y,
            rotation: 0,
            assignedCount: faker.number.int({ min: 3, max: 6 }),
          });
        }
      }

      // Presentation area (rectangular tables)
      for (let i = 0; i < presentationTables; i++) {
        const x = snapToGrid(-halfWidth + 200 + (i % 6) * 140);
        const y = snapToGrid(-halfHeight + 200);

        if (x < halfWidth - 100) {
          tables.push({
            id: `table-${tableId++}`,
            typeId: "custom-4-seat-rect",
            x,
            y,
            rotation: 0,
            assignedCount: faker.number.int({ min: 2, max: 4 }),
          });
        }
      }
      break;
    }

    case "expo": {
      // Booth-style rectangular tables in rows
      const boothRows = 3;
      const boothsPerRow = Math.ceil(numTables / boothRows);

      for (let row = 0; row < boothRows; row++) {
        for (
          let booth = 0;
          booth < boothsPerRow && tableId <= numTables;
          booth++
        ) {
          const x = snapToGrid(-halfWidth + 200 + booth * 160);
          const y = snapToGrid(-halfHeight + 200 + row * 200);

          if (x < halfWidth - 100 && y < halfHeight - 100) {
            tables.push({
              id: `table-${tableId++}`,
              typeId: "custom-4-seat-rect",
              x,
              y,
              rotation: faker.helpers.arrayElement([0, 90]),
              assignedCount: faker.number.int({ min: 2, max: 4 }),
            });
          }
        }
      }
      break;
    }

    case "runway": {
      // Seating on both sides of runway
      const runwaySeating = Math.floor(numTables / 2);

      // Left side seating
      for (let i = 0; i < runwaySeating; i++) {
        const y = snapToGrid(-halfHeight + 250 + i * 80);
        if (y < halfHeight - 100) {
          tables.push({
            id: `table-${tableId++}`,
            typeId: "custom-2-seat-rect",
            x: snapToGrid(-300),
            y,
            rotation: 90,
            assignedCount: faker.number.int({ min: 1, max: 2 }),
          });
        }
      }

      // Right side seating
      for (let i = 0; i < runwaySeating; i++) {
        const y = snapToGrid(-halfHeight + 250 + i * 80);
        if (y < halfHeight - 100) {
          tables.push({
            id: `table-${tableId++}`,
            typeId: "custom-2-seat-rect",
            x: snapToGrid(300),
            y,
            rotation: 270,
            assignedCount: faker.number.int({ min: 1, max: 2 }),
          });
        }
      }
      break;
    }

    case "gallery": {
      // Scattered small tables for mingling
      for (let i = 0; i < numTables; i++) {
        const x = snapToGrid(
          faker.number.int({
            min: -halfWidth + 150,
            max: halfWidth - 150,
          }),
        );
        const y = snapToGrid(
          faker.number.int({
            min: -halfHeight + 150,
            max: halfHeight - 150,
          }),
        );

        // Avoid wall areas
        if (Math.abs(x) > 250 || Math.abs(y) > 100) {
          tables.push({
            id: `table-${tableId++}`,
            typeId: faker.helpers.arrayElement([
              "custom-2-seat-round",
              "custom-4-seat-round",
            ]),
            x,
            y,
            rotation: 0,
            assignedCount: faker.number.int({ min: 1, max: 3 }),
          });
        }
      }
      break;
    }

    case "auction": {
      // Theater-style seating facing front with VIP tables
      const auctionRows = Math.ceil((numTables * 0.8) / 6);

      // Regular seating
      for (let row = 0; row < auctionRows; row++) {
        for (let seat = 0; seat < 6 && tableId <= numTables * 0.8; seat++) {
          const x = snapToGrid(-300 + seat * 100);
          const y = snapToGrid(-halfHeight + 250 + row * 100);

          if (y < halfHeight - 100) {
            tables.push({
              id: `table-${tableId++}`,
              typeId: "custom-2-seat-rect",
              x,
              y,
              rotation: 0,
              assignedCount: faker.number.int({ min: 1, max: 2 }),
            });
          }
        }
      }

      // VIP round tables at back
      const vipTables = Math.floor(numTables * 0.2);
      for (let i = 0; i < vipTables; i++) {
        const x = snapToGrid(-200 + i * 200);
        const y = snapToGrid(halfHeight - 200);

        if (Math.abs(x) < halfWidth - 100) {
          tables.push({
            id: `table-${tableId++}`,
            typeId: "custom-6-seat-round",
            x,
            y,
            rotation: 0,
            assignedCount: faker.number.int({ min: 4, max: 6 }),
          });
        }
      }
      break;
    }

    case "retreat": {
      // Small group tables in clusters
      const clusters = Math.ceil(numTables / 3);

      for (let cluster = 0; cluster < clusters; cluster++) {
        const clusterX = snapToGrid(-halfWidth + 200 + cluster * 250);
        const clusterY = snapToGrid(-halfHeight + 200);

        for (let table = 0; table < 3 && tableId <= numTables; table++) {
          const offset = table * 120;
          const x = clusterX;
          const y = clusterY + offset;

          if (x < halfWidth - 100 && y < halfHeight - 100) {
            tables.push({
              id: `table-${tableId++}`,
              typeId: faker.helpers.arrayElement([
                "custom-4-seat-round",
                "custom-6-seat-round",
              ]),
              x,
              y,
              rotation: 0,
              assignedCount: faker.number.int({ min: 3, max: 6 }),
            });
          }
        }
      }
      break;
    }

    case "party": {
      // Casual mix of round and rectangular tables
      for (let i = 0; i < numTables; i++) {
        const x = snapToGrid(
          faker.number.int({
            min: -halfWidth + 150,
            max: halfWidth - 150,
          }),
        );
        const y = snapToGrid(
          faker.number.int({
            min: -halfHeight + 150,
            max: halfHeight - 150,
          }),
        );

        tables.push({
          id: `table-${tableId++}`,
          typeId: faker.helpers.arrayElement([
            "custom-4-seat-round",
            "custom-6-seat-round",
            "custom-4-seat-rect",
          ]),
          x,
          y,
          rotation: faker.number.int({ min: 0, max: 3 }) * 90,
          assignedCount: faker.number.int({ min: 2, max: 6 }),
        });
      }
      break;
    }

    default: {
      // Default grid layout
      const defaultTablesPerRow = Math.ceil(Math.sqrt(numTables));
      const defaultSpacing = 180;

      for (
        let row = 0;
        row < defaultTablesPerRow && tableId <= numTables;
        row++
      ) {
        for (
          let col = 0;
          col < defaultTablesPerRow && tableId <= numTables;
          col++
        ) {
          const x = snapToGrid(-halfWidth + 200 + col * defaultSpacing);
          const y = snapToGrid(-halfHeight + 200 + row * defaultSpacing);

          if (x < halfWidth - 100 && y < halfHeight - 100) {
            tables.push({
              id: `table-${tableId++}`,
              typeId: faker.helpers.arrayElement([
                "custom-4-seat-round",
                "custom-6-seat-round",
                "custom-4-seat-rect",
              ]),
              x,
              y,
              rotation: 0,
              assignedCount: faker.number.int({ min: 2, max: 6 }),
            });
          }
        }
      }
    }
  }

  return tables;
}

function generateCustomTables(): CustomTable[] {
  const customTables: CustomTable[] = [];

  // Standard round tables with consistent, professional colors
  const roundCapacities = [2, 4, 6, 8];
  const roundColors = {
    fill: "#f8fafc", // Light blue-gray
    stroke: "#3b82f6", // Blue
  };

  roundCapacities.forEach((capacity) => {
    customTables.push({
      id: `custom-${capacity}-seat-round`,
      name: `${capacity}-Seat Round Table`,
      kind: "round",
      capacity,
      width:
        capacity === 2 ? 60 : capacity === 4 ? 80 : capacity === 6 ? 100 : 120,
      height:
        capacity === 2 ? 60 : capacity === 4 ? 80 : capacity === 6 ? 100 : 120,
      fill: roundColors.fill,
      stroke: roundColors.stroke,
    });
  });

  // Standard rectangle tables with consistent colors
  const rectCapacities = [2, 4, 6, 8];
  const rectColors = {
    fill: "#fef2f2", // Light red
    stroke: "#ef4444", // Red
  };

  rectCapacities.forEach((capacity) => {
    customTables.push({
      id: `custom-${capacity}-seat-rect`,
      name: `${capacity}-Seat Rectangle Table`,
      kind: "rect",
      capacity,
      width:
        capacity === 2
          ? 100
          : capacity === 4
            ? 140
            : capacity === 6
              ? 180
              : 200,
      height:
        capacity === 2 ? 50 : capacity === 4 ? 70 : capacity === 6 ? 80 : 90,
      fill: rectColors.fill,
      stroke: rectColors.stroke,
    });
  });

  // Specialty tables
  customTables.push(
    {
      id: "custom-cocktail-round",
      name: "Cocktail Round Table",
      kind: "round",
      capacity: 4,
      width: 70,
      height: 70,
      fill: "#f0fdf4", // Light green
      stroke: "#22c55e", // Green
    },
    {
      id: "custom-buffet-rect",
      name: "Buffet Table",
      kind: "rect",
      capacity: 0, // Serving table
      width: 240,
      height: 80,
      fill: "#fffbeb", // Light amber
      stroke: "#f59e0b", // Amber
    },
    {
      id: "custom-registration-rect",
      name: "Registration Table",
      kind: "rect",
      capacity: 2,
      width: 160,
      height: 60,
      fill: "#faf5ff", // Light purple
      stroke: "#a855f7", // Purple
    },
  );

  return customTables;
}

function generateFloorplanImages(projectIndex: number): FloorplanImage[] {
  const availableFloorplans = [
    "/images/floorplan1.png",
    "/images/floorplan2.png",
    "/images/floorplan3.png",
  ];

  // 85% chance of having a floorplan image for more realistic layouts
  if (Math.random() > 0.15) {
    const floorplanSrc =
      availableFloorplans[projectIndex % availableFloorplans.length];

    return [
      {
        id: `floorplan-bg-${projectIndex + 1}`,
        src: floorplanSrc,
        alt: `Floorplan background for project ${projectIndex + 1}`,
        transform: {
          width: faker.number.int({ min: 800, max: 1200 }),
          height: faker.number.int({ min: 600, max: 900 }),
          scaleX: faker.number.float({ min: 0.9, max: 1.1, fractionDigits: 2 }),
          scaleY: faker.number.float({ min: 0.9, max: 1.1, fractionDigits: 2 }),
          rotation: faker.number.int({ min: -5, max: 5 }),
          x: faker.number.int({ min: -100, max: 100 }),
          y: faker.number.int({ min: -100, max: 100 }),
        },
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
      org_id: null,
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
        walls: generateRoomWalls(template.layoutType),
        tables: generateTablesForLayout(
          template.layoutType,
          template.expectedGuests,
        ),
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
console.log(`Generated ${projects.length} realistic projects to ${outPath}`);
console.log("\nProject layouts generated:");
projects.forEach((project, i) => {
  console.log(
    `${i + 1}. ${project.title} (${eventTemplates[i % eventTemplates.length].layoutType}) - ${project.floorplandata.tables.length} tables, ${project.floorplandata.walls.length} walls`,
  );
});
