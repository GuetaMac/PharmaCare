const express = require("express");
const cors = require("cors");
const { Pool } = require("pg");
const bcrypt = require("bcrypt");

const app = express();
const port = 5000;

app.use(cors());
app.use(express.json());

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "PharmaCare",
  password: "12345",
  port: 5432,
});

app.post("/login", async (req, res) => {
  const { email, password } = req.body;
  try {
    const result = await pool.query("SELECT * FROM users WHERE email=$1", [
      email,
    ]);
    if (result.rows.length === 0)
      return res.status(400).json({ message: "User not found" });

    const user = result.rows[0];
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch)
      return res.status(400).json({ message: "Invalid credentials" });

    res.json({ role: user.role, name: user.name, user_id: user.user_id });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// GET all branches
app.get("/api/branches", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM branch");
    res.json(result.rows);
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server Error");
  }
});

// CREATE a new user (pharmacist)
app.post("/api/users", async (req, res) => {
  try {
    const { name, email, password, role, branch_id } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);

    const query =
      "INSERT INTO users (name, email, password, role, branch_id) VALUES ($1, $2, $3, $4, $5)";
    await pool.query(query, [name, email, hashedPassword, role, branch_id]);

    res.status(201).json({ message: "User created successfully" });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ message: "Failed to create user" });
  }
});

// Update name & password
app.put("/api/users/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { name, password } = req.body;

    const hashedPassword = await bcrypt.hash(password, 10);

    await pool.query("UPDATE users SET name=$1, password=$2 WHERE user_id=$3", [
      name,
      hashedPassword,
      id,
    ]);

    res.json({ message: "User updated" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});
// GET pharmacists only
app.get("/api/users/pharmacists", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT user_id, name, email FROM users WHERE role = 'pharmacist'"
    );
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
