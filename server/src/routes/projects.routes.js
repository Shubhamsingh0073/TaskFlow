import { createProject, getAllProjects } from "../controllers/projects.controller.js"
import { Router } from "express"
import {verifyJWT} from '../middlewares/auth.middleware.js'


const router = Router()


router.route("/create-project").post(
    verifyJWT,createProject
)


router.route("/all-projects").get(
    verifyJWT,getAllProjects
)


export default router