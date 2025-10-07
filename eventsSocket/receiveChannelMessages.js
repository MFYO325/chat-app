
const receiveChannelMessages = (io, finalData, socketId) => {

    try {
        console.log("socketId : ",socketId)
       


        io.to(socketId).emit("receive-channel-message", finalData);

        
    } catch (err) {
        console.log("Erreur lors de la connexion au serveur socket :", err);
    }


}

module.exports = receiveChannelMessages;