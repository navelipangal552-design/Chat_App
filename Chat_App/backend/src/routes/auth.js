import express from "express"; //used to create routes 
import { signup ,login ,logout,updateProfile} from "../controllers/auth.controllers.js"; //import functions
import { protectRoute } from "../middleware/auth.middleware.js";

import User from "../models/User.js";
//defines all the API routes related to authentication ((signup, login, logout, update profile)
const router = express.Router(); //router acts like a mini express app to organize your routes.

router.post("/signup",signup);
router.post("/login",login);
router.post("/logout",logout);

router.put("/update-profile", protectRoute ,updateProfile);

router.get("/check", protectRoute, (req, res) => res.status(200).json(req.user));

router.get("/users", protectRoute, async (req, res) => {
  try {
    const loggedInUserId = req.user._id;

    const users = await User.find({ _id: { $ne: loggedInUserId } })
      .select("-password");

    res.status(200).json(users);
  } catch (error) {
    console.log("Error fetching users", error);
    res.status(500).json({ message: "Failed to fetch users" });
  }
});

export default router; 
