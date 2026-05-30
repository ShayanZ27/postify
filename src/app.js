const express = require("express");
const app = express();
const connectDB = require("./db/db");
const postModel = require("./models/post.model");
const multer = require("multer");
const uploadFile = require("./services/imagekit.service");
const cors = require("cors");

const upload = multer({ storage: multer.memoryStorage() })

connectDB();

app.use(cors());
app.use(express.json());

app.post("/create-post", upload.single("image"), async (req, res) => {

    const { url } = await uploadFile(req.file.buffer, req.file.originalname);

    const newPost = new postModel({
        image: url,
        caption: req.body.caption,
    });
    await newPost.save();

    res.status(201).json({ message: "post created successfully", data: newPost });

})

app.get("/get-posts", async (req, res) => {
    try {
        const posts = await postModel.find();
        res.status(200).json({
            message: "All posts fetched successfully",
            data: posts
        });
    } catch (error) {
        console.error("Error fetching posts:", error);
        res.status(500).json({ message: "Internal server error", error: error.message });
    }
})


module.exports = app;