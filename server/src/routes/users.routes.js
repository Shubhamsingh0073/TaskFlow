import { users } from "../models/users.models.js";
import { Router } from "express";
import {registerUser,loginUser,logoutUser, refreshAccessToken, currentUser} from "../controllers/users.controller.js";
import { verifyJWT } from "../middlewares/auth.middleware.js";
import { createProject } from "../controllers/projects.controller.js";


const router = Router()

router.route("/register").post(
    registerUser
)


router.route("/login").post(
    loginUser
)


router.route("/logout").post(
    verifyJWT,logoutUser
)


router.route("/refresh-token").post(
    refreshAccessToken
)

router.route("/create-project").post(
    createProject
)

router.route("/current-user").get(
    verifyJWT,currentUser
)

export default router