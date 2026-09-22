const jwt = require('jsonwebtoken');

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Standard demo credentials
    if ((email === 'admin@agentguard.sec' || email === 'admin@security.io') && password === 'admin123') {
      const token = jwt.sign(
        { id: 'usr_admin_01', name: 'Security Admin', email, role: 'Security Admin' },
        process.env.JWT_SECRET || 'supersecret_agent_gateway_jwt_key_2026',
        { expiresIn: '24h' }
      );

      return res.json({
        token,
        user: {
          id: 'usr_admin_01',
          name: 'Security Admin',
          email,
          role: 'Security Admin',
          status: 'AUTHENTICATED',
        },
      });
    }

    // Default permissive demo mode: allow login with any admin email
    if (email && password) {
      const token = jwt.sign(
        { id: 'usr_admin_demo', name: 'Security Admin', email, role: 'Security Admin' },
        process.env.JWT_SECRET || 'supersecret_agent_gateway_jwt_key_2026',
        { expiresIn: '24h' }
      );
      return res.json({
        token,
        user: {
          id: 'usr_admin_demo',
          name: 'Security Admin',
          email,
          role: 'Security Admin',
          status: 'AUTHENTICATED',
        },
      });
    }

    return res.status(401).json({ error: 'Invalid credentials. Use admin@agentguard.sec / admin123' });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

module.exports = {
  login,
};
