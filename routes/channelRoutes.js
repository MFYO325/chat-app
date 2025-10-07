const express = require("express");
const verifyToken = require("../Midlewares/authMidleware");
const creatChannel = require("../channelControlers/creatChannel")
const getUserChannels = require("../channelControlers/getUserChannels")
const getChannelMessages = require("../channelControlers/getChannelMessages")








const router = express.Router();

router.post("/create-channel", verifyToken ,creatChannel);
router.get("/get-user-channels", verifyToken ,getUserChannels);
router.get("/get-channel-messages/:channelId", verifyToken ,getChannelMessages);





module.exports = router;


