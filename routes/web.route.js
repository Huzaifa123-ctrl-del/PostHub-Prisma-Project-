import express from "express";

import {
  homePage,
  showPostPage,
  createPostPage,
  storePost,
  storeComment,
  removeComment,
} from "../controller/web.controller.js";
import { showRegisterPage,registerUser } from "../controller/authController.js";
import { showLoginPage, loginUser } from "../controller/authController.js";
import { logoutUser } from "../controller/authController.js";

const webRouter = express.Router();

webRouter.get("/", homePage);

//register
webRouter.get("/register", showRegisterPage);
webRouter.post("/register", registerUser);

//login
webRouter.get("/login", showLoginPage);
webRouter.post("/login", loginUser);

// Post routes
webRouter.get("/posts/new", createPostPage);
webRouter.post("/posts", storePost);
webRouter.get("/posts/:id", showPostPage);

//logout
webRouter.post("/logout", logoutUser);

// Comment routes
webRouter.post("/posts/:postId/comments", storeComment);

webRouter.post("/posts/:postId/comments/:commentId/delete", removeComment);



export default webRouter;
