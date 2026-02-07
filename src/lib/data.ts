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
  { id: 104, categoryId: 1, slug: 'simple-and-compound-interest', name: 'Simple & Compound Interest' },
  { id: 105, categoryId: 1, slug: 'ratio-and-proportion', name: 'Ratio and Proportion' },
  // Logical Reasoning
  { id: 201, categoryId: 2, slug: 'number-series', name: 'Number Series' },
  { id: 202, categoryId: 2, slug: 'blood-relations', name: 'Blood Relations' },
  { id: 203, categoryId: 2, slug: 'syllogism', name: 'Syllogism' },
  { id: 204, categoryId: 2, slug: 'coding-decoding', name: 'Coding-Decoding' },
  // Verbal Ability
  { id: 301, categoryId: 3, slug: 'synonyms-and-antonyms', name: 'Synonyms & Antonyms' },
  { id: 302, categoryId: 3, slug: 'reading-comprehension', name: 'Reading Comprehension' },
  { id: 303, categoryId: 3, slug: 'sentence-correction', name: 'Sentence Correction' },
  // Coding
  { id: 401, categoryId: 4, slug: 'arrays', name: 'Arrays' },
  { id: 402, categoryId: 4, slug: 'strings', name: 'Strings' },
  { id: 403, categoryId: 4, slug: 'linked-lists', name: 'Linked Lists' },
];

