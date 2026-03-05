const express = require("express");
const app = express();

const studentRoutes = require("./routes/studentRoutes");

// middleware
app.use(express.json());

// routes
app.use("/students", studentRoutes);

// server
app.listen(3000, () => {
  console.log("Server running on port 3000");
});