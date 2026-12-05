// Hard-coded sample questions for the no-login sample test. No database.
export type SampleQuestion = {
  id: number;
  text: string;
  options: string[];
  answer: number; // index into options
  explain: string;
};

export const SAMPLE_SECONDS = 180;

export const SAMPLE_TITLE = "General knowledge sample test";

export const SAMPLE_QUESTIONS: SampleQuestion[] = [
  {
    id: 1,
    text: "Which data structure uses first in, first out (FIFO) ordering?",
    options: ["Stack", "Queue", "Binary tree", "Hash map"],
    answer: 1,
    explain: "A queue removes the oldest item first. A stack removes the newest.",
  },
  {
    id: 2,
    text: "What is the value of 3 + 4 x 2?",
    options: ["14", "10", "11", "24"],
    answer: 2,
    explain: "Multiplication comes first: 4 x 2 = 8, then 3 + 8 = 11.",
  },
  {
    id: 3,
    text: "Which of these is a primary colour of light?",
    options: ["Yellow", "Green", "Orange", "Purple"],
    answer: 1,
    explain: "Red, green and blue are the primary colours of light.",
  },
  {
    id: 4,
    text: "In HTTP, which status code means the page was not found?",
    options: ["200", "301", "404", "500"],
    answer: 2,
    explain: "404 means the server could not find the requested page.",
  },
  {
    id: 5,
    text: "What is the chemical symbol for water?",
    options: ["O2", "H2O", "CO2", "HO"],
    answer: 1,
    explain: "Water is two hydrogen atoms bonded to one oxygen atom: H2O.",
  },
];
