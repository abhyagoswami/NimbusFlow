var express = require("express");
var router = express.Router();
var { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();
const httpError = require("../helpers/http-error")
const countMismatch = require("../helpers/count-mismatch")
const RESPONSE = require("../constants/status-codes")

// TODO:
//   - Add seed function for initial data (check faker.js)
//   - Add check-event-id to helpers
//   - Implement proper saving of floorplans in db
//   - Consolidate naming for events/projects
//   - Handle errors (return not found json rather than error)
//     - Not found errors from prisma
//     - Invalid inputs

router.get("/health", (req, res) => {
  res.json({ status: "OK", timestamp: new Date().toISOString() });
});

router.get("/test", async (req, res) => {
  const newUser = await prisma.users.create({
    data: {
      id: "00000000-0000-0000-0000-000000000000",
      full_name: "Test user 1",
      email: `test-user@example.com`,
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

router.delete("/purge", async (req, res) => {
  // Deletes all data from the database - for testing purposes only
  await prisma.guests.deleteMany({});
  await prisma.events.deleteMany({});
  await prisma.users.deleteMany({});

  res.json({ message: "Database purged." });
});

router.get("/guests", async (req, res) => {
  const fetchedGuests = await prisma.guests.findMany();
  res.json(fetchedGuests);
});

router.get("/guest/:id", async (req, res) => {
  const { id } = req.params;
  const guest = await prisma.guests.findUnique({
    where: { id: id },
  });
  res.json(guest);
});

router.get("/dependants/:id", async (req, res) => {
  const { id } = req.params;
  const dependants = await prisma.guest_dependants.findMany({
    where: { parent_id: id },
  });
  res.json(dependants);
});

router.put("/guest/:id", async (req, res) => {
  const event_id = req.body.event_id;
  const guest_count = parseInt(req.body.guest_count) || null;
  const guest_list = req.body.guest_list || [];

  countMismatch(guest_list, guest_count);

  if (event_id) {
    const event = await prisma.events.findUnique({
      where: { id: event_id },
    });

    if (!event) {
      throw httpError(RESPONSE.BAD_REQUEST, "Invalid event id.");
    }
  }

  const { id } = req.params;
  const updatedGuest = await prisma.guests.update({
    where: { id: id },
    data: {
      name: req.body.name,
      email: req.body.email,
      status: req.body.status,
      tags: req.body.tags,
      constraints: req.body.constraints,
      notes: req.body.notes,
      role: req.body.role,
      guest_count,
      event_id,
    },
  });

  if (guest_count) {
    // Delete existing +1s
    await prisma.guest_dependants.deleteMany({
      where: { parent_id: id },
    });

    // Repopulate +1s
    if (guest_count > 1) {
      if (guest_list.length === 0) {
        for (let i = 1; i < guest_count; i++) {
          await prisma.guest_dependants.create({
            data: {
              parent_id: updatedGuest.id,
            },
          });
        }
      } else {
        for (const guest of guest_list) {
          await prisma.guest_dependants.create({
            data: {
              parent_id: updatedGuest.id,
              name: guest.name,
              tags: guest.tags,
              constraints: guest.constraints,
              notes: guest.notes,
            },
          });
        }
      }
    }
  }

  res.json(updatedGuest);
});

router.post("/guest", async (req, res) => {
  const name = req.body.name;
  const event_id = req.body.event_id;
  const guest_count = parseInt(req.body.guest_count || "1");
  const guest_list = req.body.guest_list || [];

  countMismatch(guest_list, guest_count);

  if (!name || !event_id) {
    throw httpError(RESPONSE.BAD_REQUEST, "Guest name and valid event ID must be provided.");
  }

  if (event_id) {
    const event = await prisma.events.findUnique({
      where: { id: event_id },
    });

    if (!event) {
      throw httpError(RESPONSE.BAD_REQUEST, "Invalid event id.");
    }
  }

  const newGuest = await prisma.guests.create({
    data: {
      name,
      email: req.body.email,
      status: req.body.status,
      tags: req.body.tags,
      constraints: req.body.constraints,
      notes: req.body.notes,
      role: req.body.role,
      guest_count,
      event_id,
    },
  });

  // Save +1s if applicable
  if (guest_count > 1) {
    if (guest_list.length === 0) {
      for (let i = 1; i < guest_count; i++) {
        await prisma.guest_dependants.create({
          data: {
            parent_id: newGuest.id,
          },
        });
      }
    } else {
      for (const guest of guest_list) {
        await prisma.guest_dependants.create({
          data: {
            parent_id: newGuest.id,
            name: guest.name,
            tags: guest.tags,
            constraints: guest.constraints,
            notes: guest.notes,
          },
        });
      }
    }
  }

  res.status(201).json(newGuest);
});

router.post("/guests", async (req, res) => {
  const guests = req.body.guests; // expects an array of guests

  if (!Array.isArray(guests) || guests.length === 0) {
    throw new Error("Guests list must be provided.");
  }

  for (const guest of guests) {
    if (!guest.name || !guest.event_id) {
      throw httpError(RESPONSE.BAD_REQUEST, `Each guest must have a name and valid event ID.`);
    }

    if (guest.event_id) {
      const event = await prisma.events.findUnique({
        where: { id: guest.event_id },
      });

      if (!event) {
        throw httpError(RESPONSE.BAD_REQUEST, `Invalid event id for guest ${guest.name}.`);
      }
    }

    const guest_count = parseInt(guest.guest_count || "1");
    const guest_list = guest.guest_list || [];

    countMismatch(guest_list, guest_count);

    const newGuest = await prisma.guests.create({
      data: {
        name: guest.name,
        email: guest.email,
        status: guest.status,
        tags: guest.tags,
        constraints: guest.constraints,
        notes: guest.notes,
        role: guest.role,
        guest_count,
        event_id: guest.event_id,
      },
    });

    // Save +1s if applicable
    if (guest_count > 1) {
      if (guest_list.length === 0) {
        for (let i = 1; i < guest_count; i++) {
          await prisma.guest_dependants.create({
            data: {
              parent_id: newGuest.id,
            },
          });
        }
      } else {
        for (const guest of guest_list) {
          await prisma.guest_dependants.create({
            data: {
              parent_id: newGuest.id,
              name: guest.name,
              tags: guest.tags,
              constraints: guest.constraints,
              notes: guest.notes,
            },
          });
        }
      }
    }
  }

  res
    .status(201)
    .json({ message: `${guests.length} guests successfully created`});
});

router.delete("/guest/:id", async (req, res) => {
  const { id } = req.params;
  const guest = await prisma.guests.delete({
    where: { id: id },
  });
  res.json({ message: "Guest successfully deleted." });
});

router.delete("/guests", async (req, res) => {
  const guests = req.body.guests; // expects an array of guest ids

  if (!Array.isArray(guests) || guests.length === 0) {
    throw new Error("Guests list must be provided.");
  }

  deleted = await prisma.guests.deleteMany({
    where: {
      id: {
        in: guests,
      },
    },
  });

  res.json({ message: `Successfully deleted ${deleted.count} guests` });
});

router.get("/projects", async (req, res) => {
  const fetchedProjects = await prisma.events.findMany();
  res.json(fetchedProjects);
});

router.get("/project/:id", async (req, res) => {
  const { id } = req.params;
  const project = await prisma.events.findUnique({
    where: { id: id },
  });
  res.json(project);
});

router.get("/members/:id", async (req, res) => {
  const { id } = req.params;
  const members = await prisma.event_members.findMany({
    where: { event_id: id },
  });
  res.json(members);
});

router.put("/project/:id", async (req, res) => {
  const { id } = req.params;

  const members = req.body.members || [];

  for (const memberId of members) {
    const user = await prisma.users.findUnique({
      where: { id: memberId },
    });

    if (!user) {
      throw httpError(RESPONSE.BAD_REQUEST, `Invalid user ID in members list: ${memberId}`);
    }
  }

  if (members.length) {
    // Delete existing members
    await prisma.event_members.deleteMany({
      where: { event_id: id },
    });

    // Repopulate users with given user list
    await prisma.event_members.createMany({
      data: members.map((member) => ({
        event_id: id,
        user_id: member,
      })),
      skipDuplicates: true,
    });
  }

  const updatedProject = await prisma.events.update({
    where: { id: id },
    data: {
      title: req.body.title,
      description: req.body.description,
      status: req.body.status,
      floorplan_data: req.body.floorplan_data,
      active_at: new Date(),
      updated_at: new Date(),
    },
  });
  res.json(updatedProject);
});

router.post("/project", async (req, res) => {
  if (!req.body.title) {
    throw httpError(RESPONSE.BAD_REQUEST, "Project title must be provided.");
  }

  const members = req.body.members || [];

  for (const memberId of members) {
    const user = await prisma.users.findUnique({
      where: { id: memberId },
    });

    if (!user) {
      throw httpError(RESPONSE.BAD_REQUEST, `Invalid user ID in members list: ${memberId}`);
    }
  }

  const newProject = await prisma.events.create({
    data: {
      title: req.body.title,
      description: req.body.description,
      status: req.body.status,
      floorplan_data: req.body.floorplan_data,
    },
  });

  for (const memberId of members) {
    await prisma.event_members.create({
      data: {
        event_id: newProject.id,
        user_id: memberId,
      },
    });
  }

  res.json(newProject);
});

router.post("/projects", async (req, res) => {
  const projects = req.body.projects; // expects an array of projects

  if (!Array.isArray(projects) || projects.length === 0) {
    throw new Error("Projects list must be provided.");
  }

  for (const project of projects) {
    const members = project.members || [];

    for (const memberId of members) {
      const user = await prisma.users.findUnique({
        where: { id: memberId },
      });

      if (!user) {
        throw httpError(RESPONSE.BAD_REQUEST, `Invalid user ID in members list: ${memberId}`);
      }
    }

    const newProject = await prisma.events.create({
      data: {
        title: project.title,
        description: project.description,
        status: project.status,
        floorplan_data: project.floorplan_data,
      },
    });

    for (const memberId of members) {
      await prisma.event_members.create({
        data: {
          event_id: newProject.id,
          user_id: memberId,
        },
      });
    }
  }

  res
    .status(201)
    .json({ message: `${projects.length} projects successfully created` });
});

router.delete("/project/:id", async (req, res) => {
  const { id } = req.params;
  const project = await prisma.events.delete({
    where: { id: id },
  });
  res.json({ message: "Project successfully deleted." });
});

router.delete("/projects", async (req, res) => {
  const projects = req.body.projects; // expects an array of project ids

  if (!Array.isArray(projects) || projects.length === 0) {
    throw new Error("Projects list must be provided.");
  }

  deleted = await prisma.events.deleteMany({
    where: {
      id: {
        in: projects,
      },
    },
  });

  res.json({ message: `Successfully deleted ${deleted.count} projects` });
});

module.exports = router;
