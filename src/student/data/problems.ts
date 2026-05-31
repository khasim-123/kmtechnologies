export interface Problem {
  id: string; title: string; difficulty: "Easy" | "Medium" | "Hard";
  tag: string; description: string; examples: { input: string; output: string }[];
  starterCode: string;
}

export const PROBLEMS: Problem[] = [
  {
    id: "p1", title: "Two Sum", difficulty: "Easy", tag: "Arrays",
    description: "Given an array of integers and a target sum, return indices of the two numbers that add up to the target.",
    examples: [{ input: "nums = [2,7,11,15], target = 9", output: "[0,1]" }],
    starterCode: "def two_sum(nums, target):\n    # Write your solution here\n    pass\n",
  },
  {
    id: "p2", title: "Reverse a String", difficulty: "Easy", tag: "Strings",
    description: "Write a function that reverses a given string. Do not use built-in reverse methods.",
    examples: [{ input: '"hello"', output: '"olleh"' }],
    starterCode: "def reverse_string(s):\n    # Write your solution here\n    pass\n",
  },
  {
    id: "p3", title: "Fibonacci Number", difficulty: "Easy", tag: "Dynamic Programming",
    description: "Given n, return the nth Fibonacci number. F(0) = 0, F(1) = 1, F(n) = F(n-1) + F(n-2).",
    examples: [{ input: "n = 7", output: "13" }],
    starterCode: "def fibonacci(n):\n    # Write your solution here\n    pass\n",
  },
  {
    id: "p4", title: "Valid Parentheses", difficulty: "Easy", tag: "Stack",
    description: "Given a string with '(', ')', '{', '}', '[', ']', determine if the brackets are valid (properly opened and closed).",
    examples: [{ input: '"()[]{}"', output: "true" }, { input: '"([)]"', output: "false" }],
    starterCode: "def is_valid(s):\n    # Write your solution here\n    pass\n",
  },
  {
    id: "p5", title: "Find Duplicate", difficulty: "Medium", tag: "Arrays",
    description: "Given an array of n+1 integers where each integer is between 1 and n, find the one duplicate number.",
    examples: [{ input: "[1,3,4,2,2]", output: "2" }],
    starterCode: "def find_duplicate(nums):\n    # Write your solution here\n    pass\n",
  },
  {
    id: "p6", title: "Longest Substring Without Repeating", difficulty: "Medium", tag: "Sliding Window",
    description: "Given a string, find the length of the longest substring without repeating characters.",
    examples: [{ input: '"abcabcbb"', output: "3 (abc)" }],
    starterCode: "def length_of_longest_substring(s):\n    # Write your solution here\n    pass\n",
  },
  {
    id: "p7", title: "Binary Search", difficulty: "Easy", tag: "Searching",
    description: "Implement binary search to find an element in a sorted array. Return its index, or -1 if not found.",
    examples: [{ input: "nums = [1,3,5,7,9], target = 5", output: "2" }],
    starterCode: "def binary_search(nums, target):\n    # Write your solution here\n    pass\n",
  },
  {
    id: "p8", title: "Merge Sorted Arrays", difficulty: "Medium", tag: "Arrays",
    description: "Given two sorted arrays, merge them into one sorted array without using extra space.",
    examples: [{ input: "[1,3,5] and [2,4,6]", output: "[1,2,3,4,5,6]" }],
    starterCode: "def merge_sorted(a, b):\n    # Write your solution here\n    pass\n",
  },
  {
    id: "p9", title: "Level Order Tree Traversal", difficulty: "Medium", tag: "Trees",
    description: "Given a binary tree, return the level order traversal of its nodes' values (breadth-first).",
    examples: [{ input: "root = [3,9,20,null,null,15,7]", output: "[[3],[9,20],[15,7]]" }],
    starterCode: "def level_order(root):\n    # Write your solution here\n    pass\n",
  },
  {
    id: "p10", title: "Longest Common Subsequence", difficulty: "Hard", tag: "Dynamic Programming",
    description: "Given two strings, find the length of their longest common subsequence (not necessarily contiguous).",
    examples: [{ input: '"abcde" and "ace"', output: "3" }],
    starterCode: "def lcs(text1, text2):\n    # Write your solution here\n    pass\n",
  },
];
