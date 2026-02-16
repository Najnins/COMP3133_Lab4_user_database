const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();

const usersRouter = require("./routes/users");

const app = express();
app.use(express.json());

// Route
app.use("/users", usersRouter);

app.get("/", (req, res) => res.send("Lab4 Users API Running ✅"));

const PORT = process.env.PORT || 8081;

async function start() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("MongoDB connected ✅");
    app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
    console.log("ENV URI:", process.env.MONGODB_URI);
    Console.log("CONNECTED HOST:", mongoose.connection.host);
Console.log("CONNECTED DB:", mongoose.connection.db.databaseName);

  } catch (err) {
    console.error("MongoDB connection error ❌", err.message);
    process.exit(1);
  }
}

start();
