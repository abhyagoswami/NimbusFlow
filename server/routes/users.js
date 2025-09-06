var express = require('express');
var router = express.Router();
var { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

router.get('/', async (req, res) => {
  const fetchedUsers = await prisma.users.findMany();
  res.json(fetchedUsers);
});

router.get('/:id', async (req, res) => {
  const { id } = req.params;
  const user = await prisma.users.findUnique({
    where: { id: id }
  });
  res.json(user);
});

module.exports = router;
