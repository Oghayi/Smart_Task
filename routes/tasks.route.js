import { Router } from 'express';
import { createTask, getTasks, updateTask, deleteTask } from '../controllers/tasks.controller.js';

const router = Router();

router.route("/create").post(createTask);
router.route("/getTasks").get(getTasks);
router.route("/update/:id").patch(updateTask);
router.route("/delete/:id").delete(deleteTask);

export default router;