var express = require("express");
var router = express.Router();
var { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();
const authorization = require("../middleware/authorization");
const RESPONSE = require("../constants/status-codes");
const httpError = require("../helpers/http-error");
const countMismatch = require("../helpers/count-mismatch");
const checkEvent = require("../helpers/check-valid-event");
const checkArray = require("../helpers/check-valid-array");

router.get("/guests", async (req, res) => {
  const fetchedGuests = await prisma.guests.findMany();
  res.json(fetchedGuests);
});

router.get("/guest/:id", authorization, async (req, res) => {
  const { id } = req.params;
  const guest = await prisma.guests.findUnique({
    where: { id: id },
  });
  res.json(guest);
});

router.get("/dependants/:id", authorization, async (req, res) => {
  const { id } = req.params;
  const dependants = await prisma.guest_dependants.findMany({
    where: { parent_id: id },
  });
  res.json(dependants);
});

router.put("/guest/:id", authorization, async (req, res) => {
  const event_id = req.body.event_id;
  const guest_count = parseInt(req.body.guest_count) || null;
  const guest_list = req.body.guest_list || [];

  countMismatch(guest_list, guest_count);

  if (event_id) {
    await checkEvent(event_id);
  }

  const { id } = req.params;
  const updatedGuest = await prisma.guests.update({
    where: { id: id },
    data: {
      name: req.body.name,
      email: req.body.email,
      status: req.body.status,
      tags: req.body.tags,
      dietary: req.body.dietary,
      disability: req.body.disability,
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
              dietary: guest.dietary,
              disability: guest.disability,
              notes: guest.notes,
            },
          });
        }
      }
    }
  }

  res.json(updatedGuest);
});

router.post("/guest", authorization, async (req, res) => {
  const name = req.body.name;
  const event_id = req.body.event_id;
  const guest_count = parseInt(req.body.guest_count || "1");
  const guest_list = req.body.guest_list || [];

  countMismatch(guest_list, guest_count);

  if (!name || !event_id) {
    throw httpError(
      RESPONSE.BAD_REQUEST,
      "Guest name and valid event ID must be provided.",
    );
  }

  await checkEvent(event_id);

  const newGuest = await prisma.guests.create({
    data: {
      name,
      email: req.body.email,
      status: req.body.status,
      tags: req.body.tags,
      dietary: req.body.dietary,
      disability: req.body.disability,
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
            dietary: guest.dietary,
            disability: guest.disability,
            notes: guest.notes,
          },
        });
      }
    }
  }

  res.status(201).json(newGuest);
});

router.post("/guests", authorization, async (req, res) => {
  const guests = req.body.guests; // expects an array of guests

  checkArray(guests);

  for (const guest of guests) {
    if (!guest.name || !guest.event_id) {
      throw httpError(
        RESPONSE.BAD_REQUEST,
        "Each guest must have a name and valid event ID.",
      );
    }

    await checkEvent(guest.event_id, guest.name);

    const guest_count = parseInt(guest.guest_count || "1");
    const guest_list = guest.guest_list || [];

    countMismatch(guest_list, guest_count);

    const newGuest = await prisma.guests.create({
      data: {
        name: guest.name,
        email: guest.email,
        status: guest.status,
        tags: guest.tags,
        dietary: guest.dietary,
        disability: guest.disability,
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
              dietary: guest.dietary,
              disability: guest.disability,
              notes: guest.notes,
            },
          });
        }
      }
    }
  }

  res
    .status(201)
    .json({ message: `${guests.length} guests successfully created` });
});

router.delete("/guest/:id", authorization, async (req, res) => {
  const { id } = req.params;
  const guest = await prisma.guests.delete({
    where: { id: id },
  });
  res.json({ message: "Guest successfully deleted." });
});

router.delete("/guests", authorization, async (req, res) => {
  const guests = req.body.guests; // expects an array of guest ids

  checkArray(guests);

  deleted = await prisma.guests.deleteMany({
    where: {
      id: {
        in: guests,
      },
    },
  });

  res.json({ message: `Successfully deleted ${deleted.count} guests` });
});

module.exports = router;
