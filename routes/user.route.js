const { Router } = require("express");
const { registerUser, loginUser, profile } = require("../controllers/user.controller");

const router = Router();

router.route("/register").post(registerUser);
router.route("/login").post(loginUser);
router.route("/profile").get(profile);

export default router;