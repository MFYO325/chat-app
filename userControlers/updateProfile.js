const User = require("../models/UserModel");

const updateProfile = async (req, res) => {
  try {
    const email = req.user?.email; 
    

    if (!email) {
      return res
        .status(400)
        .json({ message: "Utilisateur non authentifié ou email manquant." });
    }

    const { firstName, lastName, color } = req.body;

    if (!firstName || !lastName || !color) {
      return res
        .status(400)
        .json({ message: "Nom, prénom et couleur doivent être complétés." });
    }

    const updated = await User.findOneAndUpdate(
      { email }, 
      { firstName, lastName, color, profileSetup: true }, 
      { new: true, runValidators: true } 
    );

    if (!updated) {
      return res
        .status(404)
        .json({ message: "Utilisateur non trouvé avec cet email." });
    }

    res.status(200).json({
      email: updated.email,
      id: updated._id,
      firstName: updated.firstName,
      lastName: updated.lastName,
      image: updated.image,
      color: updated.color,
      profileSetup: updated.profileSetup,

    });
  } catch (err) {
    console.error("Erreur dans updateProfile :", err);
    res.status(500).json({ message: "Erreur interne du serveur." });
  }
};

module.exports = updateProfile;
