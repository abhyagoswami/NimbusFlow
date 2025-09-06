var express = require('express');
var router = express.Router();
var { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// TODO:
//   - Implement proper saving of floorplans
//   - Handle errors (return not found json rather than error)
//     - Not found errors from prisma
//     - Invalid inputs

const httpError = (status, message) =>
  Object.assign(new Error(message), { status });

router.get('/health', (req, res) => {
    res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

router.get('/test', async (req, res) => {
  const newUser = await prisma.users.create({
      data: {
          id: "00000000-0000-0000-0000-000000000000",
          full_name: "Test user 1",
          email: `test-user@example.com`
      }
  });

  const newProject = await prisma.events.create({
      data: {
        id: "11111111-1111-1111-1111-111111111111",
        title: "Test Project 1",
        description: "This is a test project",
        status: "archived"
      }
  });

  const newGuest = await prisma.guests.create({
      data: {
          id: "22222222-2222-2222-2222-222222222222",
          name: "Test Guest 1",
          email: `test-guest@example.com`,
          event_id: newProject.id
      }
  });

  res.json({
      message: "Database connection successful, data added.",
      insterted: [newUser, newProject, newGuest]
  });
});

router.get('/purge', async (req, res) => {
  // Deletes all data from the database - for testing purposes only
  await prisma.guests.deleteMany({});
  await prisma.events.deleteMany({});
  await prisma.users.deleteMany({});
  
  res.json({ message: "Database purged." });
});

router.get('/guests', async (req, res) => {
  const fetchedGuests = await prisma.guests.findMany();
  res.json(fetchedGuests);
})

router.get('/guest/:id', async (req, res) => {
  const { id } = req.params;  // maybe change to req.body
  const guest = await prisma.guests.findUnique({
    where: { id: id }
  });
  res.json(guest);
})

router.put('/guest/:id', async (req, res) => {
  const eventId = req.body.eventId;  // Check validity?
  const guestCount = req.body.numberOfGuests;  // If >1, process guestList?

  if (guestCount) {
    throw httpError(400, "Updating guest count not supported.");
  }

  if (eventId) {
    const event = await prisma.events.findUnique({
      where: { id: eventId }
    });

    if (!event) {
      throw httpError(400, 'Invalid event id.');
    }
  }

  // Process lists
  const tags = req.body.tags ? JSON.parse(req.body.tags) : [];
  const constraints = req.body.constraints ? JSON.parse(req.body.constraints) : [];

  const { id } = req.params;
  const updatedGuest = await prisma.guests.update({
    where: { id: id },
    data: {
      name: req.body.name,
      email: req.body.email,
      status: req.body.status,
      tags,
      constraints,
      notes: req.body.notes,
      role: req.body.role,
      guest_count: guestCount,
      event_id: eventId
    }
  });
  res.json({
    message: "Guest updated successfully",
    updated: updatedGuest
  });
});

router.post('/guest', async (req, res) => {
  const name = req.body.name;
  const eventId = req.body.eventId;  // Check validity?
  const guestCount = parseInt(req.body.numberOfGuests);  // If >1, process guestList?
  const guestList = req.body.guestList ? JSON.parse(req.body.guestList) : [];

  if (guestCount > 1) {
    if (guestList.length !== guestCount - 1) {
      throw httpError(400, 'Guest list length does not match number of guests specified.');
    }
  }

  if (!name || !eventId) {
    throw httpError(400, 'Guest name and valid event ID must be provided.')
  }

  if (eventId) {
    const event = await prisma.events.findUnique({
      where: { id: eventId }
    });

    if (!event) {
      throw httpError(400, 'Invalid event id.');
    }
  }

  // Process lists
  const tags = req.body.tags ? JSON.parse(req.body.tags) : [];
  const constraints = req.body.constraints ? JSON.parse(req.body.constraints) : [];

  const newGuest = await prisma.guests.create({
    data: {
      name,
      email: req.body.email,
      status: req.body.status,
      tags,
      constraints,
      notes: req.body.notes,
      role: req.body.role,
      guest_count: guestCount,
      event_id: eventId
    }
  });

  if (guestCount > 1) {
    // Test this
    const guestList = req.body.guestList ? JSON.parse(req.body.guestList) : [];

    for (const guest of guestList) {
      await prisma.guests.create({
        data: guest,
      });
    }
  }

  res.status(201).json({
    message: 'Guest created successfully.',
    added: newGuest
  })
});

router.post('/guests', async (req, res) => {
  // Assumes that guests don't have +1s (numberOfGuests = 1)
  const guests = req.body.guests; // expects an array of guests

  if (!Array.isArray(guests) || guests.length === 0) {
    throw new Error("Guests list must be provided.");
  }

  for (const guest of guests) {

    if (!guest.name || !guest.eventId) {
      throw httpError(400, "Each guest must have a name and valid event ID.");
    }

    if (guest.numberOfGuests > 1) {
      throw httpError(400, "Guest count >1 not supported in bulk guest creation.");
    }
  }

  const created = await prisma.guests.createMany({
    data: guests.map(g => ({
      name: g.name,
      email: g.email,
      status: g.status,
      tags: g.tags,
      constraints: g.constraints,
      notes: g.notes,
      role: g.role,
      guest_count: g.numberOfGuests,
      event_id: g.eventId,
    })),
    skipDuplicates: true,
  });

  res.status(201).json({ Status: 'Guests successfully created', count: created.count });
})

router.delete('/guest/:id', async (req, res) => {
  const { id } = req.params;  // maybe change to req.body
  const guest = await prisma.guests.delete({
    where: { id: id }
  });
  res.json({message: 'Guest successfully deleted.'});
})

router.delete('/guests', async (req, res) =>{
  const guests = req.body.guests; // expects an array of guest ids

  if (!Array.isArray(guests) || guests.length === 0) {
    throw new Error("Guests list must be provided.");
  }

  deleted = await prisma.guests.findMany({
    where: {
      id: {
        in: guests
      }
    }
  });

  await prisma.guests.deleteMany({
    where: {
      id: {
        in: guests
      }
    }
  });

  res.json({message: `Successfully deleted ${deleted.length || 0} guests`})
})

router.get('/projects', async (req, res) => {
  const fetchedProjects = await prisma.events.findMany();
  res.json(fetchedProjects);
});

router.get('/projects/:id', async (req, res) => {
  const { id } = req.params;
  const project = await prisma.events.findUnique({
      where: { id: id }
  });
  res.json(project);
});

router.put('/project/:id', async (req, res) => {
  const { id } = req.params;
  const updatedProject = await prisma.events.update({
      where: { id: id },
      data: {
          title: req.body.title,
          description: req.body.description,
          status: req.body.status,
          members: req.body.members,
          floorplanData: req.body.floorplanData,
          active_at: new Date(),
          updated_at: new Date()
      }
  });
  res.json({
      message: "Project updated successfully",
      updated: updatedProject
  });
});

router.post('/project', async (req, res) => {
  if (!req.body.title) {
    throw httpError(400, "Project title must be provided.");
  }

  const newProject = await prisma.events.create({
      data: {
        title: req.body.title,
        description: req.body.description,
        status: req.body.status,
        members: req.body.members,
        floorplanData: req.body.floorplanData
      }
  });

  res.json({
    message: "Project created successfully",
    inserted: newProject
  });
});

router.post('/projects', async (req, res) => {
  const projects = req.body.projects; // expects an array of projects

  if (!Array.isArray(projects) || projects.length === 0) {
    throw new Error("Projects list must be provided.");
  }

  const created = await prisma.events.createMany({
    data: projects.map(p => ({
      title: p.title,
      description: p.description,
      status: p.status,
      members: p.members,
      floorplanData: p.floorplanData
    })),
    skipDuplicates: true,
  });

  res.status(201).json({ Status: 'Projects successfully created', count: created.count });
});

router.delete('/project/:id', async (req, res) => {
  const { id } = req.params;  // maybe change to req.body
  const project = await prisma.events.delete({
    where: { id: id }
  });
  res.json({ message: 'Project successfully deleted.' });
});

router.delete('/projects', async (req, res) => {
  const projects = req.body.projects; // expects an array of project ids

  if (!Array.isArray(projects) || projects.length === 0) {
    throw new Error("Projects list must be provided.");
  }

  deleted = await prisma.events.deleteMany({
    where: {
      id: {
        in: projects
      }
    }
  });

  await prisma.events.deleteMany({
    where: {
      id: {
        in: projects
      }
    }
  });

  res.json({ message: `Successfully deleted ${deleted.length || 0} projects` })
})

module.exports = router;
