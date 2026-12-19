import { useState } from "react";
import QUESTIONS from "../questions.js";


export default function Quiz() {

    const [userAnswers, setUserAnswers] = useState([]);
    const activeQuestionIndex = userAnswers.length;

    function handleSelectAnswer(answer) {
        setUserAnswers((prevUserAnswers) => {
            return [
                ...prevUserAnswers,
                answer
            ]
        })


    }

    return (
        <div id="quiz">
            <div id="question">
                <h2>{QUESTIONS[activeQuestionIndex].text}</h2>
                <ul id="answers">
                    {QUESTIONS[activeQuestionIndex].options.map(option => {
                        return <li key={option} className="answer">
                                    <button onClick={() => handleSelectAnswer(option)}>
                                        {option}
                                    </button>
                                </li>})}
                </ul>
            </div>
        </div>
    );
}