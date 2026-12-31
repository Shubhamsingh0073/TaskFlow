import mongoose, { Schema, Types } from "mongoose"
import bcrypt from "bcryptjs"
import jwt from 'jsonwebtoken'

const userSchema = new Schema({
    fullname:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    username:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        required:true
    },
        // role:{
        //     type:String,
        //     enum:["admin","manager","developer","QA","DevOps"],
        //     required:true
        // },
    refreshToken:{
        type:String
    }

},{timestamps:true})

userSchema.pre("save",async function(){
    if(!this.isModified("password"))return
    this.password = await bcrypt.hash(this.password,10)
})

userSchema.methods.isPasswordCorrect = async function(password) {
    return await bcrypt.compare(password,this.password)
}

userSchema.methods.generateAccessToken = function(){
    return jwt.sign(
        {
            _id:this._id,
            email:this.email,
            username:this.username,
            password:this.password
        },
        process.env.ACCESS_TOKEN_SECRET,{
            expiresIn:process.env.ACCESS_TOKEN_EXPIRY
})
}

userSchema.methods.generateRefreshToken = function(){
    return jwt.sign(
        {
            _id:this._id,
        },
        process.env.REFRESH_TOKEN_SECRET,{
            expiresIn:process.env.REFRESH_TOKEN_EXPIRY
        }
    )
}


export const users = mongoose.model("users",userSchema)