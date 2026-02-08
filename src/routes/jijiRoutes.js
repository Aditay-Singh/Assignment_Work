const express = require("express");
const router = express.Router();

const { askJiji } = require("../controllers/jijiController");
const mockAuth = require("../middleware/auth");
const { validateQuery } = require("../middleware/validation");

router.post("/ask-jiji", mockAuth, validateQuery, askJiji);

module.exports = router;
