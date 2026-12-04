    import { useEffect, useState } from "react";
    import { useParams, useNavigate } from "react-router-dom";
    import { FaArrowCircleRight, FaUser } from "react-icons/fa";
    import axios from "../axiosConfig"; // your axios instance
    import classes from "./Answer.module.css";
    



    function Answer() {
    const { questionid } = useParams();
    const token = localStorage.getItem("token");
    const authHeader = { headers: { Authorization: "Bearer " + token } };

    const [question, setQuestion] = useState(null);
    const [answers, setAnswers] = useState([]);
    const [answerText, setAnswerText] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const navigate = useNavigate();
    const [posting, setPosting] = useState(false); 

    async function loadData() {
        try {
        const q = await axios.get(`/questions/${questionid}`, authHeader);
        const a = await axios.get(`/answers/${questionid}`, authHeader);
        // handles both { question: {...} } and a plain object
        setQuestion(q.data.question || q.data);
        setAnswers(a.data.answers || a.data);
        } catch (err) {
            if (err.response?.status === 401) {
    localStorage.removeItem("token");
    navigate("/");
            return;
        }
        setError(err.response?.data?.msg || "Could not load this question.");
        } finally {
        setLoading(false);
        }
    }

    useEffect(() => {
        loadData();
    }, [questionid]);

    async function handleSubmit(e) {
        e.preventDefault();
        if (!answerText.trim()) {
        setError("Please write an answer first.");
        return;
        }
        setPosting(true);
        try {
        setError("");
        await axios.post(
            "/answers",
            { questionid, answer: answerText },
            authHeader
        );
        setAnswerText("");
        loadData(); // refresh the list
        } catch (err) {
            setError(err.response?.data?.msg || "Could not post your answer. Please try again.");
        } finally {
            setPosting(false);
        } 
    }

    if (loading) return <p className={classes.page}>Loading...</p>;

    return (
        <section className={classes.page}>
        <h2 className={classes.heading}>QUESTION</h2>
        {question && (
            <div className={classes.question}>
            <h3>
                <FaArrowCircleRight /> {question.title}
            </h3>
            <p>{question.description}</p>
            </div>
        )}

        <h2 className={classes.communityHeading}>Answer From The Community</h2>

        <div className={classes.answers}>
            {answers.length === 0 && <p>No answers yet. Be the first!</p>}
            {answers.map((a) => (
            <div key={a.answerid} className={classes.answerItem}>
                <div className={classes.user}>
                <div className={classes.avatar}>
                    <FaUser />
                </div>
                <span>{a.username}</span>
                </div>
                <p>{a.answer}</p>
            </div>
            ))}
        </div>

        {error && <p style={{ color: "red" }}>{error}</p>}

        <form className={classes.form} onSubmit={handleSubmit} noValidate>
            <textarea
            name="answer"
            placeholder="Your answer ..."
            rows="6"
            value={answerText}
            onChange={(e) => setAnswerText(e.target.value)}
            />
            <button type="submit" disabled={posting}>
  {posting ? "Posting..." : "Post Answer"}
</button>
        </form>
        </section>
    );
    }

    export default Answer;