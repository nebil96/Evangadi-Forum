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
    const userid = req.user.userid;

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

        // 2. its answers, with like count and "did I like it"
        const [rows] = await dbConnection.execute(
        `SELECT a.answerid, a.answer, a.questionid, u.username,
                (SELECT COUNT(*) FROM answer_likes l WHERE l.answerid = a.answerid) AS likes,
                EXISTS(SELECT 1 FROM answer_likes l
                        WHERE l.answerid = a.answerid AND l.userid = ?) AS liked
        FROM answers a
        JOIN users u ON a.userid = u.userid
        WHERE a.questionid = ?
        ORDER BY a.answerid ASC`,
        [userid, questionid]
        );

        const answers = rows.map((row) => ({ ...row, liked: Boolean(row.liked) }));
        return res.status(StatusCodes.OK).json({ answers });
    } catch (error) {
        console.log(error.message);
        return res
        .status(StatusCodes.INTERNAL_SERVER_ERROR)
        .json({ msg: "Something went wrong, try again later" });
    }
    }
    async function toggleLike(req, res) {
    const answerid = req.params.answerid;
    const userid = req.user.userid; // from the token, never from the body

    try {
        // 1. does the answer exist?
        const [answer] = await dbConnection.execute(
        "SELECT answerid FROM answers WHERE answerid = ?",
        [answerid]
        );
        if (answer.length === 0) {
        return res
            .status(StatusCodes.NOT_FOUND)
            .json({ msg: "Answer not found" });
        }

        // 2. has this user already liked it?
        const [existing] = await dbConnection.execute(
        "SELECT likeid FROM answer_likes WHERE userid = ? AND answerid = ?",
        [userid, answerid]
        );

        let liked;
        if (existing.length > 0) {
        await dbConnection.execute(
            "DELETE FROM answer_likes WHERE userid = ? AND answerid = ?",
            [userid, answerid]
        );
        liked = false;
        } else {
        await dbConnection.execute(
            "INSERT INTO answer_likes (userid, answerid) VALUES (?, ?)",
            [userid, answerid]
        );
        liked = true;
        }

        // 3. the new total
        const [countRows] = await dbConnection.execute(
        "SELECT COUNT(*) AS total FROM answer_likes WHERE answerid = ?",
        [answerid]
        );

        return res
        .status(StatusCodes.OK)
        .json({ liked, likes: countRows[0].total });
    } catch (error) {
        console.log(error.message);
        return res
        .status(StatusCodes.INTERNAL_SERVER_ERROR)
        .json({ msg: "Something went wrong, try again later" });
    }
    }

    module.exports = {postAnswer, getAnswers, toggleLike  };

