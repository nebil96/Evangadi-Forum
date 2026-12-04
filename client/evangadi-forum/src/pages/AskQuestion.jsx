    import { FaArrowCircleRight } from "react-icons/fa";
    import classes from "./AskQuestion.module.css";
    import { useState } from "react";
    import { useNavigate } from "react-router-dom";
import axios from "../axiosConfig";


    function AskQuestion() {
        const [formData, setFormData] = useState({ title: "", description: "" });
        const [errors, setErrors] = useState({});
        const navigate = useNavigate();
        const [serverError, setServerError] = useState("");
        const [sending, setSending] = useState(false);

    function handleChange(e) {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    setErrors({ ...errors, [name]: "" }); // clears only the field being edited
    setServerError("");
    }

    async function handleSubmit(e) {
    e.preventDefault();

    // 1. read the values
    const { title, description } = formData;
    const newErrors = {};

    // 2. validate
    if (!title.trim()) {
        newErrors.title = "Title is required";
    } else if (title.trim().length > 50) {
        newErrors.title = "Title must be 50 characters or less";
    }

    if (!description.trim()) {
        newErrors.description = "Description is required";
    }

    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return; // stop if any error
setSending(true);
try {
    await axios.post("/questions", {
        title: title.trim(),
        description: description.trim(),
    });
    navigate("/home");
    } catch (err) {
    if (err.response?.status === 401) {
        localStorage.removeItem("token");
        navigate("/");
        return;
    }
    setServerError(err.response?.data?.msg || "Something went wrong, try again later");
    } finally {
    setSending(false);
    }
    console.log("valid, ready to send:", formData);
    }
    return (
        <section className={classes.ask}>
        <div className={classes.steps}>
            <h2>Steps To Write A Good Question</h2>
            <ul>
            <li><FaArrowCircleRight /> Summarize your problem in a one-line title.</li>
            <li><FaArrowCircleRight /> Describe your problem in more detail.</li>
            <li><FaArrowCircleRight /> Describe what you tried and what you expected to happen.</li>
            <li><FaArrowCircleRight /> Review your question and post it here.</li>
            </ul>
        </div>

        <div className={classes.formBox}>
            <h3>Post Your Question</h3>
            <form onSubmit={handleSubmit} noValidate>
    <div className={classes.field}>
        <input
        type="text"
        name="title"
        placeholder="Question title"
        value={formData.title}
        onChange={handleChange}
        className={errors.title ? classes.inputError : ""}
        />
        {errors.title && <small className={classes.errorText}>{errors.title}</small>}
    </div>

    <div className={classes.field}>
        <textarea
        name="description"
        placeholder="Question detail ..."
        rows="6"
        value={formData.description}
        onChange={handleChange}
        className={errors.description ? classes.inputError : ""}
        />
        {errors.description && (
        <small className={classes.errorText}>{errors.description}</small>
        )}
    </div>

    <button type="submit" disabled={sending}>
    {sending ? "Posting..." : "Post Question"}
</button>
    </form>
        </div>
        </section>
    );
    }

    export default AskQuestion;