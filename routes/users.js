const express = require("express");
const User = require("../models/User");

const router = express.Router();

/**
 * POST /users
 * - Accepts either ONE user object or an ARRAY of users (for UsersData.json)
 */
router.post("/", async (req, res) => {
  try {
    const payload = req.body;

    // If an array is sent, insert many (useful for UsersData.json)
    if (Array.isArray(payload)) {
      const inserted = await User.insertMany(payload, {
        ordered: false,
        runValidators: true,
      });
      return res.status(201).json({
        message: "Users inserted successfully",
        count: inserted.length,
        data: inserted,
      });
    }

    // Otherwise insert one
    const created = await User.create(payload);
    return res.status(201).json({
      message: "User inserted successfully",
      data: created,
    });
  } catch (err) {
    // Mongoose validation errors
    if (err.name === "ValidationError") {
      const errors = Object.values(err.errors).map((e) => e.message);
      return res.status(400).json({ message: "Validation failed", errors });
    }

    // Duplicate key error (unique email)
    if (err.code === 11000) {
      return res.status(409).json({
        message: "Duplicate key error",
        errors: [`${Object.keys(err.keyValue).join(", ")} must be unique`],
      });
    }

    return res.status(500).json({ message: "Server error", error: err.message });
  }
});

module.exports = router;
