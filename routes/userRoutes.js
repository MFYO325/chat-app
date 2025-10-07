const express = require("express");
const multer = require("multer");

const signup = require("../userControlers/signup");
const login = require("../userControlers/login");
const getUserInfo = require("../userControlers/userInfo");
const verifyToken = require("../Midlewares/authMidleware");
const updateProfile = require("../userControlers/updateProfile")
const logout = require("../userControlers/logout")
const addProfileImg = require("../userControlers/addProfileImg")
const removeProfileImg = require("../userControlers/removeProfileImg")


 
  

const router = express.Router();

const upload = multer({ dest: "uploads/profiles/" });

router.post("/signup", signup); 
router.post("/login", login);
router.get("/user-info", verifyToken ,getUserInfo);
router.post("/update-profile", verifyToken , updateProfile);
router.post("/logout", logout);
router.post("/add-profile-image", verifyToken, upload.single("profile-image") , addProfileImg);
router.delete("/remove-profile-image", verifyToken , removeProfileImg);






module.exports = router;
