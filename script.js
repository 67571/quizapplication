const questions = {
      q1: { question: "Which language runs in a web browser?", answer: "JavaScript" },
      q2: { question: "What does CSS stand for?", answer: "Cascading Style Sheets" },
      q3: { question: "What does HTML stand for?", answer: "HyperText Markup Language" },
      q4: { question: "Which symbol is used for comments in JavaScript?", answer: "//" },
      q5: { question: "Which company developed JavaScript?", answer: "Netscape" },
      q6: { question: "Inside which HTML element do we put JavaScript?", answer: "script" },
      q7: { question: "Which keyword is used to declare a variable in JS?", answer: "All of the above" },
      q8: { question: "Which HTML tag is used to link an external CSS file?", answer: "link" },
      q9: { question: "Which method is used to print messages in JS console?", answer: "console.log()" },
      q10: { question: "Which HTML attribute is used to define inline styles?", answer: "style" }
    };

    function submitQuiz() {
      let score = 0;
      let total = Object.keys(questions).length;
      let answersList = [];

      for (let key in questions) {
    const selected = document.querySelector(`input[name="${key}"]:checked`);
  const userAnswer = selected ? selected.value : "Not Answered";

  if (userAnswer === questions[key].answer) score++;

  answersList.push({
    question: questions[key].question,
    correct: questions[key].answer,
    user: userAnswer
  });
}
      // Save results in localStorage
      localStorage.setItem("quizResult", JSON.stringify({ score, total, answers: answersList }));

      // Redirect to results page
      window.location.href = "final.html";
    }