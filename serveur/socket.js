const { Server } = require("socket.io");
const {connectSocket} = require("../eventsSocket/connDescSocket")


let io;

const setupSocket = (server) => {
    try {
        io = new Server(server, {
            cors: {
                origin: "http://localhost:5173",
                methods: ["GET", "POST"],
                credentials: true,
            },
        });
        console.log("socket.io working...");
            
        connectSocket(io)
        return io
    } catch (err) {
        console.log("erreur lors de la connection au serveur socket:", err);
    }
};

const getIO = () => {
    if (!io) {
        throw new Error("Socket.io not initialized!");
    }
    return io;
};

module.exports = { setupSocket, getIO };
