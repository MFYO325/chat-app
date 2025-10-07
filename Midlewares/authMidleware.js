const jwt = require('jsonwebtoken');
const SECRET_KEY = 'chat-app-ofppt';

const verifyToken = (req, res, next) => {
    const token = req.cookies.token
    
    if(!token){
        return res.status(401).json({ message: "Token manquant, accès refusé." });
    }
    
    try {
      const decoded = jwt.verify(token, SECRET_KEY);
      req.user = decoded; 
      
      next(); 
    } catch (error) {
      console.error("Erreur lors de la vérification du token :", error);
      return res.status(403).json({ message: "Token invalide." });
    }

  
};

module.exports = verifyToken;
