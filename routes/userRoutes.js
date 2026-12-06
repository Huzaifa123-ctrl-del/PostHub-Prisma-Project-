import express from "express";
import { createUser, deleteUser, getUser, showUser, updateUser } from "../controller/user.controller.js";

const router=express.Router();

router.post("/api/user",createUser);
router.get("/api/user",getUser);
router.get("/api/user/:id",showUser);
router.put("/api/user/:id",updateUser);
router.delete("/api/user/:id",deleteUser);

export default router;