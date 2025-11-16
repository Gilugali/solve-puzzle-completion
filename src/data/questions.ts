export interface Question {
  id: number;
  type: 'math' | 'chemistry';
  question: string;
  answer: number | string;
  explanation?: string;
}

export const questions: Question[] = [
  {
    id: 1,
    type: 'math',
    question: 'What is 15 + 27?',
    answer: 42,
  },
  {
    id: 2,
    type: 'math',
    question: 'What is 8 × 7?',
    answer: 56,
  },
  {
    id: 3,
    type: 'math',
    question: 'What is 144 ÷ 12?',
    answer: 12,
  },
  {
    id: 4,
    type: 'math',
    question: 'What is 5² + 3²?',
    answer: 34,
  },
  {
    id: 5,
    type: 'math',
    question: 'What is 100 - 37?',
    answer: 63,
  },
  {
    id: 6,
    type: 'chemistry',
    question: 'What is the chemical symbol for water?',
    answer: 'H2O',
  },
  {
    id: 7,
    type: 'chemistry',
    question: 'What is the atomic number of carbon?',
    answer: 6,
  },
  {
    id: 8,
    type: 'chemistry',
    question: 'What is the chemical formula for table salt?',
    answer: 'NaCl',
  },
  {
    id: 9,
    type: 'math',
    question: 'What is 3³?',
    answer: 27,
  },
  {
    id: 10,
    type: 'math',
    question: 'What is 50% of 80?',
    answer: 40,
  },
];

