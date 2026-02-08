const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.json());

/* MongoDB Connection */
mongoose.connect("mongodb://127.0.0.1:27017/postsDB")
.then(()=> console.log("MongoDB Connected"))
.catch(err => console.log(err));


/* Schema */
const postSchema = new mongoose.Schema({
    title: String,
    content: String
});

/* Model */
const Post = mongoose.model("Post", postSchema);

/* Routes */

/* GET all posts */
app.get("/getPosts", async (req,res)=>{
    const posts = await Post.find();
    res.json(posts);
});

/* ADD post */
app.post("/addPosts", async (req,res)=>{
    const newPost = new Post({
        title: req.body.title,
        content: req.body.content
    });

    await newPost.save();
    res.send("Post Added");
});

/* DELETE post */
app.delete("/delPosts/:id", async (req,res)=>{
    await Post.findByIdAndDelete(req.params.id);
    res.send("Post Deleted");
});

/* UPDATE post */
app.patch("/post/:id", async (req,res)=>{
    await Post.findByIdAndUpdate(req.params.id, req.body);
    res.send("Post Updated");
});

/* Server */
app.listen(3000, ()=>{
    console.log("Server running on port 3000");
});
