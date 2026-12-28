import jwt from 'jsonwebtoken'
import asyncHandler from '../utils/asyncHandler.js'
import { users } from '../models/users.models.js'
import { apiErrors } from '../utils/apiErrors.js'


export const verifyJWT = asyncHandler(async(req,res,next)=>{
    try {
        const token = req.cookies?.accessToken || req.header("Authorization")?.replace("Bearer","").trim()

        if (!token) {
            throw new apiErrors(404,"Unauthorised request!! please login")
        }

        const decodeToken = jwt.verify(token,process.env.ACCESS_TOKEN_SECRET)

        const user = await users.findById(decodeToken._id).select("-password")

        if(!user){
            throw new apiErrors(404,"Invalid access token")
        }

        req.user=user
        next()

    } catch (error) {
        throw new apiErrors(404,"Invalid access token")
    }
})

