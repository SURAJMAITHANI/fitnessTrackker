import express from "express";
import {UserLogin, UserRegister, getUserDashboard, getWorkoutByDate, addWorkout} from "../controllers/User.js"
import { verifyToken } from "../middleware/verifyToken.js";
const router=express.Router();
router.post("/signup",UserRegister);
router.post("/signin",UserLogin);
router.get("/dashboard",verifyToken,getUserDashboard);
router.get("/workout",verifyToken,getWorkoutByDate);
router.post("/workout",verifyToken,addWorkout);
export default router;