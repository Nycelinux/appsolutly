import Group from "../MongoModels/groupModel.js";


export const createGroup=async (req,res)=>{
    try {
        const {groupName, users, groupAdmin} = req.body;

        if (!groupName || !groupAdmin) {
            return res.status(400).json({message: "Group Name and Admin are required!!!"});
        }
        const group=await Group.create({groupName, users, groupAdmin});
        res.status(201).json(group);
    }catch (error){
        console.error(error);
        res.status(500).json({message:"Internal server error!"});
    }
};

export const getGroups=async (req,res)=>{
    try {

        const groups=await Group.find();
        res.status(200).json(groups);
    }catch (error){
        console.error(error);
        res.status(500).json({message:"Internal server error!"});
    }
};

export const getGroup=async (req,res)=>{
    try {
        const {id}=req.params;
        const group=await Group.findById(id);
        if (!group){
        return res.status(404).json({message:"No Group found"});
        }
        res.status(200).json(group);
    }catch (error){
        console.error(error);
        res.status(500).json({message:"Internal server error!"});
    }
};


export const updateGroup=async (req,res)=> {
    try {
        const {id}=req.params;
        const update=req.body;

        if (!id){
            return res.status(400).json({message:"Id of the group is required"});
        }
        const group=await Group.findByIdAndUpdate(id,update,{new:true});
        if (!group){
            return res.status(404).json({message:"No Group found"});
        }
        res.status(200).json(group);
    }catch (error){
        console.error(error);
        res.status(500).json({message:"Internal server error!"});
    }

};

export const deleteGroup=async (req,res)=> {
    try {
        const {id}=req.params;

        if (!id){
            return res.status(400).json({message:"Id of the group is required"});
        }
        const deleteGroup=await Group.findByIdAndDelete(id);
        if (!deleteGroup){
            return res.status(404).json({message:"No Group found"});
        }
        res.status(200).json({message:"Group deleted successfully!"});
    }catch (error){
        console.error(error);
        res.status(500).json({message:"Internal server error!"});
    }

};

