export function grade({ answers }) {
  const correctAnswers = [
    {
      id: "Q1",
      answer: "HyperText Markup Language",
    },
    {
      id: "Q2",
      answer: "Charles Babbage",
    },
    {
      id: "Q3",
      answer: "Mars",
    },
    {
      id: "Q4",
      answer: "1989",
    },
    {
      id: "Q5",
      answer: "CSS",
    },
    {
      id: "Q6",
      answer: "Keyboard",
    },
    {
      id: "Q7",
      answer: "Google",
    },
    {
      id: "Q8",
      answer: "Chrome",
    },
    {
      id: "Q9",
      answer: ["Java", "Python", "C++"],
    },
    {
      id: "Q10",
      answer: ["Mouse", "Keyboard", "Scanner"],
    },
    {
      id: "Q11",
      answer: ["Windows", "Linux", "macOS"],
    },
    {
      id: "Q12",
      answer: ["Image optimization", "Code minification", "Browser caching"],
    },
  ];

  const results = correctAnswers.map((item) => {
    if (Array.isArray(item.answer)) {
      const answerArray = item.answer;
      const sortedCorrectAnswer = answerArray.sort();
      const sortedUserAnswer = answers[item.id].sort();
      if (
        JSON.stringify(sortedCorrectAnswer) === JSON.stringify(sortedUserAnswer)
      ) {
        return { id: item.id, correct: true };
      }
      return { id: item.id, correct: false };
    }
    if (item.answer.toLowerCase() === answers[item.id].toLowerCase()) {
      return { id: item.id, correct: true };
    }
    return { id: item.id, correct: false };
  });

  const countCorrect = results.filter((value) => value.correct === true).length;

  return {
    score: countCorrect,
    total: correctAnswers.length,
    results: results,
  };
}
