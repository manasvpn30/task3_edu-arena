import dotenv from 'dotenv';

dotenv.config();

const validApiKeys = new Set([
  process.env.DEV_API_KEY,
  process.env.ADMIN_API_KEY
]);

export const authenticateApiKey = (req, res, next) => {
  const apiKey = req.headers['x-api-key'];
  
  if (!apiKey) {
    return res.status(401).json({
      success: false,
      message: 'API key is required',
      error: 'MISSING_API_KEY'
    });
  }

  if (!validApiKeys.has(apiKey)) {
    return res.status(401).json({
      success: false,
      message: 'Invalid API key',
      error: 'INVALID_API_KEY'
    });
  }

  next();
};

export const requireAdmin = (req, res, next) => {
  const apiKey = req.headers['x-api-key'];
  
  if (apiKey !== process.env.ADMIN_API_KEY) {
    return res.status(403).json({
      success: false,
      message: 'Admin access required',
      error: 'ADMIN_ACCESS_REQUIRED'
    });
  }

  next();
};