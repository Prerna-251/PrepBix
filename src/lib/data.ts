import { PlaceHolderImages } from './placeholder-images';

export const categories = [
  {
    id: 1,
    slug: 'quantitative-aptitude',
    name: 'Quantitative Aptitude',
    description: 'Master topics like percentages, profit & loss, time & work, and more.',
    image: PlaceHolderImages.find(p => p.id === 'quant-apt')?.imageUrl,
  },
  {
    id: 2,
    slug: 'logical-reasoning',
    name: 'Logical Reasoning',
    description: 'Sharpen your skills in puzzles, series, and analytical reasoning.',
    image: PlaceHolderImages.find(p => p.id === 'logical-res')?.imageUrl,
  },
  {
    id: 3,
    slug: 'verbal-ability',
    name: 'Verbal Ability',
    description: 'Improve your command of English with grammar and comprehension.',
    image: PlaceHolderImages.find(p => p.id === 'verbal-abl')?.imageUrl,
  },
  {
    id: 4,
    slug: 'coding',
    name: 'Coding',
    description: 'Practice coding problems on data structures and algorithms.',
    image: PlaceHolderImages.find(p => p.id === 'coding-prac')?.imageUrl,
  },
];

export const topics = [
  // Quantitative Aptitude
  { id: 101, categoryId: 1, slug: 'profit-and-loss', name: 'Profit and Loss' },
  { id: 102, categoryId: 1, slug: 'percentages', name: 'Percentages' },
  { id: 103, categoryId: 1, slug: 'time-and-work', name: 'Time and Work' },
  // Logical Reasoning
  { id: 201, categoryId: 2, slug: 'number-series', name: 'Number Series' },
  { id: 202, categoryId: 2, slug: 'blood-relations', name: 'Blood Relations' },
  // Verbal Ability
  { id: 301, categoryId: 3, slug: 'synonyms-and-antonyms', name: 'Synonyms & Antonyms' },
  // Coding
  { id: 401, categoryId: 4, slug: 'arrays', name: 'Arrays' },
];

export const questions = [
  {
    id: 10101,
    topicId: 101,
    text: 'A man buys a fan for Rs. 1000 and sells it at a loss of 15%. What is the selling price of the fan?',
    options: ['Rs. 850', 'Rs. 900', 'Rs. 750', 'Rs. 800'],
    correctAnswer: 'Rs. 850',
    explanation: 'Selling Price = Cost Price * (1 - Loss Percentage/100) = 1000 * (1 - 15/100) = 1000 * 0.85 = Rs. 850.',
    difficulty: 'Easy',
  },
   {
    id: 10102,
    topicId: 101,
    text: 'If a pen is sold for Rs. 45, the profit is 10%. What would be the cost price?',
    options: ['Rs. 40.91', 'Rs. 41', 'Rs. 39.50', 'Rs. 40'],
    correctAnswer: 'Rs. 40.91',
    explanation: 'Cost Price = Selling Price / (1 + Profit Percentage/100) = 45 / 1.1 = Rs. 40.91.',
    difficulty: 'Medium',
  },
];

export const videos = [
  {
    id: 1,
    topicId: 101,
    title: 'Profit and Loss Basics - Complete Concept',
    channelName: 'Study Smart',
    duration: '15:30',
    difficulty: 'Easy',
    url: 'https://www.youtube.com/watch?v=videoseries',
  },
  {
    id: 2,
    topicId: 101,
    title: 'Advanced Profit and Loss Problems',
    channelName: 'Career Ride',
    duration: '25:10',
    difficulty: 'Hard',
    url: 'https://www.youtube.com/watch?v=videoseries',
  },
];

export const mistakeBook = [
  {
    id: 1,
    questionId: 10102,
    topicName: 'Profit and Loss',
    wrongCount: 2,
    lastAttempted: '2024-05-20',
  },
];

export const mockTests = [
  { id: 1, companyName: 'TCS', icon: '/icons/tcs.png' },
  { id: 2, companyName: 'Infosys', icon: '/icons/infosys.png' },
  { id: 3, companyName: 'Wipro', icon: '/icons/wipro.png' },
  { id: 4, companyName: 'Accenture', icon: '/icons/accenture.png' },
  { id: 5, companyName: 'Capgemini', icon: '/icons/capgemini.png' },
];

export const dashboardStats = {
  totalAttempted: 1250,
  totalCorrect: 980,
  totalQuizzes: 45,
  accuracy: 78.4,
  strongTopics: ['Percentages', 'Number Series'],
  weakTopics: ['Profit and Loss', 'Time and Work'],
  averageTime: '1m 15s',
};

export const topicAccuracyData = [
  { name: 'Percentages', accuracy: 92 },
  { name: 'Profit & Loss', accuracy: 65 },
  { name: 'Time & Work', accuracy: 71 },
  { name: 'Number Series', accuracy: 88 },
  { name: 'Blood Relations', accuracy: 75 },
  { name: 'Synonyms', accuracy: 81 },
];

export const weeklyProgressData = [
  { week: 'Week 1', questions: 30, quizzes: 2 },
  { week: 'Week 2', questions: 50, quizzes: 4 },
  { week: 'Week 3', questions: 45, quizzes: 3 },
  { week: 'Week 4', questions: 70, quizzes: 5 },
];