export const questions = [
  // Profit and Loss (101)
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
  // Percentages (102)
  { id: 10201, topicId: 102, text: 'If 30% of a number is 150, what is the number?', options: ['500', '450', '400', '550'], correctAnswer: '500', explanation: 'Let the number be x. 0.30 * x = 150 => x = 150 / 0.30 = 500.', difficulty: 'Easy' },
  { id: 10202, topicId: 102, text: 'A student scores 75 marks out of 120. What is the percentage of marks obtained?', options: ['62.5%', '60%', '65%', '70%'], correctAnswer: '62.5%', explanation: '(75 / 120) * 100 = 62.5%.', difficulty: 'Easy' },
  // Time and Work (103)
  { id: 10301, topicId: 103, text: 'A can do a piece of work in 10 days and B can do it in 15 days. How long will they take if they work together?', options: ['5 days', '6 days', '7 days', '8 days'], correctAnswer: '6 days', explanation: 'A\'s 1 day work = 1/10. B\'s 1 day work = 1/15. (A+B)\'s 1 day work = 1/10 + 1/15 = 5/30 = 1/6. So they will take 6 days together.', difficulty: 'Easy' },
  // Simple & Compound Interest (104)
  { id: 10401, topicId: 104, text: 'Find the simple interest on Rs. 5000 for 2 years at 10% per annum.', options: ['Rs. 1000', 'Rs. 1050', 'Rs. 1100', 'Rs. 950'], correctAnswer: 'Rs. 1000', explanation: 'SI = (P * R * T) / 100 = (5000 * 10 * 2) / 100 = Rs. 1000.', difficulty: 'Easy' },
  { id: 10402, topicId: 104, text: 'What is the compound interest on Rs. 1000 for 2 years at 10% per annum compounded annually?', options: ['Rs. 200', 'Rs. 210', 'Rs. 220', 'Rs. 190'], correctAnswer: 'Rs. 210', explanation: 'Amount = P(1 + R/100)^T = 1000(1 + 10/100)^2 = 1000 * 1.1 * 1.1 = 1210. CI = Amount - Principal = 1210 - 1000 = Rs. 210.', difficulty: 'Medium' },
  // Ratio and Proportion (105)
  { id: 10501, topicId: 105, text: 'If a:b = 2:3 and b:c = 4:5, find a:b:c.', options: ['8:12:15', '2:3:5', '2:4:5', '8:12:20'], correctAnswer: '8:12:15', explanation: 'a/b = 2/3, b/c = 4/5. Make b common. a:b = 8:12, b:c = 12:15. So, a:b:c = 8:12:15.', difficulty: 'Easy' },
  // Number Series (201)
  { id: 20101, topicId: 201, text: 'Find the next number in the series: 2, 5, 10, 17, 26, ?', options: ['37', '35', '36', '38'], correctAnswer: '37', explanation: 'The pattern is n^2 + 1. 1^2+1=2, 2^2+1=5, 3^2+1=10, 4^2+1=17, 5^2+1=26, 6^2+1=37.', difficulty: 'Easy' },
  // Blood Relations (202)
  { id: 20201, topicId: 202, text: 'Pointing to a man, a woman said, "His mother is the only daughter of my mother." How is the woman related to the man?', options: ['Mother', 'Sister', 'Niece', 'Aunt'], correctAnswer: 'Mother', explanation: 'The only daughter of my mother is myself. So the woman is the mother of the man.', difficulty: 'Medium' },
  // Syllogism (203)
  { id: 20301, topicId: 203, text: 'Statements: All cats are dogs. All dogs are monkeys. Conclusions: I. All cats are monkeys. II. All monkeys are cats.', options: ['Only conclusion I follows', 'Only conclusion II follows', 'Both follow', 'Neither follows'], correctAnswer: 'Only conclusion I follows', explanation: 'Since all cats are dogs and all dogs are monkeys, it directly follows that all cats are monkeys. The reverse is not necessarily true.', difficulty: 'Medium' },
  // Coding-Decoding (204)
  { id: 20401, topicId: 204, text: 'If "APPLE" is coded as "BQQMF", how is "ORANGE" coded?', options: ['PSBOHF', 'PSBOFG', 'PSOBHF', 'PSBOGF'], correctAnswer: 'PSBOHF', explanation: 'Each letter is moved one step forward in the alphabet. A->B, P->Q, P->Q, L->M, E->F. Similarly for ORANGE.', difficulty: 'Easy' },
  // Synonyms & Antonyms (301)
  { id: 30101, topicId: 301, text: 'What is a synonym for "ephemeral"?', options: ['Eternal', 'Transient', 'Permanent', 'Enduring'], correctAnswer: 'Transient', explanation: 'Ephemeral means lasting for a very short time, which is synonymous with transient.', difficulty: 'Medium' },
  // Reading Comprehension (302)
  { id: 30201, topicId: 302, text: 'This is a placeholder for a reading comprehension question. The passage would be presented here, followed by a question about its main idea or a specific detail.', options: ['Correct Main Idea', 'Incorrect Detail', 'Out of Context Option', 'Vague Statement'], correctAnswer: 'Correct Main Idea', explanation: 'The correct answer is the one that best summarizes the central theme of the provided passage.', difficulty: 'Easy' },
  // Sentence Correction (303)
  { id: 30301, topicId: 303, text: 'Identify the error: "He is one of the person who is always against the plan."', options: ['one of the person who is', 'always against', 'the plan', 'No error'], correctAnswer: 'one of the person who is', explanation: 'The phrase "one of the" should be followed by a plural noun ("persons" or "people") and a plural verb ("are"). The correct sentence is "He is one of the people who are always against the plan."', difficulty: 'Medium' },
  // Arrays (401)
  { id: 40101, topicId: 401, text: 'What is the time complexity to access an element in an array by its index?', options: ['O(1)', 'O(n)', 'O(log n)', 'O(n^2)'], correctAnswer: 'O(1)', explanation: 'Accessing an element by its index in an array is a constant time operation because the memory location can be calculated directly.', difficulty: 'Easy' },
  // Strings (402)
  { id: 40201, topicId: 402, text: 'How do you reverse a string "hello" in Python?', options: ['"hello"[::-1]', '"hello".reverse()', 'reverse("hello")', 'string.reverse("hello")'], correctAnswer: '"hello"[::-1]', explanation: 'Python\'s slice notation [::-1] is a common and idiomatic way to create a reversed copy of a string.', difficulty: 'Easy' },
  // Linked Lists (403)
  { id: 40301, topicId: 403, text: 'What is a major disadvantage of a singly linked list compared to an array?', options: ['Slow random access to elements', 'Wasted memory', 'Fixed size', 'Difficult to insert elements at the beginning'], correctAnswer: 'Slow random access to elements', explanation: 'To access the Nth element in a linked list, you have to traverse from the head node, which takes O(n) time, unlike an array\'s O(1) random access.', difficulty: 'Medium' },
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
  { id: 3, topicId: 102, title: 'Percentages Made Easy', channelName: 'Math Antics', duration: '12:45', difficulty: 'Easy', url: 'https://www.youtube.com/watch?v=videoseries' },
  { id: 4, topicId: 103, title: 'Time and Work Shortcut Tricks', channelName: 'Feel Free to Learn', duration: '18:20', difficulty: 'Medium', url: 'https://www.youtube.com/watch?v=videoseries' },
  { id: 5, topicId: 104, title: 'Simple vs Compound Interest Explained', channelName: 'Khan Academy', duration: '22:00', difficulty: 'Easy', url: 'https://www.youtube.com/watch?v=videoseries' },
  { id: 6, topicId: 105, title: 'Ratio and Proportion for Beginners', channelName: 'EduDose', duration: '10:55', difficulty: 'Easy', url: 'https://www.youtube.com/watch?v=videoseries' },
  { id: 7, topicId: 201, title: 'Number Series Masterclass', channelName: 'TalentSprint', duration: '30:15', difficulty: 'Medium', url: 'https://www.youtube.com/watch?v=videoseries' },
  { id: 8, topicId: 202, title: 'How to Solve Blood Relation Questions', channelName: 'Oliveboard', duration: '14:00', difficulty: 'Easy', url: 'https://www.youtube.com/watch?v=videoseries' },
  { id: 9, topicId: 203, title: 'Syllogism Tricks', channelName: 'Adda247', duration: '21:30', difficulty: 'Medium', url: 'https://www.youtube.com/watch?v=videoseries' },
  { id: 10, topicId: 204, title: 'Coding Decoding Basics', channelName: 'Mahendras', duration: '11:40', difficulty: 'Easy', url: 'https://www.youtube.com/watch?v=videoseries' },
  { id: 11, topicId: 301, title: 'Vocabulary - Synonyms & Antonyms', channelName: 'English with Lucy', duration: '19:05', difficulty: 'Medium', url: 'https://www.youtube.com/watch?v=videoseries' },
  { id: 12, topicId: 401, title: 'Arrays in Data Structures', channelName: 'mycodeschool', duration: '20:10', difficulty: 'Easy', url: 'https://www.youtube.com/watch?v=videoseries' },
  { id: 13, topicId: 402, title: 'String Manipulation in Python', channelName: 'Corey Schafer', duration: '35:00', difficulty: 'Medium', url: 'https://www.youtube.com/watch?v=videoseries' },
  { id: 14, topicId: 403, title: 'Introduction to Linked Lists', channelName: 'freeCodeCamp.org', duration: '45:30', difficulty: 'Medium', url: 'https://www.youtube.com/watch?v=videoseries' },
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
  { id: 1, companyName: 'TCS', icon: '/icons/tcs.png', questions: [
      { id: 101, text: 'A train 125 m long passes a man, running at 5 km/hr in the same direction in which the train is going, in 10 seconds. The speed of the train is:', options: ['45 km/hr', '50 km/hr', '54 km/hr', '55 km/hr'], correctAnswer: '50 km/hr', explanation: 'Relative speed = (125 / 10) m/s = 12.5 m/s = (12.5 * 18/5) km/hr = 45 km/hr. Let speed of train be x. x - 5 = 45 => x = 50 km/hr.', difficulty: 'Medium'},
      { id: 102, text: 'What is the output of the following C code? #include <stdio.h> int main() { int i = 5; printf("%d %d %d", i++, i, ++i); return 0; }', options: ['5 6 7', '7 6 5', '6 5 7', 'Output is compiler dependent'], correctAnswer: 'Output is compiler dependent', explanation: 'The evaluation order of arguments in a function call is not defined by the C standard, so the output can vary between different compilers.', difficulty: 'Hard'},
  ] },
  { id: 2, companyName: 'Infosys', icon: '/icons/infosys.png', questions: [
      { id: 201, text: 'Find the correctly spelt word.', options: ['Accomodate', 'Acommodate', 'Accommodate', 'Acomodate'], correctAnswer: 'Accommodate', explanation: '"Accommodate" is the correct spelling, with two "c"s and two "m"s.', difficulty: 'Easy'},
      { id: 202, text: 'Find the next number in the series: 7, 10, 8, 11, 9, 12, ...', options: ['7', '10', '12', '13'], correctAnswer: '10', explanation: 'This is an alternating series. One series is 7, 8, 9, 10... and the other is 10, 11, 12...', difficulty: 'Medium'},
  ] },
  { id: 3, companyName: 'Wipro', icon: '/icons/wipro.png', questions: [
    { id: 301, text: 'A can do a piece of work in 10 days and B can do it in 15 days. How long will they take if they work together?', options: ['5 days', '6 days', '7 days', '8 days'], correctAnswer: '6 days', explanation: 'A\'s 1 day work = 1/10. B\'s 1 day work = 1/15. (A+B)\'s 1 day work = 1/10 + 1/15 = 5/30 = 1/6. So they will take 6 days together.', difficulty: 'Easy' },
    { id: 302, text: 'What is the time complexity to access an element in an array by its index?', options: ['O(1)', 'O(n)', 'O(log n)', 'O(n^2)'], correctAnswer: 'O(1)', explanation: 'Accessing an element by its index in an array is a constant time operation because the memory location can be calculated directly.', difficulty: 'Easy' },
  ] },
  { id: 4, companyName: 'Accenture', icon: '/icons/accenture.png', questions: [] },
  { id: 5, companyName: 'Capgemini', icon: '/icons/capgemini.png', questions: [] },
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
