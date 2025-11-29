const quizQuestions = [
  { question: "What is the capital of France?", answer: "paris" },
  { question: "Which language runs in a web browser?", answer: "javascript" },
  { question: "What keyword is used to declare a variable in JavaScript?", answer: "let" },
  { question: "What does HTML stand for?", answer: "hypertext markup language" },
  { question: "Which company developed JavaScript?", answer: "netscape" }
];
function runQuiz() {
  let score = 0; 
  for (let i = 0; i < quizQuestions.length; i++) {
    let userAnswer = prompt(`Question ${i + 1}: ${quizQuestions[i].question}`);
    if (userAnswer) {
      userAnswer = userAnswer.toLowerCase().trim();
    } else {
      userAnswer = "";
    }
    if (userAnswer === quizQuestions[i].answer) {
      alert("✅ Correct!");
      score++;
    } else {
      alert(`❌ Wrong! The correct answer is "${quizQuestions[i].answer}".`);
    }
  }
  alert(`🎯 Quiz Complete!\nYour Final Score: ${score} out of ${quizQuestions.length}`);
}
runQuiz();
