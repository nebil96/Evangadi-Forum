const express = require("express");
const router = express.Router();
const { postQuestion, getAllQuestions, getSingleQuestion} = require("../Controller/questionController");
//create quesions
router.post("/", postQuestion);

//read question
router.get("/", getAllQuestions);

// get single question
router.get("/:question_id", getSingleQuestion);

module.exports = router;