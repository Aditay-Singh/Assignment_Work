module.exports.validateQuery = (req, res, next) => {
  const { question } = req.body;

  console.log("Incoming body:", req.body); // DEBUG (temporary)

  if (!question || question.trim().length < 3) {
    return res.status(400).json({
      success: false,
      message: "Query must be at least 3 characters long"
    });
  }

  next();
};
