const express = require("express");
const errorHandler = require("./middlewares/error.middleware");
const cors = require("cors");

const app = express();

app.use(express.json());
app.use(cors());
app.use(errorHandler);

const userRoutes = require("./routes/user.route.js");
const taskRoutes = require("./routes/tasks.route.js");

app.use("/api/users", userRoutes);
app.use("/api/tasks", taskRoutes);

app.get("/", (req, res) => {
  res.send("Smart Task API is running");
});

export default app;