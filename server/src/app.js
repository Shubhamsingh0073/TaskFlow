import express from 'express'
import cookieParser from 'cookie-parser'
import cors from 'cors'


const app = express()
app.use(cors({
    origin:"http://localhost:5173",
    credentials:true
}))

app.use(express.json({limit:"16kb"}))
app.use(express.urlencoded({extended:true,limit:"16kb"}))
app.use(cookieParser())
app.disable("etag");



// Users Routes
import usersRouter from './routes/users.routes.js'


app.use("/api/v1/users/auth",usersRouter)


// project Routes
import projectsRouter from './routes/projects.routes.js'

app.use("/api/v1/projects",projectsRouter)

// workspace Routes
import workspaceRouter from './routes/workspace.routes.js'

app.use("/api/v1/workspace",workspaceRouter)


export default app