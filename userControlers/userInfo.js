const User = require("../models/UserModel");

const getUserInfo = async (req, res) => {
  try {
    const email = req.user.email
    const userData = await User.findOne({ email });

    if(!userData){
       return  res.status(404).jsont({message:"utilisateur non trouvé !"})

    }
    
    res.status(200).json({userData})
   
  } catch (error) {
    console.error("Erreur lors de la récupération des infos utilisateur :", error);
    res.status(500).json({ message: "Erreur interne du serveur." });
  }
};

module.exports = getUserInfo;
