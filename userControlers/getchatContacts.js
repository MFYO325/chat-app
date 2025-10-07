const Message = require("../models/MessagesModel");
const User = require("../models/UserModel"); 

const getContacts = async (req, res) => {
  try {
    const userId = req.user.userId; 
    

    if (!userId) {
      return res.status(400).json({ message: "L'ID de l'utilisateur est requis." });
    }

    const messages = await Message.find({
      $or: [{ sender: userId }, { recipient: userId }],
    }).select("sender recipient -_id");

    
    const contactIds = [];

    messages.forEach((message) => {
      if (message.sender.toString() !== userId) {
        contactIds.push(message.sender.toString());
      }
      if (message.recipient !== userId) {
        contactIds.push(message.recipient);
      }
    });

    //console.log(contactIds)

    const contacts = await User.find({ _id: { $in: Array.from(contactIds) } }).select(
      "firstName lastName email _id"
    );

    return res.status(200).json({ contacts });
  } catch (err) {
    console.error("Erreur lors de la récupération des contacts :", err);
    res.status(500).json({ message: "Erreur lors de la récupération des contacts." });
  }
};

module.exports = getContacts;
