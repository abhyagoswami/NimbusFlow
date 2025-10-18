var express = require("express");
var router = express.Router();
var { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();
const authorization = require("../middleware/authorization");
const RESPONSE = require("../constants/status-codes");
const httpError = require("../helpers/http-error");
const checkArray = require("../helpers/check-valid-array");

router.get("/projects", async (req, res) => {
  const fetchedProjects = await prisma.events.findMany();
  res.json(fetchedProjects);
});

router.get("/project/:id", authorization, async (req, res) => {
  const { id } = req.params;
  const project = await prisma.events.findUnique({
    where: { id: id },
  });
  res.json(project);
});

router.get("/members/:id", authorization, async (req, res) => {
  const { id } = req.params;
  const members = await prisma.event_members.findMany({
    where: { event_id: id },
  });
  res.json(members);
});

router.put("/project/:id", authorization, async (req, res) => {
  const { id } = req.params;

  const members = req.body.members || [];

  for (const memberId of members) {
    const user = await prisma.users.findUnique({
      where: { id: memberId },
    });

    if (!user) {
      throw httpError(
        RESPONSE.BAD_REQUEST,
        `Invalid user ID in members list: ${memberId}`,
      );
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
      timezone: req.body.timezone,
      venue_name: req.body.venue_name,
      venue_address: req.body.venue_address,
      venue_info: req.body.venue_info,
      starts_at: req.body.start_date,
      ends_at: req.body.end_date,
      active_at: req.body.start_date || new Date(),
      settings: req.body.settings,
      floorplandata: req.body.floorplandata,
      updated_at: new Date(),
    },
  });

  floorplandata = req.body.floorplandata || null;

  if (floorplandata) {
    await prisma.floorplans.deleteMany({
      where: { event_id: id },
    });

    const newFloorplan = await prisma.floorplans.create({
      data: {
        event_id: updatedProject.id,
      },
    });

    if (floorplandata.walls) {
      for (let wall of floorplandata.walls) {
        await prisma.floorplan_walls.create({
          data: {
            floorplan_id: newFloorplan.id,
            wall_number: wall.wallNumber,
            start_x: wall.start.x,
            start_y: wall.start.y,
            end_x: wall.end.x,
            end_y: wall.end.y,
            colour: wall.colour,
          },
        });
      }
    }

    if (floorplandata.tables) {
      for (let table of floorplandata.tables) {
        table = await prisma.floorplan_tables.create({
          data: {
            floorplan_id: newFloorplan.id,
            label: table.label,
            typeid: table.typeId,
            seats: table.seats || 4, // Needs to be discussed, how do i know seats
            x: table.x,
            y: table.y,
            rotation: table.rotation,
          },
        });
      }
    }

    if (floorplandata.customTables) {
      for (let table of floorplandata.customTables) {
        table = await prisma.floorplan_custom_tables.create({
          data: {
            floorplan_id: newFloorplan.id,
            name: table.name,
            kind: table.kind,
            capacity: table.capacity,
            width: table.width,
            height: table.height,
            fill: table.fill,
            stroke: table.stroke,
          },
        });
      }
    }

    if (floorplandata.texts) {
      for (let text of floorplandata.texts) {
        text = await prisma.floorplan_texts.create({
          data: {
            floorplan_id: newFloorplan.id,
            text: text.text,
            fontsize: text.fontSize,
            fontfamily: text.fontFamily,
            fill: text.fill,
            rotation: text.rotation,
            x: text.x,
            y: text.y,
            width: text.width,
            height: text.height,
          },
        });
      }
    }
  }

  res.json(updatedProject);
});

