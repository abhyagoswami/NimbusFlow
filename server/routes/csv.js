var express = require('express');
var router = express.Router();
var { PrismaClient } = require('@prisma/client');
var prisma = new PrismaClient();
const httpError = require("../helpers/http-error");

const ALLOWED_STATUS = ["invited", "accepted", "declined", "staff"];
const ALLOWED_ROLES = ["admin", "planner", "guest"];
const normalizeLower = (input) => {
  if (input == null) 
    return null;
  const s = String(input).trim();
  return s ? s.toLowerCase() : null;
};

const normalizeStringList = (value) => {
  if (Array.isArray(value)) {
    return value
      .map((item) => (item == null ? '' : String(item)))
      .map((item) => item.trim())
      .filter(Boolean);
  }

  if (typeof value === 'string') {
    const trimmed = value.trim();
    if (!trimmed) return [];

    try {
      const parsed = JSON.parse(trimmed);
      if (Array.isArray(parsed)) {
        return parsed
          .map((item) => (item == null ? '' : String(item)))
          .map((item) => item.trim())
          .filter(Boolean);
      }
    } catch (err) {
      // not JSON, fall back to comma separated parsing
    }

    return trimmed
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean);
  }

  if (value == null) {
    return [];
  }

  return [String(value).trim()].filter(Boolean);
};

// export placeholder csv template
router.get('/csv/template', (req, res) => {
  const headers = ['name', 'status', 'role', 'tags', 'dietary', 'disability', 'guests', 'email'];
  // create csv with argument to help Excel recognise it as UTF8
  const csv = '\uFEFF' + headers.join(',') + '\n'; // header-only template
  res.setHeader('Content-Type', 'text/csv; charset=utf-8');
  res.setHeader('Content-Disposition', 'attachment; filename="guest_import_template.csv"');
  res.setHeader('Cache-Control', 'no-store');
  res.status(200).send(csv);
});

// import with minimal parsing
router.post('/csv/upload', async (req, res) => {
  // redo so it's more clear
  const rows = req.body && req.body.guests;
  // row does not include event_id
  // must search in /hooks, /api, /types, and /services
  // There's a ton of Guest and Project files that have the same name

  if (!Array.isArray(rows) || rows.length === 0) {
    throw httpError(400, 'Request body must include a non-empty "guests" array.');
  }

  for (const current_row of rows) {
    if (!current_row || !current_row.name || !current_row.email) {
      throw httpError(400, 'Each guest must include at least "name", and "email".');
    }
    
    if (current_row.status && !ALLOWED_STATUS.includes(normalizeLower(current_row.status))) {
      throw httpError(400, `Invalid status "${current_row.status}" for guest "${current_row.name}". Allowed values are: invited, accepted, declined, staff.`);
    }

    if (current_row.role && !ALLOWED_ROLES.includes(normalizeLower(current_row.role))) {
      throw httpError(400, `Invalid role "${current_row.role}" for guest "${current_row.name}". Allowed values are: admin, guest, planner.`);
    }
  }

  try {
  const data = rows.map(row => ({
    name: row.name,
    status: normalizeLower(row.status) || "invited",
    role: normalizeLower(row.role) || "guest",
    email: row.email,
    event_id: row.event_id,
    tags: normalizeStringList(row.tags),
    dietary: normalizeStringList(row.dietary),
    disability: normalizeStringList(row.disability),
  }));

  var created = await prisma.guests.createMany({
    data,
    skipDuplicates: true
  });

  } catch (err) {
    console.error(err);
    throw httpError(500, 'Error while importing guests, please make sure the guest list file is filled out correctly.');
  }

  res.json({
    message: 'Guests imported successfully.',
    count: created.count
  });
});

module.exports = router;