import { users } from "../models/users.models.js";
import jwt from 'jsonwebtoken'
import mongoose from "mongoose";
import asyncHandler from "../utils/asyncHandler.js";
import { apiErrors } from "../utils/apiErrors.js";
import { apiResponse } from "../utils/apiResponse.js";
import cookieParser from "cookie-parser";



const generateAccessAndRefreshToken=async(userId)=>{
    try {
        const user =await users.findById(userId)
        const accessToken = user.generateAccessToken()
        const refreshToken = user.generateRefreshToken()

        user.refreshToken=refreshToken
        await user.save({validateBeforeSave:false})

        return {accessToken,refreshToken}


    } catch (error) {
        throw new apiErrors(400,"something went wrong while generating tokens")
    }
}

const registerUser = asyncHandler(async(req,res)=>{
    const {fullname,username,email,password,role}=req.body

    if (
        [fullname,email,username,password].some((field)=>{
        field?.trim()===""
        })
    ){
        throw new apiErrors(400,"All fields are required")
    }

    const existedUser = await users.findOne({
        $or :[{email},{username}]
    })

    if(existedUser){
        throw new apiErrors(400,"user already exists")
    }

    const user = await users.create({
        fullname,
        email,
        username:username?.toLowerCase(),
        password,
        // role
    })

    console.log("User registered successfully");
    const createdUser = await users.findById(user._id).select("-password")
    
    return res
    .status(200)
    .json(new apiResponse(201,createdUser,"User Registered Successfully"))
})

const loginUser = asyncHandler(async(req,res)=>{
    const {username,email,password} = req.body ?? {} 

    if(!username && !email){
        throw new apiErrors(400,"Username or email is required")
    }

    const user = await users.findOne({
        $or:[{email},{username}]
    })

    if (!user) {
        throw new apiErrors(404,"User doesn't exists")
    }

    if(!password){
        throw new apiErrors(400,"Password is required")
    }

    const isPasswordValid = await user.isPasswordCorrect(password)

    if(!isPasswordValid){        
        throw new apiErrors(401,"Incorrect password")
    }   

    const {accessToken,refreshToken} = await generateAccessAndRefreshToken(user._id)

    console.log("User logged In successfully");
    
    const LoggedUser = await users.findById(user._id).select("-password")

    const options={
        httponly:true,
        secure:true
    }

    return res
    .status(200)
    .cookie("accessToken",accessToken,options)
    .cookie("refreshToken",refreshToken,options)
    .json(
        new apiResponse(200,"User logged in successfully")
    )
})

const logoutUser = asyncHandler(async(req,res)=>{
    await users.findByIdAndUpdate(
        req.user?._id,
        {
            $unset:{
                refreshToken:1
            }
        },{
            returnDocument: "after"
        }
    )
    console.log("user Logged out successfully")
    const options = {
        http:true,
        secure:true
    }

    return res
    .status(200)
    .clearCookie("accessToken",options)
    .clearCookie("refreshToken",options)
    .json(
        new apiResponse(200,"","User logged out successfully")
    )
})

const refreshAccessToken = asyncHandler(async(req,res)=>{
    const incomingToken= req.cookies?.refreshToken || req.body?.refreshToken                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        

    if(!incomingToken){
        throw new apiErrors(401,"unauthorised Request")
    }

    try {
        const decodedToken = jwt.verify(incomingToken,process.env.REFRESH_TOKEN_SECRET)
        const user = await users.findById(decodedToken?._id)
    
        if(!user){
            throw new apiErrors(404,"user not found")
        }
    
        if(incomingToken !== user?.refreshToken){
            throw new apiErrors(401,"Token expired")
        }
    
        const {accessToken,newRefreshToken}= await generateAccessAndRefreshToken(user._id)
        console.log("User aceess tokens refreshed successfully");
        
    
        const options = {
            httponly:true,
            secure:true
        }
    
        return res
        .status(200)
        .cookie("accessToken",accessToken,options)
        .cookie("refreshToken",newRefreshToken,options)
        .json(
            new apiResponse(200,"","Tokens Refreshed")
        )
    } catch (error) {
        throw new apiErrors(400,error?.message || "Invalid Refresh Token")
    }

})

const currentUser = asyncHandler(async(req,res)=>{
    const user = await users.findById(req.user._id).select("-password -refreshToken")
    if(!user){
        throw new apiErrors(404,"error fetching user details")
    }

    const options = {
            httponly:true,
            secure:true
        }
    
    return res
    .status(200)
    .json(new apiResponse(200,user))

})

export { registerUser,
    loginUser,
    logoutUser,
    refreshAccessToken,
    currentUser
}
