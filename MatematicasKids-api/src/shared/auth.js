function authApiKey(req, res, next) {
    if (req.path === "/health") return next();
  
    const apiKey = req.header("x-api-key");
    if (!apiKey || apiKey !== process.env.API_KEY) {
      return res.status(401).json({ error: "Unauthorized (missing/invalid x-api-key)" });
    }
    next();
  }
  
  module.exports = { authApiKey };
  