router.patch("/project/:id", authorization, async (req, res) => {
  const { id } = req.params;

  const updatedProject = await prisma.events.update({
    where: { id: id },
    data: {
      floorplandata: req.body,
    },
  });

  const floorplandata = req.body || null;

  // Delete old floorplan data
  await prisma.floorplans.deleteMany({
    where: { event_id: id },
  });

  const newFloorplan = await prisma.floorplans.create({
    data: {
      event_id: updatedProject.id,
    },
  });

  if (floorplandata.walls) {
    for (let wall of floorplandata.walls) {
      await prisma.floorplan_walls.create({
        data: {
          floorplan_id: newFloorplan.id,
          wall_number: wall.wallNumber,
          start_x: wall.start.x,
          start_y: wall.start.y,
          end_x: wall.end.x,
          end_y: wall.end.y,
          colour: wall.colour,
        },
      });
    }
  }

  if (floorplandata.tables) {
    for (let table of floorplandata.tables) {
      table = await prisma.floorplan_tables.create({
        data: {
          floorplan_id: newFloorplan.id,
          label: table.label,
          typeid: table.typeId,
          seats: table.seats || 4, // Needs to be discussed, how do i know seats
          x: table.x,
          y: table.y,
          rotation: table.rotation,
        },
      });
    }
  }

  if (floorplandata.customTables) {
    for (let table of floorplandata.customTables) {
      table = await prisma.floorplan_custom_tables.create({
        data: {
          floorplan_id: newFloorplan.id,
          name: table.name,
          kind: table.kind,
          capacity: table.capacity,
          width: table.width,
          height: table.height,
          fill: table.fill,
          stroke: table.stroke,
        },
      });
    }
  }

  if (floorplandata.texts) {
    for (let text of floorplandata.texts) {
      text = await prisma.floorplan_texts.create({
        data: {
          floorplan_id: newFloorplan.id,
          text: text.text,
          fontsize: text.fontSize,
          fontfamily: text.fontFamily,
          fill: text.fill,
          rotation: text.rotation,
          x: text.x,
          y: text.y,
          width: text.width,
          height: text.height,
        },
      });
    }
  }

  res.json(updatedProject);
});

