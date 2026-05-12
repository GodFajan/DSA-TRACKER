// Seed data: 17 DSA topics in exact order, 10 Codeforces problems each (3 Easy / 4 Medium / 3 Hard)
// Difficulty: Easy=800-1100, Medium=1200-1500, Hard=1600-1900

export const TOPICS = [
  { slug: 'prefix-sum', name: 'Prefix Sum', order: 1, icon: 'Sigma', tag: 'dp', color: 'from-blue-500 to-cyan-500' },
  { slug: 'carry-forward', name: 'Carry Forward', order: 2, icon: 'ArrowRightLeft', tag: 'implementation', color: 'from-cyan-500 to-teal-500' },
  { slug: 'contribution-technique', name: 'Contribution Technique', order: 3, icon: 'Combine', tag: 'math', color: 'from-teal-500 to-emerald-500' },
  { slug: 'problems', name: 'Problems', order: 4, icon: 'Puzzle', tag: 'implementation', color: 'from-emerald-500 to-green-500' },
  { slug: 'string', name: 'String', order: 5, icon: 'Type', tag: 'strings', color: 'from-green-500 to-lime-500' },
  { slug: 'prime-numbers', name: 'Prime Numbers', order: 6, icon: 'Hash', tag: 'number theory', color: 'from-lime-500 to-yellow-500' },
  { slug: 'recursion', name: 'Recursion', order: 7, icon: 'Repeat', tag: 'dfs and similar', color: 'from-yellow-500 to-orange-500' },
  { slug: 'sorting', name: 'Sorting', order: 8, icon: 'ArrowUpDown', tag: 'sortings', color: 'from-orange-500 to-red-500' },
  { slug: 'two-pointers', name: 'Two Pointers', order: 9, icon: 'MoveHorizontal', tag: 'two pointers', color: 'from-red-500 to-pink-500' },
  { slug: 'bit-manipulation', name: 'Bit Manipulation', order: 10, icon: 'Binary', tag: 'bitmasks', color: 'from-pink-500 to-rose-500' },
  { slug: 'binary-search', name: 'Binary Search', order: 11, icon: 'Search', tag: 'binary search', color: 'from-rose-500 to-fuchsia-500' },
  { slug: 'hashing', name: 'Hashing', order: 12, icon: 'KeyRound', tag: 'hashing', color: 'from-fuchsia-500 to-purple-500' },
  { slug: 'linked-list', name: 'Linked List', order: 13, icon: 'Link', tag: 'data structures', color: 'from-purple-500 to-violet-500' },
  { slug: 'stacks', name: 'Stacks', order: 14, icon: 'Layers', tag: 'data structures', color: 'from-violet-500 to-indigo-500' },
  { slug: 'queues', name: 'Queues', order: 15, icon: 'AlignJustify', tag: 'data structures', color: 'from-indigo-500 to-blue-600' },
  { slug: 'binary-tree', name: 'Binary Tree', order: 16, icon: 'GitBranch', tag: 'trees', color: 'from-blue-600 to-sky-500' },
  { slug: 'oops', name: 'OOPS', order: 17, icon: 'Boxes', tag: 'implementation', color: 'from-sky-500 to-blue-500' },
];

