    import { FaArrowCircleRight } from "react-icons/fa";
    import classes from "./HowItWorks.module.css";

    const steps = [
    "Create an account or log in.",
    "Browse the questions on the Home page.",
    "Click a question to read it and see the answers.",
    "Share your knowledge by posting an answer.",
    "Click Ask Question to post your own question.",
    ];

    function HowItWorks() {
    return (
        <section className={classes.page}>
        <h2 className={classes.heading}>How Evangadi Forum Works</h2>
        <ul className={classes.list}>
            {steps.map((step) => (
            <li key={step}>
                <FaArrowCircleRight /> {step}
            </li>
            ))}
        </ul>
        </section>
    );
    }

    export default HowItWorks;