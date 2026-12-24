import { useState, useCallback } from "react";
import QUESTIONS from "../questions.js";
import summary from "../assets/quiz-complete.png"
import QuestionTimer from "./QuestionTimer.jsx";
import Question from "./Question.jsx"

export default function Quiz() {

    const [userAnswers, setUserAnswers] = useState([]);
    const [answerState, setAnswerState] = useState("");
    const activeQuestionIndex = answerState === "" ? userAnswers.length : userAnswers.length - 1;
    const quizIsComplete = activeQuestionIndex === QUESTIONS.length;

    let shuffledAnswers;
    if (!quizIsComplete) {
        shuffledAnswers = [...QUESTIONS[activeQuestionIndex].options];
        shuffledAnswers.sort(() => {
            return Math.random() - 0.5;
        });
    }

    const handleSelectAnswer = useCallback(function handleSelectAnswer(answer) {

        setAnswerState("answered");

        setUserAnswers((prevUserAnswers) => {
            return [
                ...prevUserAnswers,
                answer
            ]
        });

        const timer = setTimeout(() => {
            if (QUESTIONS[activeQuestionIndex].options[0] === answer) {
                setAnswerState("correct");
            } else {
                setAnswerState("wrong");
            }

            setTimeout(() => {
                setAnswerState("");
            }, 2000)
        }, 1000);


    }, [activeQuestionIndex])

    const handleSkipAnswer = useCallback(() => {
        handleSelectAnswer(null);
    }, [handleSelectAnswer])

    if (quizIsComplete) {
        return <div id="summary">
            <img src={summary} alt="ending logo" />
            <h2>Quiz completed</h2>
        </div>
    }


    return (
        <div id="quiz">

            <Question
                key={activeQuestionIndex}
                questionText={QUESTIONS[activeQuestionIndex].text}
                onSelectAnswer={handleSelectAnswer}
                options={shuffledAnswers}
                selectedAnswer={userAnswers[userAnswers.length - 1]}
                answerState={answerState}
                onTimeout={handleSkipAnswer}
            />

        </div>
    );
}