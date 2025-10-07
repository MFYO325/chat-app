const Message = require("../models/MessagesModel");




const getMessages = async (req, res) => {
    try{

        const senderId = req.user.userId; 
        const receiverId = req.body.id
        //console.log("sender id : ",senderId)
        //console.log("receiver id : ",receiverId)
         

        if(!receiverId || !senderId){
            return res.status(400).json({message: "senderId ou receiverId manquant"})
        }

        const messages = await Message.find(
            {$or: [{sender: senderId, recipient: receiverId}, 
                    {sender: receiverId, recipient: senderId}
            ]}).sort({timestamp: 1})
        
        if(messages){
            console.log(messages)
            return res.status(200).json({messages: messages})
        }
        else{
            return res.status(404).json({message: "Aucun message trouvé"})
             }


    }
    
    catch(err){
        console.log("Erreur lors de la récupération des messages :", err);
        res.status(500).json({message: "Erreur lors de la récupération des messages"});
    }

}

module.exports = getMessages;
