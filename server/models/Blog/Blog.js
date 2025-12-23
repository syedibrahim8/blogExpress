import mongoose from "mongoose";

const blogSchema = new mongoose.Schema({
    userId:{
        type:String,
        required:true
    },
    blogName:{
        type:String,
        required:true,
        trim:true,
    },
    blogDescription:{
        type:String,
        required:true,
        trim:true
    },
    blogContent:{
        type:String,
        required:true,
    }
},{
    timestamps:true
})

const blogModel = mongoose.model("blogs",blogSchema)
export default blogModel;
