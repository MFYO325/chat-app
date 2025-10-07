
const User = require("../models/UserModel");

const getAllContacts = async (req, res) => {
    try {
        if (!req.user.userId) {
            return res.status(401).json({ message: "Utilisateur non authentifié !" });
        }


        const users = await User.find({ _id: { $ne: req.user.userId } })
            .select("firstName lastName _id email");

        const contacts = users.map(user => ({
            label: user.firstName ? `${user.firstName} ${user.lastName}` : user.email,
            value: user._id
        }));

        res.status(200).json({contacts :  contacts });
    } catch (err) {
        console.log("Erreur lors de la récupération des contacts :", err);
        res.status(500).json({ message: "Erreur lors de la récupération des contacts" });
    }
};

module.exports = getAllContacts;
