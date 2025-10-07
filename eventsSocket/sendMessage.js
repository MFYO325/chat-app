const Message = require("../models/MessagesModel");
const ReceiveMessage = require('./receiveMessage');



const SendMessage = (io, socket, connectedUsers) => {
    try {
        socket.on("sendMessage", async (message) => {
            //console.log("Message reçu :", message);

            const recipient = connectedUsers.find((user) => user.userId === message.recipient);
            const sender = connectedUsers.find((user) => user.userId === message.sender);

            const recipientId = recipient ? recipient.socketId : null;
            const senderId = sender ? sender.socketId : null;

            //nsole.log("recipientId :", recipientId);
            //nsole.log("senderId :", senderId);

            const createdMessage = await Message.create(message);

            const messageData = await Message.findById(createdMessage._id)
                .populate("sender", "id email firstName lastName image color")
                .populate("recipient", "id email firstName lastName image color");
            
            //console.log("détails message : ", messageData);

            ReceiveMessage(io, messageData, recipientId, senderId);
        });
    } catch (err) {
        console.log("Erreur lors de la connexion au serveur socket :", err);
    }
};

module.exports = SendMessage;
