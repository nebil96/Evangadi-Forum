const express = require("express");
const router = express.Router();
const { postAnswer, getAnswers } = require("../Controller/answerController");


router.post("/", postAnswer);
router.get("/:question_id", getAnswers);

module.exports = router;