import React, { useEffect, useState } from "react";

export default function Question() {



    const [category, setCategory] = useState(null);
    const [question, setQuestion] = useState(null);
    const [answer, setAnswer] = useState(null);
    const [revealed, setRevealed] = useState(false);

    useEffect(() => {
        fetch("https://opentdb.com/api.php?amount=1&type=boolean")
            .then((res) => res.json())
            .then((data) => {
                const q = data.results[0];
                setCategory(q.category);
                setQuestion(q.question);
                setAnswer(q.correct_answer);
            });
    }, []);

    return (
        <div className="container">
            <div><strong>Category:</strong> {category}</div>

            <h3 dangerouslySetInnerHTML={{ __html: question }}></h3>

            <button onClick={() => setRevealed(true)}>Reveal Answer</button>


            {revealed ? <div className="answer">Answer: {answer}</div> : ""}
        </div>
    );
}
