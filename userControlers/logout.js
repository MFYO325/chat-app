const logout = (req, res) => {
    res.clearCookie('token', {
      secure: false, 
      sameSite: 'Lax',
    });
    return res.status(200).json({ message: 'Déconnexion réussie.' });
  };
  
  module.exports = logout;
  