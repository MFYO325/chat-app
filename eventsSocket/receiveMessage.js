
const ReceiveMessage = (io, messageData, recipientId, senderId) => {
    try {
        console.log(messageData);
        if (senderId) {
            io.to(senderId).emit("receiveMessage",  messageData);
        }
        if (recipientId) {
            io.to(recipientId).emit("receiveMessage", messageData)
        }

        
    } catch (err) {
        console.log("erreur lors de la gestion des messages : ", err);
    }
};

module.exports = ReceiveMessage;
