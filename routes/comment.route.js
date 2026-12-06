import express from "express";
import { createComment, deleteComment, getComment, showComment } from "../controller/comment.controller.js";

const Comment=express.Router();

Comment.get("/api/comment/:id",showComment);
Comment.delete("/api/comment/:id",deleteComment);
Comment.post("/api/comment",createComment);
Comment.get("/api/comment",getComment);

export default Comment;
