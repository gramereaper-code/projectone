const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const path = require("path");
const { readJson, writeJson } = require("../utils/fileStore");
const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");

const router = express.Router();
const usersPath = path.join(__dirname, "..", "data", "users.json");
const JWT_SECRET = process.env.JWT_SECRET || "dev_dowerglen_student_portal_secret_change_me";
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || "7d";

function sanitizeUser(user) {
  const { password, ...safeUser } = user;
  return safeUser;
}

function createToken(user) {
  return jwt.sign(
    {
      id: user.id,
      name: user.name,
      email: user.email,
      grade: user.grade,
      role: user.role,
    },
    JWT_SECRET,
    { expiresIn: JWT_EXPIRES_IN }
  );
}

async function createUser({ name, email, password, grade, role = "student" }) {
  if (!name || !email || !password || !grade) {
    const error = new Error("Name, email, password and grade are required");
    error.status = 400;
    throw error;
  }

  if (password.length < 6) {
    const error = new Error("Password must be at least 6 characters");
    error.status = 400;
    throw error;
  }

  const users = await readJson(usersPath, []);
  const normalizedEmail = email.trim().toLowerCase();
  const existingUser = users.find((user) => user.email.toLowerCase() === normalizedEmail);

  if (existingUser) {
    const error = new Error("A user with that email already exists");
    error.status = 409;
    throw error;
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const user = {
    id: Date.now().toString(),
    name: name.trim(),
    email: normalizedEmail,
    password: hashedPassword,
    grade: grade.trim(),
    role,
    createdAt: new Date().toISOString(),
  };

  users.push(user);
  await writeJson(usersPath, users);

  return user;
}

router.post("/register", async (req, res, next) => {
  try {
    const user = await createUser(req.body);
    const token = createToken(user);
    return res.status(201).json({ token, user: sanitizeUser(user) });
  } catch (error) {
    return next(error);
  }
});

router.post("/login", async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }

    const users = await readJson(usersPath, []);
    const user = users.find((item) => item.email.toLowerCase() === email.trim().toLowerCase());

    if (!user) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const passwordMatches = await bcrypt.compare(password, user.password);

    if (!passwordMatches) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const token = createToken(user);
    return res.json({ token, user: sanitizeUser(user) });
  } catch (error) {
    return next(error);
  }
});

router.get("/me", authMiddleware, async (req, res, next) => {
  try {
    const users = await readJson(usersPath, []);
    const user = users.find((item) => item.id === req.user.id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    return res.json({ user: sanitizeUser(user) });
  } catch (error) {
    return next(error);
  }
});

router.get("/students", authMiddleware, adminMiddleware, async (req, res, next) => {
  try {
    const users = await readJson(usersPath, []);
    const students = users
      .filter((user) => user.role === "student")
      .map(sanitizeUser)
      .sort((a, b) => a.name.localeCompare(b.name));

    return res.json(students);
  } catch (error) {
    return next(error);
  }
});

router.post("/students", authMiddleware, adminMiddleware, async (req, res, next) => {
  try {
    const user = await createUser({ ...req.body, role: "student" });
    return res.status(201).json({ user: sanitizeUser(user) });
  } catch (error) {
    return next(error);
  }
});

module.exports = router;
