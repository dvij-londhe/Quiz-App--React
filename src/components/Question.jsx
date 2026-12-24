import { useState } from "react";
import Options from "./Options.jsx";
import QuestionTimer from "./QuestionTimer.jsx";
import QUESTIONS from "../questions.js"
export default function Question({ index, onSelectAnswer, onTimeout }) {

    const [answer, setAnswer] = useState({
        selectedAnswer: "",
        isCorrect: null
    })

    function handleSelectAnswer(answer) {
        setAnswer({
            selectedAnswer: answer,
            isCorrect: null
        })

        setTimeout(() => {
            setAnswer({
                selectedAnswer: answer,
                isCorrect: QUESTIONS[index].options[0] === answer
            })

            setTimeout(() => {
                onSelectAnswer(answer);
            }, 2000)
        }, 1000);

    }

    let answerState = "";

    if (answer.selectedAnswer && answer.isCorrect !== null) {
        answerState = answer.isCorrect ? "correct" : "wrong";
    } else if(answer.selectedAnswer) {
        answerState = "answered";
    }

    return (
        <div id="question">
            <QuestionTimer timeOut={15000} onTimeout={onTimeout}></QuestionTimer>
            <h2>{QUESTIONS[index].text}</h2>
            <Options
                onSelectAnswer={handleSelectAnswer}
                options={QUESTIONS[index].options}
                selectedAnswer={answer.selectedAnswer}
                answerState={answerState} />
        </div>
    );
}