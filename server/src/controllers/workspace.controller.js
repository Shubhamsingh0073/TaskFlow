import { workspace } from "../models/workspace.model.js";
import { apiErrors } from "../utils/apiErrors.js";
import asyncHandler from "../utils/asyncHandler.js";
import { apiResponse } from "../utils/apiResponse.js";


const createWorkspace = asyncHandler(async(req,res)=>{
    const {name,slug,description,workspaceStatus,members=[]} = req.body

    if(!name || !slug ||!description ||!workspaceStatus){
        throw new apiErrors(400,"All fields are required")
    }

    const response = await workspace.create({
        name:name.trim(),
        slug:slug.trim(),
        owner:req.user._id,
        description,
        workspaceStatus,
        members
    })
    console.log("Workspace created successfully");

    if(!response){
        throw new apiErrors(200,"Error creating workspace")
    }

    return res
    .status(200)
    .json( new apiResponse(201,"Workspace created successfully",response))
    

})

const getWorkspaces = asyncHandler(async(req,res)=>{
    try {
        const workspaces = await workspace.find({
            owner:req.user._id
        }).sort({createdAt:-1})

        if(!workspaces){
            new apiResponse(200,"No Workspaces !! Create a workspace to continue with projects")
        }

        return res
        .status(200)
        .json(
            new apiResponse(200,workspaces)
        )

    } catch (error) {
        throw new apiErrors(400,"Error fetching workspaces",error)
    }


    

})

export {createWorkspace,getWorkspaces}