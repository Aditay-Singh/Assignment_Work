const supabase = require("../config/supabase");

const mockAuth = async (req, res, next) => {
  const userId = req.headers["x-user-id"];

  if (!userId) {
    return res.status(401).json({
      success: false,
      message: "User not authenticated"
    });
  }

  req.user = { id: userId };
  next();
};

module.exports = mockAuth;
