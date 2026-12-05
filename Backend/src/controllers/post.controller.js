const postModel = require("../models/post.model");
const ImageKit = require("@imagekit/nodejs");
const { toFile } = require("@imagekit/nodejs");
const jwt = require("jsonwebtoken");
const likeModel = require("../models/like.model");

const imageKit = new ImageKit({
    privateKey: process.env.IMAGE_PRIVATE_KEY
})

async function createPostController(req, res) {
    console.log(req.body, req.file);

    const file = await imageKit.files.upload({
        file: await toFile(Buffer.from(req.file.buffer), "file"),
        fileName: "Test_img",
        folder: "insta-clone-Project_Posts"
    })

    const post = await postModel.create({
        caption: req.body.caption,
        imgUrl: file.url,
        user: req.user.id
    })

    res.status(201).json({
        message: "Post created successfully",
        post
    })
}

async function getPostController(req, res) {

    const userId = req.user.id;

    const posts = await postModel.find({
        user: userId
    })

    res.status(200).json({
        message: "posts fetched successfully",
        posts
    })
}

async function getPostDetailsController(req, res) {

    const userId = req.user.id;
    const postId = req.params.postId;

    const post = await postModel.findById(postId);

    if (!post) {
        return res.status(404).json({
            message: "Post not found!"
        })
    }

    const isValidUser = post.user.toString() === userId.toString();

    if (!isValidUser) {
        return res.status(403).json({
            message: "Forbidden content"
        })
    }

    return res.status(200).json({
        message: "Post fetched successfully",
        post
    })



}

async function likePostController(req, res) {
    const username = req.user.username;
    const postId = req.params.postId;

    const post = await postModel.findById(postId);

    if (!post) {
        return res.status(404).json({
            message: "post not found"
        })
    }

    const like = await likeModel.create({
        post: postId,
        user: username
    })

    res.status(200).json({
        message: "Post liked successfully",
        like
    })
}

async function unlikePostController(req, res) {
    const postId = req.params.postId;
    const username = req.user.username;

    const isLiked = await likeModel.findOne({
        post: postId,
        user: username
    })

    if(!isLiked){
         return res.status(400).json({
            message:"Post didn't like"
         })
    }

    await likeModel.findOneAndDelete({
        _id:isLiked._id
    })

    return res.status(200).json({
        message:"post unliked successfully"
    })

}

async function getFeedController(req, res) {

    const user = req.user;

    const posts = await Promise.all((await postModel.find().populate("user").sort({ _id: -1 }).lean())
        .map(async (post) => {

            const isLiked = await likeModel.findOne({
                user: user.username,
                post: post._id
            })

            post.isLiked = !!isLiked;

            return post
        }));

    res.status(200).json({
        message: "posts fetched successfully",
        posts
    })
}


module.exports = {
    createPostController,
    getPostController,
    getPostDetailsController,
    likePostController,
    getFeedController,
    unlikePostController
};