const express = require("express");
const verifyToken = require("../Midlewares/authMidleware");
const getMessages = require("../userControlers/getMessages")






const router = express.Router();

router.post("/get-messages", verifyToken ,getMessages);



module.exports = router;



