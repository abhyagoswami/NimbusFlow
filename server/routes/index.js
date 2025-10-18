var express = require("express");
var router = express.Router();
var { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();
const bcrypt = require("bcrypt");
const SALT_ROUNDS = require("../constants/salt-rounds");
const generateGuests = require("../scripts/generateGuests");
const generateProjects = require("../scripts/generateRealisticProjects");

router.get("/health", (req, res) => {
  res.json({ status: "OK", timestamp: new Date().toISOString() });
});

router.get("/test", async (req, res) => {
  const newUser = await prisma.users.create({
    data: {
      id: "00000000-0000-0000-0000-000000000000",
      name: "Test user 1",
      email: "test-user@example.com",
      password: bcrypt.hashSync("password", SALT_ROUNDS),
    },
  });

  const projectIds = [
    "11111111-1111-1111-1111-111111111111",
    "44444444-4444-4444-4444-444444444444",
    "55555555-5555-5555-5555-555555555555",
  ];

  await prisma.events.createMany({
    data: projectIds.map((id) => ({
      id: id,
      title: "Test Project",
      description: "This is a test project.",
      status: "archived",
    })),
  });

  const newProjects = await prisma.events.findMany();

  const newMember = await prisma.event_members.create({
    data: {
      event_id: "11111111-1111-1111-1111-111111111111",
      user_id: "00000000-0000-0000-0000-000000000000",
    },
  });

  const guestIds = [
    "22222222-2222-2222-2222-222222222222",
    "77777777-7777-7777-7777-777777777777",
    "88888888-8888-8888-8888-888888888888",
  ];

  await prisma.guests.createMany({
    data: guestIds.map((id) => ({
      id: id,
      name: "Test Guest",
      email: "test-guest@example.com",
      event_id: "11111111-1111-1111-1111-111111111111",
    })),
  });

  const newGuests = await prisma.guests.findMany();

  const newDependant = await prisma.guest_dependants.create({
    data: {
      id: "33333333-3333-3333-3333-333333333333",
      parent_id: "22222222-2222-2222-2222-222222222222",
    },
  });

  res.json({
    message: "Database connection successful, data added.",
    insterted: [
      {
        users: newUser,
        projects: newProjects,
        members: newMember,
        guests: newGuests,
        dependants: newDependant,
      },
    ],
  });
});

router.get("/seed", async (req, res) => {
  projects = await generateProjects(5);
  await prisma.events.createMany({
    data: projects,
  });

  guests = await generateGuests(30);
  await prisma.guests.createMany({
    data: guests,
  });

  res.json({ projects: projects, guests: guests });
});

// Deletes all data from the database - for testing purposes only
router.delete("/purge", async (req, res) => {
  await prisma.guests.deleteMany({});
  await prisma.events.deleteMany({});
  await prisma.users.deleteMany({});

  res.json({ message: "Database purged." });
});

module.exports = router;