router.post("/project", authorization, async (req, res) => {
  if (!req.body.title) {
    throw httpError(RESPONSE.BAD_REQUEST, "Project title must be provided.");
  }

  const members = req.body.members || [];
  const floorplandata = req.body.floorplandata || null;

  for (const memberId of members) {
    const user = await prisma.users.findUnique({
      where: { id: memberId },
    });

    if (!user) {
      throw httpError(
        RESPONSE.BAD_REQUEST,
        `Invalid user ID in members list: ${memberId}`,
      );
    }
  }

  const newProject = await prisma.events.create({
    data: {
      title: req.body.title,
      description: req.body.description,
      status: req.body.status,
      timezone: req.body.timezone,
      // owner_id: req.user.id,
      venue_name: req.body.venue_name,
      venue_address: req.body.venue_address,
      venue_info: req.body.venue_info,
      starts_at: req.body.start_date,
      ends_at: req.body.end_date,
      active_at: req.body.start_date || new Date(),
      settings: req.body.settings,
      floorplandata,
    },
  });

  if (floorplandata) {
    const newFloorplan = await prisma.floorplans.create({
      data: {
        event_id: newProject.id,
      },
    });

    if (floorplandata.walls) {
      for (let wall of floorplandata.walls) {
        await prisma.floorplan_walls.create({
          data: {
            floorplan_id: newFloorplan.id,
            wall_number: wall.wallNumber,
            start_x: wall.start.x,
            start_y: wall.start.y,
            end_x: wall.end.x,
            end_y: wall.end.y,
            colour: wall.colour,
          },
        });
      }
    }

    if (floorplandata.tables) {
      for (let table of floorplandata.tables) {
        table = await prisma.floorplan_tables.create({
          data: {
            floorplan_id: newFloorplan.id,
            label: table.label,
            typeid: table.typeId,
            seats: table.seats || 4, // Needs to be discussed, how do i know seats
            x: table.x,
            y: table.y,
            rotation: table.rotation,
          },
        });
      }
    }

    if (floorplandata.customTables) {
      for (let table of floorplandata.customTables) {
        table = await prisma.floorplan_custom_tables.create({
          data: {
            floorplan_id: newFloorplan.id,
            name: table.name,
            kind: table.kind,
            capacity: table.capacity,
            width: table.width,
            height: table.height,
            fill: table.fill,
            stroke: table.stroke,
          },
        });
      }
    }

    if (floorplandata.texts) {
      for (let text of floorplandata.texts) {
        text = await prisma.floorplan_texts.create({
          data: {
            floorplan_id: newFloorplan.id,
            text: text.text,
            fontsize: text.fontSize,
            fontfamily: text.fontFamily,
            fill: text.fill,
            rotation: text.rotation,
            x: text.x,
            y: text.y,
            width: text.width,
            height: text.height,
          },
        });
      }
    }
  }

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

router.post("/projects", authorization, async (req, res) => {
  let projects = req.body; // expects an array of projects

  for (const project of projects) {
    const members = project.members || [];

    for (const memberId of members) {
      const user = await prisma.users.findUnique({
        where: { id: memberId },
      });

      if (!user) {
        throw httpError(
          RESPONSE.BAD_REQUEST,
          `Invalid user ID in members list: ${memberId}`,
        );
      }
    }

    const newProject = await prisma.events.create({
      data: {
        title: project.title,
        description: project.description,
        status: project.status,
        timezone: project.timezone,
        owner_id: req.user.id,
        venue_name: project.venue_name,
        venue_address: project.venue_address,
        venue_info: project.venue_info,
        starts_at: project.starts_at,
        ends_at: project.ends_at,
        active_at: project.active_at || new Date(),
        settings: project.settings,
        floorplandata: project.floorplandata,
      },
    });

    floorplandata = project.floorplandata || null;

    if (floorplandata) {
      const newFloorplan = await prisma.floorplans.create({
        data: {
          event_id: newProject.id,
        },
      });

      if (floorplandata.walls) {
        for (let wall of floorplandata.walls) {
          await prisma.floorplan_walls.create({
            data: {
              floorplan_id: newFloorplan.id,
              wall_number: wall.wallNumber,
              start_x: wall.start.x,
              start_y: wall.start.y,
              end_x: wall.end.x,
              end_y: wall.end.y,
              colour: wall.colour,
            },
          });
        }
      }

      if (floorplandata.tables) {
        for (let table of floorplandata.tables) {
          table = await prisma.floorplan_tables.create({
            data: {
              floorplan_id: newFloorplan.id,
              label: table.label,
              typeid: table.typeId,
              seats: table.seats || 4, // Needs to be discussed, how do i know seats
              x: table.x,
              y: table.y,
              rotation: table.rotation,
            },
          });
        }
      }

      if (floorplandata.customTables) {
        for (let table of floorplandata.customTables) {
          table = await prisma.floorplan_custom_tables.create({
            data: {
              floorplan_id: newFloorplan.id,
              name: table.name,
              kind: table.kind,
              capacity: table.capacity,
              width: table.width,
              height: table.height,
              fill: table.fill,
              stroke: table.stroke,
            },
          });
        }
      }

      if (floorplandata.texts) {
        for (let text of floorplandata.texts) {
          text = await prisma.floorplan_texts.create({
            data: {
              floorplan_id: newFloorplan.id,
              text: text.text,
              fontsize: text.fontSize,
              fontfamily: text.fontFamily,
              fill: text.fill,
              rotation: text.rotation,
              x: text.x,
              y: text.y,
              width: text.width,
              height: text.height,
            },
          });
        }
      }
    }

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

router.delete("/project/:id", authorization, async (req, res) => {
  const { id } = req.params;
  const project = await prisma.events.delete({
    where: { id: id },
  });
  res.json({ message: "Project successfully deleted.", project });
});

router.delete("/projects", authorization, async (req, res) => {
  const projects = req.body.projects; // expects an array of project ids

  checkArray(projects);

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
