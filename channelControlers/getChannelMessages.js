const Channel = require("../models/ChannellModel");


const getChannelMessages = async (req, res) => {
    try {
        const { channelId } = req.params;
        const channel = await Channel.findById(channelId)
        .populate({
            path: "messages",
            populate: {
                path: "sender",
                select: "firstName lastName email _id image color"
            }
        })
        

        if(!channel) {
            return res.status(404).json({message: "Channel introuvable."})
        }

        const messages = channel.messages;

        return res.status(200).json({messages})

    }
    catch(err) {
        console.log("erreur lors de la récupération des messages",err);
        res.status(500).json({message: "Erreur lors de la récupération des messages."})
    }
}

module.exports = getChannelMessages;