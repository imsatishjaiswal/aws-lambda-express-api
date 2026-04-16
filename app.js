const express = require("express");
const itemRoutes = require("./routes/itemRoutes");

const app = express();

app.use(express.json());

// Mount Routes
app.use("/items", itemRoutes);

// Generic Error Handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ success: false, error: "Server Error" });
});

module.exports = app;
