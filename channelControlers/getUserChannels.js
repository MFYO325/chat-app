const Channel = require("../models/ChannellModel"); 

const getUserChannels = async (req, res) => {
    try {
        const userId = req.user.userId;
        

        const channels = await Channel.find({
            $or: [{ admin: userId }, { members: userId }]
        }).sort({ updatedAt: -1 }); 
        
        return res.status(200).json({ channels }); 

    } catch (error) {
        console.error("Erreur lors de la récupération des channels :", error);
        res.status(500).json({ message: "Erreur interne du serveur" });
    }
};

module.exports = getUserChannels;
