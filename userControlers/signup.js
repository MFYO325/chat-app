const bcrypt = require('bcryptjs');
const User = require("../models/UserModel"); 
const vrfdEmail = require("./verfieEmail");

const signup = async (req, res) => {
    
    try {
        const { email, password} = req.body;


        if (!email ||!password) {
            return res.status(400).json({ message: "email et mot de passe sont obligatoires !" });
        }
        
        if (!vrfdEmail(email)) {
            return res.status(422).json({ message: "Email non valide!" });
        }

        const exist = await User.findOne({ email });

        if (!exist) {
            const hashedPassword = await bcrypt.hash(password, 5);  

            const newUser = new User({
                email,
                password: hashedPassword
                
            });

            await newUser.save();

            
            res.status(200).json({ 
                message: "Utilisateur ajouté avec succès !", 
                user: { email: newUser.email, id: newUser._id,profileSetup: newUser.profileSetup }
            });
        } 
        
        else {
            res.status(409).json({ message: "Utilisateur déjà existant !" });
        }
    } 
    catch (error) {
        console.error("Erreur lors de l'insertion de l'utilisateur :", error);
        res.status(500).json({ message: "Erreur interne du serveur" });
    }
};

module.exports = signup;
