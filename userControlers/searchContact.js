const User = require("../models/UserModel");

const searchContact = async (req, res) => {
  const sender = req.user.email;    
  //console.log(sender)
  const searchTerm = req.body.searchTerm; 
  if (!sender) {
    return res.status(400).json({ message: "Vous n'êtes pas authentifié" });
  }

  if (!searchTerm || typeof searchTerm !== 'string') {
    return res.status(400).json({ message: "Veuillez fournir une recherche valide." });
  }

  try {
    const contacts = await User.find({
      $and: [
        { email: { $ne: sender } }, 
        {
          $or: [
            { firstName: { $regex: searchTerm, $options: 'i' } },
            { lastName: { $regex: searchTerm, $options: 'i' } }   ]
        }
      ]
    });

    if (!contacts.length) {
      return res.status(404).json({ message: "Aucun contact trouvé avec ce nom!" });
    }

    return res.status(200).json(contacts);

  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Erreur interne du serveur." });
  }
};

module.exports = searchContact;
