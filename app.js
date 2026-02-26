import express from "express";
import errorHandler from "./middlewares/error.middleware.js";
import cors from "cors";

const app = express();

app.use(express.json());
app.use(cors());
app.use(errorHandler);

import userRoutes from "./routes/user.route.js";
import taskRoutes from "./routes/tasks.route.js";

app.use("/api/users", userRoutes);
app.use("/api/tasks", taskRoutes);

app.get("/", (req, res) => {
  res.send("Smart Task API is running");
});

export default app;