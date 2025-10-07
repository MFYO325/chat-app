const { connectSocket } = require('../eventsSocket/connDescSocket');
const User = require("../models/UserModel");
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const vrfdEmail = require("./verfieEmail");
const SECRET_KEY = 'chat-app-ofppt'
const maxage = 2 * 24 * 60 * 60 * 1000

const login = async (req, res) => {
    
    try {

        const { email, password} = req.body;
       //sole.log(email) 
        //nsole.log(password) 



        if (!email ||!password) {
            return res.status(400).json({ message: "email et mot de passe sont obligatoires !" });
        }
        
        if (!vrfdEmail(email)) {
            return res.status(422).json({ message: "Email non valide!" });
        }

       

        const exist = await User.findOne({ email });
        if (!exist) {
           return res.status(404).json({ message: " aucun utilisateur trouvé  avec cet email!" });
        } 
        
        
        const isMatch = await bcrypt.compare(password, exist.password)
        if(!isMatch){
            return res.status(401).json({ message: "mot de passe  incorrecte!" });
 
        }

        const token =  jwt.sign({ userId: exist._id, email : exist.email},SECRET_KEY,{ expiresIn: maxage } );
      
            res.cookie('token', token, {
                maxAge: maxage,
                secure: false,  
                sameSite: 'Lax'
            });


          
        
        
            
        res.status(200).json({ message: "Connexion réussie", exist})

    } 
    catch (error) {
        console.error("Erreur lors de l'auth de l'utilisateur :", error);
        res.status(500).json({ message: "Erreur interne du serveur" });
    }
};

module.exports = login;






