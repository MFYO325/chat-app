const express = require("express");
const verifyToken = require("../Midlewares/authMidleware");
const searchContact = require("../userControlers/searchContact")
const getContacts = require("../userControlers/getchatContacts")
const getAllContacts = require("../userControlers/getAllContacts")








const router = express.Router();
router.post("/search", verifyToken ,searchContact);
router.get("/get-contacts-for-dm", verifyToken ,getContacts);
router.get("/get-all-contacts", verifyToken ,getAllContacts);


module.exports = router;




