import mongoose, { Schema } from "mongoose";


const projectSchema = new Schema({
    title:{
        type:String,
        required:true,
        index:true
    },
    description:{
        type:String,
        required:true
    },
    ownerId:{
        type:Schema.Types.ObjectId,
        ref:"users",
        required:true
    },
    status:{
        type:String,
        enum:["draft","active","paused","in-preview","completed","closed"],
        required:true
    },
    deadline:{
        type:Date,
        required:true
    },
    teammates:[
        {
            type:Schema.Types.ObjectId,
            ref:"users",
        }
    ]
},{timestamps:true})

export const projects = mongoose.model("projects",projectSchema)