import { createWorkspace,getWorkspaces } from "../controllers/workspace.controller.js"
import { Router } from "express"
import {verifyJWT} from '../middlewares/auth.middleware.js'


const router = Router()


router.route("/create-workspace").post(
    verifyJWT,createWorkspace
)


router.route("/all-workspaces").get(
    verifyJWT,getWorkspaces
)


export default router