const mongoose = require("mongoose");
require('dotenv').config();


const connectDB = async () => {
    try {
        const mongoURL = process.env.MONGO_URL;

        await mongoose.connect("mongodb+srv://fatima:JUIN2022@cluster0.bsep0.mongodb.net/chat_app?retryWrites=true&w=majority");
        console.log("MongoDB connecté !");
    } 
    catch (error) {
        console.error("Erreur lors de la connexion à MongoDB :", error);
        
    }
};

module.exports = connectDB; 
