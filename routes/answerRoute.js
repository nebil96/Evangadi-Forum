const express = require("express");
const router = express.Router();
const {postAnswer, getAnswers, toggleLike  } = require("../Controller/answerController");


router.post("/", postAnswer);
router.get("/:question_id", getAnswers);
router.post("/:answerid/like", toggleLike);

module.exports = router;