import { projects } from "../models/projects.models.js";
import asyncHandler from "../utils/asyncHandler.js";
import { apiErrors } from "../utils/apiErrors.js";
import { apiResponse } from "../utils/apiResponse.js";

const createProject = asyncHandler(async (req, res) => {
  const { title, description, status, deadline,teammates = [] } = req.body;

  // Validate project title
  if (!title || !description) {
    throw new apiErrors(400, "Project details are required");
  }

  // Create project
  const project = await projects.create({
    title: title.trim(),
    description,
    ownerId: req.user._id,
    status,
    deadline,
  });
  console.log("project created successfully");

  if (!project) {
    throw new apiErrors(500, "Error creating project");
  }

  return res
    .status(201)
    .json(new apiResponse(201, "Project created successfully", project));
});

const getAllProjects = asyncHandler(async(req,res)=>{
    const allProjects = await projects.find({
        ownerId:req.user._id
    }).sort({createdAt:-1})
    

    return res
    .status(200)
    .json(
        new apiResponse(
            200,allProjects,
        )
    )

});

const modifyProjectdetails = asyncHandler(async(req,res)=>{
  const {title,description,status,deadline,teammates =[]} = req.body
  
  
})

export { 
    createProject,
    getAllProjects,
    modifyProjectdetails
 };
