    import { useEffect, useState } from "react";
    import { Link, useNavigate, useParams } from "react-router-dom";
    import { FaArrowCircleRight, FaUser, FaHeart, FaRegHeart  } from "react-icons/fa";
    import axios from "../axiosConfig";
    import classes from "./Answer.module.css";
    

    function Answer() {
    const { questionid } = useParams();
    const navigate = useNavigate();

    const [question, setQuestion] = useState(null);
    const [answers, setAnswers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [answerText, setAnswerText] = useState("");
    const [formError, setFormError] = useState("");
    const [sending, setSending] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        async function loadData() {
        try {
            // both requests at the same time
            const [questionRes, answersRes] = await Promise.all([
            axios.get(`/questions/${questionid}`),
            axios.get(`/answers/${questionid}`),
            ]);
            setQuestion(questionRes.data.question);
            setAnswers(answersRes.data.answers);
        } catch (err) {
            const status = err.response?.status;
            if (status === 401) {
            localStorage.removeItem("token");
            navigate("/");
            return;
            }
            if (status === 404) {
            setError("Question not found.");
            } else {
            setError("Could not load this question. Please try again later.");
            }
        } finally {
            setLoading(false);
        }
        }

        loadData();
    }, [questionid, navigate]);

        async function handleSubmit(e) {
    e.preventDefault();
    setFormError("");

    // 1. validate
    if (!answerText.trim()) {
        setFormError("Please write your answer");
        return;
    }

    // 2. send, then reload the list
    setSending(true);
    try {
        await axios.post("/answers", {
        questionid,
        answer: answerText.trim(),
        });

        const { data } = await axios.get(`/answers/${questionid}`);
        setAnswers(data.answers);
        setAnswerText("");
    } catch (err) {
        if (err.response?.status === 401) {
        localStorage.removeItem("token");
        navigate("/");
        return;
        }
        setFormError(err.response?.data?.msg || "Something went wrong, try again later");
    } finally {
        setSending(false);
    }
    }

        async function handleLike(answerid) {
    try {
        const { data } = await axios.post(`/answers/${answerid}/like`);

        // update only the answer that was clicked
        setAnswers((current) =>
        current.map((a) =>
            a.answerid === answerid
            ? { ...a, liked: data.liked, likes: data.likes }
            : a
        )
        );
    } catch (err) {
        if (err.response?.status === 401) {
        localStorage.removeItem("token");
        navigate("/");
        return;
        }
        console.log(err.response?.data?.msg || err.message);
    }
    }
    return (
        <section className={classes.page}>
        {loading && <p className={classes.message}>Loading...</p>}

        {error && (
            <>
            <p className={classes.message}>{error}</p>
            <Link to="/home" className={classes.back}>
                Back to questions
            </Link>
            </>
        )}

        {question && (
            <>
            <h2 className={classes.heading}>QUESTION</h2>
            <div className={classes.question}>
                <h3>
                <FaArrowCircleRight /> {question.title}
                </h3>
                <p>{question.description}</p>
            </div>

            <h2 className={classes.communityHeading}>Answer From The Community</h2>

            <div className={classes.answers}>
                {answers.length === 0 && (
                <p className={classes.message}>
                    No answers yet. Be the first to answer!
                </p>
                )}
    {answers.map((a) => (
    <div key={a.answerid} className={classes.answerItem}>
        <div className={classes.user}>
        <div className={classes.avatar}>
            <FaUser />
        </div>
        <span>{a.username}</span>
        </div>

        <p>{a.answer}</p>

        <button
        type="button"
        className={classes.likeButton}
        onClick={() => handleLike(a.answerid)}
        aria-label={a.liked ? "Unlike this answer" : "Like this answer"}
        >
        {a.liked ? <FaHeart className={classes.liked} /> : <FaRegHeart />}
        <span>{a.likes}</span>
        </button>
    </div>
    ))}
            </div>

                <form className={classes.form} onSubmit={handleSubmit} noValidate>
    <textarea
        name="answer"
        placeholder="Your answer ..."
        rows="6"
        value={answerText}
        onChange={(e) => {
        setAnswerText(e.target.value);
        setFormError("");
        }}
        className={formError ? classes.inputError : ""}
    />
    {formError && <small className={classes.errorText}>{formError}</small>}
    <button type="submit" disabled={sending}>
        {sending ? "Posting..." : "Post Answer"}
    </button>
    </form>
            </>
        )}
        </section>
    );
    }

    export default Answer;