// Each tuple: [contest, letter, name, difficulty, rating]
const P = {
  'prefix-sum': [
    [1660, 'C', 'Get an Even String', 'Easy', 1100],
    [1722, 'D', 'Line', 'Easy', 1000],
    [1490, 'C', 'Sum of Cubes', 'Easy', 1100],
    [1343, 'D', 'Constant Palindrome Sum', 'Medium', 1400],
    [1132, 'C', 'Painting the Fence', 'Medium', 1500],
    [1208, 'B', 'Uniqueness', 'Medium', 1400],
    [1490, 'D', 'Permutation Transformation', 'Medium', 1300],
    [1207, 'D', 'Number Of Permutations', 'Hard', 1900],
    [1234, 'D', 'Distinct Characters Queries', 'Hard', 1800],
    [1295, 'D', 'Same GCDs', 'Hard', 1700]
  ],
  'carry-forward': [
    [1490, 'A', 'Dense Array', 'Easy', 800],
    [977, 'B', 'Two-gram', 'Easy', 900],
    [1311, 'A', 'Add Odd or Subtract Even', 'Easy', 800],
    [1296, 'C', 'Yet Another Walking Robot', 'Medium', 1500],
    [1095, 'D', 'Circular Dance', 'Medium', 1400],
    [1257, 'D', 'Yet Another Monster Killing Problem', 'Medium', 1500],
    [1352, 'F', 'Binary String Reconstruction', 'Medium', 1500],
    [1284, 'C', 'New Year and Permutation', 'Hard', 1600],
    [1296, 'E2', 'String Coloring (hard)', 'Hard', 1700],
    [1213, 'F', 'Unstable String Sort', 'Hard', 1700]
  ],
  'contribution-technique': [
    [1352, 'A', 'Sum of Round Numbers', 'Easy', 800],
    [1466, 'A', 'Bovine Dilemma', 'Easy', 900],
    [1395, 'A', 'Boboniu Likes to Color Balls', 'Easy', 1000],
    [1208, 'C', 'Magic Grid', 'Medium', 1400],
    [1187, 'C', 'Vasya And Array', 'Medium', 1400],
    [1311, 'D', 'Three Integers', 'Medium', 1500],
    [1213, 'E', 'Two Small Strings', 'Medium', 1500],
    [1234, 'E', 'Special Permutations', 'Hard', 1900],
    [1156, 'D', 'Beautiful Graph', 'Hard', 1800],
    [1185, 'F', 'Two Pizzas', 'Hard', 1900]
  ],
  'problems': [
    [4, 'A', 'Watermelon', 'Easy', 800],
    [50, 'A', 'Domino piling', 'Easy', 800],
    [231, 'A', 'Team', 'Easy', 800],
    [158, 'B', 'Taxi', 'Medium', 1200],
    [144, 'A', 'Arrival of the General', 'Medium', 1200],
    [3, 'B', 'Lorry', 'Medium', 1400],
    [579, 'B', 'Finding Team Member', 'Medium', 1300],
    [165, 'D', 'Beard Graph', 'Hard', 1900],
    [1213, 'G', 'Path Queries', 'Hard', 1900],
    [847, 'B', 'Preparing for Merge Sort', 'Hard', 1800]
  ],
  'string': [
    [266, 'A', 'Stones on the Table', 'Easy', 800],
    [281, 'A', 'Word Capitalization', 'Easy', 800],
    [58, 'A', 'Chat room', 'Easy', 900],
    [727, 'B', 'Bill Total Value', 'Medium', 1300],
    [978, 'C', 'Letters', 'Medium', 1400],
    [501, 'B', 'Misha and Changing Handles', 'Medium', 1200],
    [1095, 'B', 'Array Stabilization', 'Medium', 1400],
    [1295, 'C', 'Obtain The String', 'Hard', 1600],
    [1108, 'D', 'Diverse Garland', 'Hard', 1500],
    [1132, 'D', 'Stressful Training', 'Hard', 1900]
  ],
  'prime-numbers': [
    [230, 'B', 'T-primes', 'Easy', 1100],
    [122, 'A', 'Lucky Division', 'Easy', 1000],
    [630, 'I', 'Parking Lot', 'Easy', 900],
    [776, 'B', 'Sherlock and his girlfriend', 'Medium', 1200],
    [385, 'C', 'Bear and Prime Numbers', 'Medium', 1500],
    [546, 'D', 'Soldier and Number Game', 'Medium', 1500],
    [837, 'D', 'Round Subset', 'Medium', 1500],
    [17, 'A', 'Noldbach problem', 'Hard', 1600],
    [776, 'D', 'The Door Problem', 'Hard', 1900],
    [1228, 'C', 'Primes and Multiplication', 'Hard', 1700]
  ],
  'recursion': [
    [1490, 'B', 'Balanced Remainders', 'Easy', 1100],
    [702, 'B', 'Powers of Two', 'Easy', 1100],
    [580, 'B', 'Kefa and Company', 'Easy', 1100],
    [580, 'C', 'Kefa and Park', 'Medium', 1500],
    [115, 'A', 'Party', 'Medium', 1300],
    [377, 'A', 'Maze', 'Medium', 1500],
    [1106, 'D', 'Lunar New Year and a Wander', 'Medium', 1500],
    [4, 'D', 'Mysterious Present', 'Hard', 1700],
    [161, 'D', 'Distance in Tree', 'Hard', 1800],
    [1144, 'F', 'Graph Without Long Directed Paths', 'Hard', 1900]
  ],
  'sorting': [
    [339, 'A', 'Helpful Maths', 'Easy', 800],
    [977, 'D', 'Divide by three, multiply by two', 'Easy', 1100],
    [598, 'B', 'Queries on a String', 'Easy', 1100],
    [732, 'D', 'Exams', 'Medium', 1500],
    [1015, 'C', 'Songs Compression', 'Medium', 1400],
    [731, 'C', 'Socks', 'Medium', 1500],
    [1144, 'E', 'Median String', 'Medium', 1500],
    [1183, 'F', 'Topforces Strikes Back', 'Hard', 1900],
    [1295, 'E', 'Permutation Separation', 'Hard', 1900],
    [1183, 'H', 'Subsequences (hard version)', 'Hard', 1800]
  ],
  'two-pointers': [
    [602, 'B', 'Approximating a Constant Range', 'Easy', 1100],
    [676, 'B', 'Pyramid of Glasses', 'Easy', 1100],
    [1101, 'B', 'Accordion', 'Easy', 1100],
    [702, 'C', 'Cellular Network', 'Medium', 1400],
    [732, 'C', 'Sanatorium', 'Medium', 1500],
    [1208, 'D', 'Restore Permutation', 'Medium', 1500],
    [1058, 'B', 'Vasya and Cornfield', 'Medium', 1400],
    [1133, 'E', 'K Balanced Teams', 'Hard', 1800],
    [1284, 'D', 'New Year and Conference', 'Hard', 1900],
    [1037, 'D', 'Valid BFS?', 'Hard', 1700]
  ],
  'bit-manipulation': [
    [1556, 'A', 'A Variety of Operations', 'Easy', 800],
    [1325, 'A', 'EhAb AnD gCd', 'Easy', 800],
    [1325, 'B', 'CopyCopyCopyCopyCopy', 'Easy', 1000],
    [1556, 'D', 'Take a Guess', 'Medium', 1500],
    [1208, 'F', 'Bits And Pieces', 'Medium', 1500],
    [1101, 'C', 'Division and Union', 'Medium', 1400],
    [1325, 'D', 'Ehab the Xorcist', 'Medium', 1500],
    [1163, 'C2', 'Power Transmission (Hard Version)', 'Hard', 1900],
    [1190, 'D', 'Tokitsukaze and Strange Rectangle', 'Hard', 1900],
    [1208, 'E', 'Let Them Slide', 'Hard', 1800]
  ],
  'binary-search': [
    [474, 'B', 'Worms', 'Easy', 1100],
    [977, 'E', 'Cyclic Components', 'Easy', 1100],
    [1611, 'C', 'Polycarp Recovers the Permutation', 'Easy', 1000],
    [1370, 'D', 'Odd-Even Subsequence', 'Medium', 1500],
    [1117, 'C', 'Magic Ship', 'Medium', 1500],
    [847, 'E', 'Packmen', 'Medium', 1500],
    [991, 'D', 'Bishwock', 'Medium', 1500],
    [1271, 'D', 'Portals', 'Hard', 1900],
    [1166, 'E', 'The LCMs Must be Large', 'Hard', 1800],
    [1118, 'F1', 'Tree Cutting (Easy Version)', 'Hard', 1700]
  ],
  'hashing': [
    [4, 'C', 'Registration system', 'Easy', 1300],
    [1133, 'A', 'Middle of the Contest', 'Easy', 800],
    [1265, 'B', 'Beautiful Numbers', 'Easy', 1100],
    [1133, 'C', 'Balanced Team', 'Medium', 1200],
    [515, 'C', 'Drazil and Factorial', 'Medium', 1400],
    [1133, 'D', 'Zero Quantity Maximization', 'Medium', 1500],
    [1473, 'C', 'No More Inversions', 'Medium', 1500],
    [988, 'D', 'Points and Powers of Two', 'Hard', 1700],
    [1097, 'D', 'Makoto and a Blackboard', 'Hard', 1800],
    [1166, 'C', 'A Tale of Two Lands', 'Hard', 1600]
  ],
  'linked-list': [
    [1144, 'C', 'Two Shuffled Sequences', 'Easy', 1000],
    [978, 'B', 'File Name', 'Easy', 900],
    [1144, 'A', 'Diverse Strings', 'Easy', 800],
    [879, 'C', 'Short Program', 'Medium', 1500],
    [1294, 'D', 'MEX maximizing', 'Medium', 1500],
    [1283, 'D', 'Christmas Trees', 'Medium', 1500],
    [1141, 'F2', 'Same Sum Blocks (Hard)', 'Medium', 1500],
    [1167, 'F', 'Scalar Queries', 'Hard', 1900],
    [1234, 'F', 'Yet Another Substring Problem', 'Hard', 1900],
    [1083, 'B', 'The Fair Nut and String', 'Hard', 1700]
  ],
  'stacks': [
    [612, 'C', 'Replace To Make Regular Bracket Sequence', 'Easy', 1100],
    [5, 'C', 'Longest Regular Bracket Sequence', 'Easy', 1900],
    [1095, 'E', 'Almost Regular Bracket Sequence', 'Easy', 1500],
    [1095, 'C', 'Powers Of Two', 'Medium', 1300],
    [1095, 'F', 'Make It Connected', 'Medium', 1500],
    [847, 'A', 'Education Reform', 'Medium', 1500],
    [1090, 'M', 'The Fair Nut and Strings', 'Medium', 1500],
    [1132, 'F', 'Clear the String', 'Hard', 1900],
    [1107, 'E', 'Vasya and Binary String', 'Hard', 1900],
    [1175, 'F', 'The Number of Subpermutations', 'Hard', 1800]
  ],
  'queues': [
    [4, 'B', 'Before an Exam', 'Easy', 1200],
    [978, 'A', 'Remove Duplicates', 'Easy', 800],
    [1207, 'A', 'There Are Two Types Of Burgers', 'Easy', 800],
    [1119, 'D', 'Frets On Fire', 'Medium', 1500],
    [702, 'D', 'Road to Post Office', 'Medium', 1400],
    [702, 'E', 'Analysis of Pathes in Functional Graph', 'Medium', 1500],
    [1117, 'D', 'Magic Gems', 'Medium', 1500],
    [1234, 'D', 'Distinct Characters Queries', 'Hard', 1800],
    [1090, 'F', 'Berland Beauty', 'Hard', 1900],
    [1130, 'C', 'Connect', 'Hard', 1700]
  ],
  'binary-tree': [
    [1144, 'D', 'Equalize Them All', 'Easy', 1100],
    [580, 'A', 'Kefa and First Steps', 'Easy', 900],
    [1083, 'A', 'The Fair Nut and the Best Path', 'Easy', 1100],
    [600, 'E', 'Lomsat gelral', 'Medium', 1500],
    [115, 'B', 'Lawnmower', 'Medium', 1400],
    [916, 'B', 'Jamie and Binary Sequence', 'Medium', 1500],
    [1093, 'E', 'Intersection of Permutations', 'Medium', 1500],
    [1166, 'D', 'Cute Sequences', 'Hard', 1900],
    [1023, 'F', 'Mobile Phone Network', 'Hard', 1900],
    [1144, 'G', 'Two Merged Sequences', 'Hard', 1700]
  ],
  'oops': [
    [4, 'A', 'Watermelon (OOP Refactor)', 'Easy', 800],
    [50, 'A', 'Domino piling (Class Design)', 'Easy', 800],
    [231, 'A', 'Team (Voting Class)', 'Easy', 800],
    [580, 'B', 'Kefa and Company (Service Class)', 'Medium', 1200],
    [727, 'A', 'Transformation: from A to B', 'Medium', 1200],
    [977, 'D', 'Divide by three, multiply by two', 'Medium', 1400],
    [702, 'B', 'Powers of Two (Pair Service)', 'Medium', 1300],
    [165, 'D', 'Beard Graph (Graph Class)', 'Hard', 1800],
    [1213, 'G', 'Path Queries (Tree Class)', 'Hard', 1900],
    [847, 'B', 'Preparing for Merge Sort', 'Hard', 1700]
  ]
};

export function buildProblems() {
  const all = [];
  for (const t of TOPICS) {
    const list = P[t.slug] || [];
    list.forEach((row, i) => {
      const [contest, letter, name, difficulty, rating] = row;
      all.push({
        id: `${t.slug}-${i + 1}`,
        topicSlug: t.slug,
        name,
        contest,
        letter,
        url: `https://codeforces.com/problemset/problem/${contest}/${letter}`,
        difficulty,
        rating,
        order: i + 1
      });
    });
  }
  return all;
}
