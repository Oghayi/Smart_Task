const { Router } = require("express");
const { createTask, getTasks, updateTask, deleteTask } = require("../controllers/tasks.controller");

const router = Router();

router.route("/create").post(createTask);
router.route("/getTasks").get(getTasks);
router.route("/update/:id").patch(updateTask);
router.route("/delete/:id").delete(deleteTask);

export default router;