import { useState, useCallback } from "react";
import QUESTIONS from "../questions.js";
import summary from "../assets/quiz-complete.png"
import QuestionTimer from "./QuestionTimer.jsx";


export default function Quiz() {

    const [userAnswers, setUserAnswers] = useState([]);
    const activeQuestionIndex = userAnswers.length;
    const quizIsComplete = activeQuestionIndex === QUESTIONS.length;

    if (quizIsComplete) {
        return <div id="summary">
            <img src={summary} alt="ending logo" />
            <h2>Quiz completed</h2>
        </div>
    }

    const shuffeledAnswers = [...QUESTIONS[activeQuestionIndex].options]
    shuffeledAnswers.sort(() => {
        return Math.random() - 0.5;
    });


    const handleSelectAnswer = useCallback(function handleSelectAnswer(answer){
        setUserAnswers((prevUserAnswers) => {
            return [
                ...prevUserAnswers,
                answer
            ]
        });
    }, [])

    const handleSkipAnswer = useCallback(() => {
        handleSelectAnswer(null);
    }, [handleSelectAnswer])

    return (
        <div id="quiz">
            <div id="question">
                <QuestionTimer key={activeQuestionIndex} timeOut={10000} onTimeout={handleSkipAnswer}></QuestionTimer>
                <h2>{QUESTIONS[activeQuestionIndex].text}</h2>
                <ul id="answers">
                    {shuffeledAnswers.map(option => {
                        return <li key={option} className="answer">
                            <button onClick={() => handleSelectAnswer(option)}>
                                {option}
                            </button>
                        </li>
                    })}
                </ul>
            </div>

        </div>
    );
}