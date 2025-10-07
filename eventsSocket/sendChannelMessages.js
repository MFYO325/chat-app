const Message = require("../models/MessagesModel");
const Channel = require("../models/ChannellModel");
const receiveChannelMessages = require("./receiveChannelMessages");

const sendChannelMessage = (io, socket, connectedUsers) => {
    socket.on("send-channel-message", async (message) => {
        try {
            const { channelId, sender, content, messageType } = message;

            const createdMessage = await Message.create({
                sender,
                recipient: null, 
                channelId, 
                content,
                messageType,
                timestamp: new Date(),
              });
              

            const messageData = await Message.findById(createdMessage._id)
                .populate("sender", "id email firstName lastName image color")
                .exec();


                const channel = await Channel.findByIdAndUpdate(
                channelId,
                { $push: { messages: messageData._id } },
                { new: true }
            );



            if (!channel) {
                return socket.emit("error", { message: "Channel introuvable." });
            }

            const finalData = { ...messageData._doc, channelId: channel._id };



            const connectedAdmin =  await connectedUsers.find(
                (user) => user.userId === channel.admin.toString()
            );

            const adminSocketId = connectedAdmin ? connectedAdmin.socketId : null;

            if (adminSocketId ) {
                receiveChannelMessages(io, finalData, adminSocketId);
                
            }

            if (channel.members && channel.members.length > 0) {
                channel.members.forEach(async (memberId) => {
                    const connectedMember = await connectedUsers.find(
                        (user) => user.userId === memberId.toString()
                    );


                    const memberSocketId = connectedMember ? connectedMember.socketId : null;


                    
                    if (memberSocketId) {
                        receiveChannelMessages(io, finalData, memberSocketId);
                        
                    }
                });
            }

            console.log("Message envoyé avec succès au channel :", channel);
        } catch (err) {
            console.error("Erreur lors de l'envoi du message au channel :", err);
            socket.emit("error", { message: "Erreur lors de l'envoi du message." });
        }
    });
};

module.exports = sendChannelMessage;
