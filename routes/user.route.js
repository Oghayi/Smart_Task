import { Router } from "express"
import { registerUser, loginUser, profile } from "../controllers/user.controller.js"

const router = Router();

router.route("/register").post(registerUser);
router.route("/login").post(loginUser);
router.route("/profile").get(profile);

export default router;