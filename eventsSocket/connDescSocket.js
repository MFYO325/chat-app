let connectedUsers = [];
const SendMessage = require("./sendMessage");
const sendChannelMessage = require("./sendChannelMessages");


const connectSocket = (io) => {
    try {
        io.on("connection", (socket) => {
            
            const userId = socket.handshake.query.userId;
            
            let connectedUser = {};
            connectedUser["userId"] = userId;
            connectedUser["socketId"] = socket.id;
            connectedUsers.push(connectedUser);
            connectedUser = {};

            //nsole.log("Utilisateurs connectés :", connectedUsers);

            //nsole.log(`${userId} est connecté avec socket id ${socket.id}`);

            SendMessage(io, socket, connectedUsers);

            sendChannelMessage(io, socket, connectedUsers);

            socket.on("disconnect", () => {
                connectedUsers = connectedUsers.filter(user => user.socketId !== socket.id);
                //ole.log("Déconnexion, utilisateurs restants :", connectedUsers);
              });
              
        });
    } catch (err) {
        console.log("Erreur lors de la connexion au serveur socket :", err);
    }
};

module.exports = { connectSocket };
