const authService = require('../services/authService');

const authController = {
  login: async (req, res) => {
    const { email, password } = req.body;

    try {
      const user = await authService.loginUser(email, password);
      res.status(200).json({ message: 'Login successful!', user });
    } catch (error) {
      res.status(401).json({ error: error.message });
    }
  }
};

module.exports = authController;