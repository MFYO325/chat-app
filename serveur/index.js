const express = require("express");
const cors = require("cors");
const connectDB = require("../models/connectdb"); 
const cookieParser = require("cookie-parser"); 
const http = require("http");
require('dotenv').config();


const userRoutes = require("../routes/userRoutes"); 
const contactRoutes = require("../routes/contactRoutes"); 
const messagesRoutes = require("../routes/MessagesRoutes"); 
const channelRoutes = require("../routes/channelRoutes"); 


const { setupSocket } = require('./socket')


const app = express();

app.use(cors({
  origin: 'http://localhost:5173',
  methods: ['GET','POST','PUT','DELETE'],
  credentials: true
}));

app.use("/uploads/profiles", express.static("uploads/profiles"));

app.use(cookieParser());
app.use(express.json());
connectDB();

const server = http.createServer(app);

setupSocket(server);

app.use("/api/auth", userRoutes);
app.use("/api/contacts", contactRoutes);
app.use("/api/messages", messagesRoutes);
app.use("/api/channel", channelRoutes);


















PORT = process.env.PORT || 3001;

server.listen(8747, () => {
  console.log('Serveur démarré sur http://localhost:8747');
});
