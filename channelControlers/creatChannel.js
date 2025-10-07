const Channel = require("../models/ChannellModel"); 
const User = require("../models/UserModel"); 


const creatChannel = async (req, res) => {
    try {
        const { name, members} = req.body;
        const userId = req.user.userId;

        //console.log("members : " , members)

        const admin = await User.findById(userId);
        if (!admin) {
            return res.status(404).json({ message: "Admin non trouvé !" });
        }

        if (!name || !members || !Array.isArray(members)) {
            return res.status(400).json({ message: "Nom et membres du groupe sont obligatoires !" });
        }

        

        const validMembers = await User.find({ _id: { $in: members } });
        if (validMembers.length !== members.length) {
            return res.status(404).json({ message: "Un ou plusieurs membres sont invalides !" });
        }

        const exist = await Channel.findOne({ name });
        if (exist) {
            return res.status(409).json({ message: "Nom de channel déjà existant !" });
        }

        const newChannel = new Channel({
            name,
            members,
            admin: userId,
            
        });

        await newChannel.save();
        const populatedChannel = await Channel.findById(newChannel._id).populate("members", "firstName lastName email");

        
        return res.status(201).json({ message: "Channel créé avec succès !", populatedChannel });
    } catch (error) {
        console.error("Erreur lors de la création du channel :", error);
        res.status(500).json({ message: "Erreur interne du serveur" });
    }
};



module.exports = creatChannel;
