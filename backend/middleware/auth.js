const jwt = require('jsonwebtoken');
require('dotenv').config(); // Ensures we have access to the secret key

module.exports = function (req, res, next) {
  // 1. Get the token from the 'x-auth-token' header
  const token = req.header('x-auth-token');

  // 2. If no token is found, deny access
  if (!token) {
    return res.status(401).json({ msg: 'No token, authorization denied' });
  }

  try {
    // 3. THIS IS THE FIRST FIX:
    // Verify the token using the SAME secret key from your .env file
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // 4. THIS IS THE SECOND FIX:
    // Your login route creates a token with { id: ... }, so we find the user ID here
    req.user = decoded; 

    // 5. Allow the request to proceed to the next step (e.g., creating a task)
    next();
  } catch (err) {
    // If the token is invalid (bad key, expired, etc.), deny access
    res.status(401).json({ msg: 'Token is not valid' });
  }
};