import Options from "./Options.jsx";
import QuestionTimer from "./QuestionTimer.jsx";
export default function Question({questionText, onSelectAnswer, options, selectedAnswer, answerState, onTimeout}) {
    return (
        <div id="question">
            <QuestionTimer timeOut={15000} onTimeout={onTimeout}></QuestionTimer>
            <h2>{questionText}</h2>
            <Options
                onSelectAnswer={onSelectAnswer}
                options={options}
                selectedAnswer={selectedAnswer}
                answerState={answerState} />
        </div>
    );
}