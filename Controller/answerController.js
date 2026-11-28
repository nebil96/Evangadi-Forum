const dbConnection = require("../DB/dbConfig");
const { StatusCodes } = require("http-status-codes");

async function postAnswer(req, res) {
    const { questionid, answer } = req.body;

    if (!questionid || !answer?.trim()) {
        return res.status(StatusCodes.BAD_REQUEST).json({ msg: "Please provide questionid and answer" });
    }

    const userid = req.user.userid;

    try {
        await dbConnection.execute(
        "INSERT INTO answers (userid, questionid, answer) VALUES (?, ?, ?)",
        [userid, questionid, answer]
        );
        return res
        .status(StatusCodes.CREATED).json({ msg: "Answer posted successfully" });
    } catch (error) {
        console.log(error.message);
        // foreign key failed: this questionid doesn't exist
        if (error.code === "ER_NO_REFERENCED_ROW_2") {
        return res.status(StatusCodes.NOT_FOUND).json({ msg: "Question not found" });
        }
        return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({ msg: "Something went wrong, try again later" });
    }
}
async function getAnswers(req, res) {
    const questionid = req.params.question_id;

    try {
        // 1. does the question exist?
        const [question] = await dbConnection.execute(
        "SELECT questionid FROM questions WHERE questionid = ?",
        [questionid]
        );
        if (question.length === 0) {
        return res
            .status(StatusCodes.NOT_FOUND)
            .json({ msg: "Question not found" });
        }

        // 2. get its answers, with the username of each answerer
        const [answers] = await dbConnection.execute(
        `SELECT a.answerid, a.answer, a.questionid, u.username
        FROM answers a
        JOIN users u ON a.userid = u.userid
        WHERE a.questionid = ?
        ORDER BY a.answerid ASC`,
        [questionid]
        );

        return res.status(StatusCodes.OK).json({ answers });
    } catch (error) {
        console.log(error.message);
        return res
        .status(StatusCodes.INTERNAL_SERVER_ERROR)
        .json({ msg: "Something went wrong, try again later" });
    }
}

module.exports = { postAnswer, getAnswers };

