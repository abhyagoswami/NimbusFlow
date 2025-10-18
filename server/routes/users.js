var express = require("express");
var router = express.Router();
var { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();
const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  host: process.env.MAILJET_HOST,
  port: process.env.MAILJET_PORT,
  auth: {
    user: process.env.MAILJET_API_KEY,
    pass: process.env.MAILJET_SECRET_KEY,
  },
});
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const crypto = require("crypto");
const authorization = require("../middleware/authorization");
const httpError = require("../helpers/http-error");
const RESPONSE = require("../constants/status-codes");
const SALT_ROUNDS = require("../constants/salt-rounds");

router.post("/register", async (req, res) => {
  const { email, password, name, role, phone } = req.body;

  if (!email || !password || !name) {
    throw httpError(
      RESPONSE.BAD_REQUEST,
      "Email, password and name are required",
    );
  }

  const existingUser = await prisma.users.findUnique({ where: { email } });
  if (existingUser) {
    throw httpError(RESPONSE.CONFLICT, "User with this email already exists");
  }

  const hashedPassword = bcrypt.hashSync(password, SALT_ROUNDS);

  const newUser = await prisma.users.create({
    data: {
      email,
      password: hashedPassword,
      name,
      role,
      phone,
    },
  });

  res.status(RESPONSE.CREATED).json({
    id: newUser.id,
    email: newUser.email,
    name: newUser.name,
    role: newUser.role,
    phone: newUser.phone,
  });
});

router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    throw httpError(RESPONSE.BAD_REQUEST, "Email and password are required");
  }

  const user = await prisma.users.findUnique({ where: { email } });

  if (!user) {
    throw httpError(RESPONSE.UNAUTHORIZED, "Invalid email or password");
  }

  const passwordMatch = await bcrypt.compare(password, user.password);
  if (!passwordMatch) {
    throw httpError(RESPONSE.UNAUTHORIZED, "Invalid email or password");
  }

  token = jwt.sign(
    { userId: user.id, email: user.email },
    process.env.JWT_SECRET,
    { expiresIn: "2h" },
  );

  // Store a hashed token (might not be needed)
  // Hash of tokens dont need SALT since they are collision resistant
  const hashedToken = crypto.createHash("sha256").update(token).digest("hex");
  await prisma.users.update({
    where: { id: user.id },
    data: { token: hashedToken },
  });

  res.json({ token });
});

router.post("/logout", authorization, async (req, res) => {
  await prisma.users.update({
    where: { id: req.user.id },
    data: { token: null },
  });

  res.json({ message: "Logged out successfully" });
});

router.delete("/user/:id", authorization, async (req, res) => {
  const { id } = req.params;

  // Check if the user is authorized to delete this user
  if (req.user.id !== id) {
    return res.status(RESPONSE.FORBIDDEN).json({ message: "Forbidden" });
  }

  await prisma.users.delete({
    where: { id: id },
  });

  res.json({ message: "User deleted successfully" });
});

// For testing only
router.get("/users", async (req, res) => {
  const fetchedUsers = await prisma.users.findMany();
  res.json(fetchedUsers);
});

router.get("/me", authorization, async (req, res) => {
  const user = await prisma.users.findUnique({
    where: { id: req.user.id },
    select: {
      id: true,
      email: true,
      name: true,
      role: true,
      phone: true,
      created_at: true,
    },
  });

  if (!user) {
    throw httpError(RESPONSE.NOT_FOUND, "User not found");
  }

  res.json(user);
});

router.get("/user/:id", async (req, res) => {
  const { id } = req.params;
  const user = await prisma.users.findUnique({
    where: { id: id },
  });
  res.json(user);
});

router.post("/send-email", async (req, res) => {
  try {
    const { to, subject, text, html } = req.body;
    const mailOptions = {
      from: process.env.MAILJET_SENDER_EMAIL,
      to,
      subject,
    };

    if (text) mailOptions.text = text;
    if (html) mailOptions.html = html;

    await transporter.sendMail(mailOptions);
    res.status(200).json({ message: "Email sent successfully" });
  } catch (error) {
    console.error("Error sending email:", error);
  }
});

router.post("/send-bulk-emails", async (req, res) => {
  try {
    const { recipients } = req.body;
    await Promise.all(
      recipients.map((to) => {
        transporter.sendMail({
          from: process.env.MAILJET_SENDER_EMAIL,
          to,
          subject: "Booking confirmation",
          text: "The unique code will come here",
        });
      }),
    );
    res.status(200).json({ sent: recipients.length });
  } catch (error) {
    console.error("Error sending bulk emails:", error);
  }
});

module.exports = router;
