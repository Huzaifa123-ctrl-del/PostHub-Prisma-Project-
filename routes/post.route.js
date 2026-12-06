import express from "express";
import { createPost, deletePost, getPost, searchPost, showPost } from "../controller/post.contoller.js";

const post=express.Router();
post.get("/api/post/search",searchPost);
post.get("/api/post",getPost);
post.post("/api/post",createPost);

post.get("/api/post/:postId",showPost);
post.delete("/api/post/:id",deletePost);

export default post;