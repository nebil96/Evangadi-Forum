    import React from 'react'

    import { Link ,useNavigate } from "react-router-dom";
    import { FaUser, FaChevronRight } from "react-icons/fa";
    import classes from "./Home.module.css";
    import { useEffect, useState } from "react";
    import axios from "../axiosConfig";


    function Home() {
        const [search, setSearch] = useState("");
        const navigate = useNavigate();
const [questions, setQuestions] = useState([]);
const [username, setUsername] = useState("");
const [loading, setLoading] = useState(true);
const [error, setError] = useState("");

useEffect(() => {
  function logout() {
    localStorage.removeItem("token");
    navigate("/");
  }

  async function loadData() {
    // 1. who is logged in
    try {
      const { data: user } = await axios.get("/users/check"); // use your real path
      setUsername(user.username);
    } catch (err) {
      if (err.response?.status === 401) return logout();
      setError("Could not verify your account. Please try again later.");
      setLoading(false);
      return;
    }

    // 2. all questions
    try {
      const { data } = await axios.get("/questions");
      setQuestions(data.questions);
    } catch (err) {
      const status = err.response?.status;
      if (status === 401) return logout();
      if (status !== 404) setError("Could not load questions. Please try again later.");
      // 404 here only means "no questions yet", so the list stays empty
    } finally {
      setLoading(false);
    }
  }

  loadData();
}, [navigate]);
const filteredQuestions = questions.filter((q) =>
  q.title.toLowerCase().includes(search.toLowerCase())
);
    return (
        <section className={classes.home}>
        <div className={classes.top}>
            <Link to="/ask" className={classes.askButton}>
            Ask Question
            </Link>
            <p>
            Welcome: <span className={classes.username}>{username}</span>
            </p>
        </div>

        <input
            type="text"
  placeholder="search question"
  className={classes.search}
  value={search}
  onChange={(e) => setSearch(e.target.value)}
        />

        <div className={classes.list}>
  {loading && <p className={classes.message}>Loading...</p>}
  {error && <p className={classes.message}>{error}</p>}
  {!loading && !error && filteredQuestions.length === 0 && (
    <p className={classes.message}>No questions yet. Be the first to ask!</p>
  )}
  {questions.length > 0 && filteredQuestions.length === 0 && (
  <p className={classes.message}>No questions match your search.</p>
)}

  {filteredQuestions.map((q) => (
    <Link
      key={q.questionid}
      to={`/question/${q.questionid}`}
      className={classes.item}
    >
      <div className={classes.user}>
        <div className={classes.avatar}>
          <FaUser />
        </div>
        <span>{q.username}</span>
      </div>
      <p className={classes.title}>{q.title}</p>
      <FaChevronRight className={classes.arrow} />
    </Link>
  ))}
</div>
        </section>
    );
    }

    export default Home;
