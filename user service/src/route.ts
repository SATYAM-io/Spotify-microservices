import express from "express";
import { loginUser, registerUser, myProfile } from "./controller.js";
import { isAtuh } from "./middleware.js";

const router = express.Router();

router.post("/user/register", registerUser);
router.post("/user/login", loginUser);
router.get("/user/me", isAtuh, myProfile);

export default router;
