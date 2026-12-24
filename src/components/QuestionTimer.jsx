import { useEffect, useState } from "react";


export default function QuestionTimer({ timeOut, onTimeout, mode }) {

    const [remainingTime, setRemainingTime] = useState(timeOut);


    useEffect(() => {
        const timeoutId = setTimeout(onTimeout, timeOut);

        return () => {
            clearTimeout(timeoutId);
        }

    }, [onTimeout, timeOut])


    useEffect(() => {
        const intervalId = setInterval(() => {
            setRemainingTime(prevRemainingTime => prevRemainingTime - 10);
        }, 10);

        return () => {
            clearInterval(intervalId);
        }
    }, []);




    return <progress className={mode} value={remainingTime} max={timeOut} id="question-time" />
}