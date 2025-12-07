export function questions() {
  return {
    data: [
      {
        id: "Q1",
        type: "text",
        question: "What does HTML stand for?",
      },
      {
        id: "Q2",
        type: "text",
        question: "Who is known as the father of computers?",
      },
      {
        id: "Q3",
        type: "text",
        question: "What planet is known as the Red Planet?",
      },
      {
        id: "Q4",
        type: "text",
        question: "What year was the World Wide Web first introduced?",
      },
      {
        id: "Q5",
        type: "radio",
        question: "Which language is primarily used for styling web pages?",
        choices: ["HTML", "CSS", "JavaScript", "Python"],
      },
      {
        id: "Q6",
        type: "radio",
        question: "Which device is used to input text into a computer?",
        choices: ["Monitor", "Keyboard", "Printer", "Speaker"],
      },
      {
        id: "Q7",
        type: "radio",
        question: "Which company developed the Android operating system?",
        choices: ["Apple", "Google", "Microsoft", "IBM"],
      },
      {
        id: "Q8",
        type: "radio",
        question: "Which of the following is a web browser?",
        choices: ["Linux", "Windows", "Chrome", "Android"],
      },
      {
        id: "Q9",
        type: "checkbox",
        question: "Which of the following are programming languages?",
        choices: ["Java", "Python", "HTML", "C++"],
      },
      {
        id: "Q10",
        type: "checkbox",
        question: "Which are input devices?",
        choices: ["Mouse", "Keyboard", "Monitor", "Scanner"],
      },
      {
        id: "Q11",
        type: "checkbox",
        question: "Which of the following are operating systems?",
        choices: ["Windows", "Linux", "Google Chrome", "macOS"],
      },
      {
        id: "Q12",
        type: "checkbox",
        question: "Which practices help improve website performance?",
        choices: [
          "Image optimization",
          "Code minification",
          "Using large uncompressed videos",
          "Browser caching",
        ],
      },
    ],
  };
}
