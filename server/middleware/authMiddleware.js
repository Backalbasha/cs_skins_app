const jwt = require('jsonwebtoken');

const protect = (req, res, next) => {
  let token;

  // Check for the token in the 'Authorization' header
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      // Get token from header (e.g., "Bearer eyJhbGci...")
      token = req.headers.authorization.split(' ')[1];

      // Verify the token
      const decoded = jwt.verify(token, 'yourSecretKey');

      // Attach user's ID to the request object for our route handlers to use
      req.user = { id: decoded.userId, role: decoded.role };

      next(); // Move on to the next function (the actual route handler)
    } catch (error) {
      res.status(401).json({ message: 'Not authorized, token failed.' });
    }
  }

  if (!token) {
    res.status(401).json({ message: 'Not authorized, no token.' });
  }
};

module.exports = { protect };
