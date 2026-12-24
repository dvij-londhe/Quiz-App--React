import { useRef } from "react";
export default function Options({options, selectedAnswer, answerState, onSelectAnswer}) {

    const shuffledAnswers = useRef();

    if (!shuffledAnswers.current) {
        shuffledAnswers.current = [...options]
        shuffledAnswers.current.sort(() => {
            return Math.random() - 0.5;
        });
    }

    return <ul id="answers">
        {shuffledAnswers.current.map(option => {
            const isSelected = selectedAnswer === option;
            let cssClasses = "";

            if (answerState === "answered" && isSelected) {
                cssClasses = "selected"
            }
            if ((answerState === "correct" || answerState === "wrong") && isSelected) {
                cssClasses = answerState;
            }

            return <li key={option} className="answer">
                <button onClick={() => onSelectAnswer(option)}
                    className={cssClasses}
                    disabled={answerState !== ""}
                >
                    {option}
                </button>
            </li>
        })}
    </ul>
}