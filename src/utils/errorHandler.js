const handleError = (res, error) => {
  console.error(error);

  res.status(500).json({
    success: false,
    message: "Something went wrong"
  });
};

module.exports = handleError;
