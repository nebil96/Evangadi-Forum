const dbConnection = require ("../DB/dbConfig");
const { StatusCodes } = require("http-status-codes");
const { randomUUID } = require("crypto");
const { STATUS_CODES } = require("http");

async function postQuestion(req, res){
    const {title, description, tag} = req.body;
// validate input
if(!title?.trim() || !description?.trim()){
    return res.status(StatusCodes.BAD_REQUEST).json({msg: "Please provide title and description"});
}
if (title.length > 50){
    return res.status(StatusCodes.BAD_REQUEST).json({msg: "Title must be 50 characters or less"})
}
// 2. user comes from the token (set by authMiddleware).
const userid = req.user.userid;
const questionid = randomUUID();
try{
     // 3. insert with placeholders
    await dbConnection.execute(
        "INSERT INTO questions (questionid, userid, title, description, tag) VALUES (?,?,?,?,?)",
        [questionid, userid, title, description, tag || null]
    );

    return res.status(StatusCodes.CREATED).json({msg: "Question created successfully", questionid});

}catch(error){
    console.log(error)
    return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({msg: "Something went wrong, try again later" })
    }
}
    async function getAllQuestions(req, res) {
    try {
        const [questions] = await dbConnection.execute(
        `SELECT q.questionid, q.title, q.description, q.tag, u.username
        FROM questions q
        JOIN users u ON q.userid = u.userid
        ORDER BY q.id DESC`
        );

        if (questions.length === 0) {
        return res
            .status(StatusCodes.NOT_FOUND)
            .json({ msg: "No questions found" });
        }

        return res.status(StatusCodes.OK).json({ questions });
    } catch (error) {
        console.log(error.message);
        return res
        .status(StatusCodes.INTERNAL_SERVER_ERROR)
        .json({ msg: "Something went wrong, try again later" });
    }
}
async function getSingleQuestion(req, res) {
    const questionid = req.params.question_id;

    try {
        const [rows] = await dbConnection.execute(
        `SELECT q.questionid, q.title, q.description, q.tag, u.username
        FROM questions q
        JOIN users u ON q.userid = u.userid
        WHERE q.questionid = ?`,
        [questionid]
        );

        if (rows.length === 0) {
        return res
            .status(StatusCodes.NOT_FOUND)
            .json({ msg: "Question not found" });
        }

        return res.status(StatusCodes.OK).json({ question: rows[0] });
    } catch (error) {
        console.log(error.message);
        return res
        .status(StatusCodes.INTERNAL_SERVER_ERROR)
        .json({ msg: "Something went wrong, try again later" });
    }
}
module.exports = { postQuestion, getAllQuestions, getSingleQuestion };
