import express from "express";
import blogModel from "../../models/Blog/Blog.js";
import userModel from "../../models/User/User.js";

const router = express.Router();

router.post("/createBlog", async (req, res) => {
  try {
    let { blogName, blogDescription, blogContent } = req.body;
    if (blogName.length > 100) return res.status(400).json({msg:"Blogname letter count exceeded 100"});
    if (blogDescription.length > 200) return res.status(400).json({msg:"Blogname letter count exceeded 200"});
    if (blogContent.length > 1500) return res.status(400).json({msg:"letter count exceeded 1500"});
    let doc = {
      userId: req.user.id,
      blogName,
      blogDescription,
      blogContent,
    };
    await blogModel.insertOne(doc);
    res.status(201).json({ msg: "Successfully created blog" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ msg: error });
  }
});

router.post("/updateBlog/:blogId", async (req, res) => {
  try {
    let blog = req.params.blogId;
    await blogModel.updateOne({ _id: blog }, { $set: req.body }, { new: true });
    res.status(200).json({ msg: "Blog successfully updated" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ msg: error });
  }
});

router.get("/getBlogById/:blogId", async (req, res) => {
  try {
    let bgId = req.params.blogId;
    let blog = await blogModel.findOne(
      { _id: bgId },
      { _id: 0, blogName: 1, blogDescription: 1 }
    );
    res.status(200).json({ blog });
  } catch (error) {
    console.log(error);
    res.status(500).json({ msg: error });
  }
});

router.get("/getAllBlogs", async (req, res) => {
  try {
    let result = await blogModel
      .find({ userId: req.user.id }, { blogName: 1, _id: 0 })
      .sort({ blogName: 1 });
    res.status(200).json({ blogs: result, count: result.length });
  } catch (error) {
    console.log(error);
    res.status(500).json({ msg: error });
  }
});

router.delete("/deleteBlog/:blogId", async (req, res) => {
  try {
    let blog = req.params.blogId;
    await blogModel.deleteOne({ _id: blog });
    res.status(200).json({ msg: "Blog successfully deleted" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ msg: error });
  }
});

router.delete("/deleteAllBlogs", async (req, res) => {
  try {
    await blogModel.deleteMany({ userId:req.user.id});
    res.status(200).json({ msg: "Blog successfully deleted" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ msg: error });
  }
});

router.delete("/deleteUser/:userId", async (req, res) => {
  try {
    let user = req.params.userId;
    await userModel.deleteOne({ _id: user });
    res.status(200).json({ msg: "User successfully deleted" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ msg: error });
  }
});

router.get("/getUserById/:id", async (req, res) => {
  try {
    let input = req.params.id;
    let user = await userModel.findOne(
      { _id: input },
      { fullName: 1, _id: 0, email: 1 }
    );
    res.status(200).json({ user });
  } catch (error) {
    console.log(error);
    res.status(500).json({ msg: error });
  }
});

router.get("/getAllUsers", async (req, res) => {
  try {
    let users = await userModel.find().sort({ fullName: 1 });
    res.status(200).json({ users, count: users.length });
  } catch (error) {
    console.log(error);
    res.status(500).json({ msg: error });
  }
});

export default router;
