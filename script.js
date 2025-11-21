function checkAnswers() {
    const correctAnswers = {
        q1: 'b',
        q2: 'c',
        q3: 'b',
        q4: 'd',
        q5: 'c',
        q6: 'b',
        q7: 'a',
        q8: 'a',
        q9: 'b',
        q10: 'd'
    };

    let score = 0;

    for (const [question, correct] of Object.entries(correctAnswers)) {
        const selected = document.querySelector(`input[name="${question}"]:checked`);
        if (selected && selected.value === correct) {
            score++;
        }
    }

    document.getElementById("result").innerText = `Your score is ${score} out of ${Object.keys(correctAnswers).length}`;
}