const queryService = require("../services/queryService");
const resourceService = require("../services/resourceService");

exports.askJiji = async (req, res) => {
  try {
    const userId = req.headers["x-user-id"];
    const { question } = req.body;

    await queryService.saveQuery(userId, question);

    const resources = await resourceService.getResources();

    return res.status(200).json({
      success: true,
      data: {
        answer: `Here is a simple explanation for "${question}"`,
        resources
      }
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: "Something went wrong"
    });
  }
};
