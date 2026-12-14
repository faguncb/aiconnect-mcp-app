import type { Lesson } from "./types";

const topic = "Number System and Powers";
const topicSlug = "number-system-powers";

export const algebraLessons: Lesson[] = [
  {
    slug: "natural-and-whole-numbers",
    subject: "mathematics",
    subjectLabel: "Mathematics",
    discipline: "Algebra",
    topic,
    topicSlug,
    title: "Natural numbers and whole numbers",
    grades: [5, 6],
    summary: "On Bright Desk, natural numbers start at 1. Whole numbers are the natural numbers together with 0.",
    keywords: ["natural", "whole", "zero", "counting", "place value"],
    sections: [
      {
        heading: "Two lists that almost match",
        paragraphs: [
          "Natural numbers are the counting numbers: 1, 2, 3, 4, and so on. They go on forever. There is no largest natural number.",
          "Whole numbers are 0, 1, 2, 3, 4, and so on. The only new number is 0. Every natural number is a whole number, and 0 is a whole number that is not a natural number on this site.",
          "Some books call 0 a natural number. Bright Desk does not. If a question says 0 is natural, answer with the convention the book asked for, and say that this site starts natural numbers at 1.",
        ],
      },
      {
        heading: "Place value",
        paragraphs: [
          "In 3,482 the 3 means 3 thousands, the 4 means 4 hundreds, the 8 means 8 tens, and the 2 means 2 ones. The same digit has a different value in a different place.",
          "Zero holds a place. In 305, the 0 means there are no tens. Without it, 35 would be a different number.",
        ],
      },
    ],
    formulas: [],
    examples: [
      {
        title: "Is zero included?",
        prompt: "Which of 0, 1, and 2 are natural numbers on Bright Desk, and which are whole numbers?",
        steps: [
          "Natural numbers on this site: 1 and 2.",
          "Whole numbers: 0, 1, and 2.",
        ],
        answer: "1 and 2 are natural. 0, 1, and 2 are whole.",
      },
    ],
    practice: [
      {
        id: "zero-which",
        question: "On Bright Desk, is 0 a natural number, a whole number, or both?",
        hint: "Natural numbers start at 1. Whole numbers include 0.",
        answer: "a whole number only",
        accepted: ["whole", "whole number", "whole only", "only whole"],
      },
    ],
    watchouts: [
      "Do not say every whole number is natural. Zero is the exception on this site.",
    ],
  },
  {
    slug: "integers",
    subject: "mathematics",
    subjectLabel: "Mathematics",
    discipline: "Algebra",
    topic,
    topicSlug,
    title: "Integers",
    grades: [6, 7],
    summary: "Integers are the whole numbers and their opposites: …, −3, −2, −1, 0, 1, 2, 3, …",
    keywords: ["integer", "negative", "positive", "opposite", "absolute value"],
    sections: [
      {
        heading: "The set",
        paragraphs: [
          "Integers add the opposites of the counting numbers. The opposite of 4 is −4. Zero is its own opposite. Positive integers are 1, 2, 3, and so on. Negative integers are −1, −2, −3, and so on.",
          "Every whole number is an integer. A number such as 1/2 or 0.5 is not an integer, because it sits between two whole numbers.",
        ],
      },
      {
        heading: "Order and absolute value",
        paragraphs: [
          "On a number line, a number to the right is greater. So −1 is greater than −5, even though 5 looks bigger than 1. The sign tells the direction from zero.",
          "The absolute value of a number is its distance from zero. It is never negative. The absolute value of −7 is 7, and the absolute value of 7 is also 7.",
          "Adding a negative is a move left. 5 + (−3) = 2. Subtracting a negative is a move right. 5 − (−3) = 8.",
        ],
      },
    ],
    formulas: [],
    examples: [
      {
        title: "A debt and a step",
        prompt: "The temperature is −2 degrees. It rises by 5 degrees. What is the new temperature?",
        steps: [
          "Start at −2.",
          "A rise of 5 is adding 5.",
          "−2 + 5 = 3.",
        ],
        answer: "3",
      },
    ],
    practice: [
      {
        id: "greater-negative",
        question: "Which is greater, −1 or −8?",
        hint: "The number closer to zero from the left, or any number to the right, is greater.",
        answer: "−1",
        accepted: ["-1", "negative 1"],
      },
      {
        id: "minus-a-minus",
        question: "What is 4 − (−6)?",
        hint: "Subtracting a negative is the same as adding the positive.",
        answer: "10",
        accepted: ["10"],
      },
    ],
    watchouts: [
      "A larger digit does not make a negative integer larger. −20 is less than −3.",
    ],
  },
  {
    slug: "rational-numbers",
    subject: "mathematics",
    subjectLabel: "Mathematics",
    discipline: "Algebra",
    topic,
    topicSlug,
    title: "Rational numbers",
    grades: [7, 8],
    summary: "A rational number can be written as a fraction of two integers, with a denominator that is not zero. Integers are rational.",
    keywords: ["rational", "fraction", "denominator", "repeating decimal", "irrational"],
    sections: [
      {
        heading: "The fraction test",
        paragraphs: [
          "A rational number is a number that can be written as p/q, where p and q are integers and q is not 0. The fraction 3/4 is rational. The integer 5 is rational because 5 = 5/1. A negative fraction such as −2/3 is rational.",
          "You cannot divide by zero, so a fraction with denominator 0 is not a number.",
          "Decimals that end, such as 0.5 = 1/2, are rational. Decimals that repeat forever, such as 0.333… = 1/3, are rational too.",
        ],
      },
      {
        heading: "What this course leaves out",
        paragraphs: [
          "Some numbers are not rational. √2 and π cannot be written as a fraction of two integers. They are called irrational. Bright Desk names them so you can tell them apart, and the lessons do not calculate with them.",
        ],
      },
    ],
    formulas: [],
    examples: [
      {
        title: "Is −6 rational?",
        prompt: "Show that −6 is a rational number.",
        steps: [
          "Write −6 as a fraction of two integers.",
          "−6 = −6/1.",
          "The denominator 1 is not zero.",
        ],
        answer: "Yes, because −6 = −6/1.",
      },
    ],
    practice: [
      {
        id: "one-half",
        question: "Is 0.5 a rational number? Answer yes or no, and give a fraction.",
        hint: "0.5 is one half.",
        answer: "yes, 1/2",
        accepted: ["yes", "yes 1/2", "1/2"],
      },
    ],
    watchouts: [
      "An integer is a rational number. Do not say rational numbers are only the fractions that are not whole.",
    ],
  },
  {
    slug: "the-number-line",
    subject: "mathematics",
    subjectLabel: "Mathematics",
    discipline: "Algebra",
    topic,
    topicSlug,
    title: "The number line",
    grades: [5, 6, 7, 8],
    summary: "A number line puts numbers in order. Zero is the origin, positives go right, and negatives go left.",
    keywords: ["number line", "origin", "greater than", "less than", "distance"],
    sections: [
      {
        heading: "How to read it",
        paragraphs: [
          "A number line is a straight line with equal spaces. Zero is marked, and it is called the origin. Positive numbers stand to the right of zero. Negative numbers stand to the left.",
          "If one number is to the right of another, it is greater. 2 is to the right of −3, so 2 > −3. −1 is to the right of −4, so −1 > −4.",
        ],
      },
      {
        heading: "Distance from zero",
        paragraphs: [
          "The distance of a number from zero is its absolute value. Both 4 and −4 are 4 units from zero. Distance is never negative.",
          "Fractions and decimals have places too. 1/2 is halfway from 0 to 1. −1.5 is halfway between −1 and −2.",
        ],
      },
    ],
    formulas: [],
    examples: [
      {
        title: "Order three numbers",
        prompt: "Put −2, 3, and 0 in order from least to greatest.",
        steps: [
          "−2 is left of zero.",
          "0 is the origin.",
          "3 is right of zero.",
        ],
        answer: "−2, 0, 3",
      },
    ],
    practice: [
      {
        id: "left-of",
        question: "Which number is farther left on the number line, −6 or −1?",
        hint: "Left means smaller.",
        answer: "−6",
        accepted: ["-6", "negative 6"],
      },
    ],
    watchouts: [
      "Farther from zero is not the same as greater. −6 is farther from zero than −1, and −6 is the smaller number.",
    ],
  },
  {
    slug: "factors-and-primes",
    subject: "mathematics",
    subjectLabel: "Mathematics",
    discipline: "Algebra",
    topic,
    topicSlug,
    title: "Factors, multiples, and primes",
    grades: [5, 6],
    summary: "A factor divides a number exactly. A multiple is what you get by multiplying. A prime has exactly two factors, 1 and itself.",
    keywords: ["factor", "multiple", "prime", "composite", "divisible"],
    sections: [
      {
        heading: "Factors and multiples",
        paragraphs: [
          "A factor of a whole number divides it with no remainder. The factors of 12 are 1, 2, 3, 4, 6, and 12. A multiple of a number is that number multiplied by a whole number. The multiples of 4 include 4, 8, 12, 16.",
          "1 is a factor of every whole number. A number is always a factor of itself, and it is always a multiple of itself.",
        ],
      },
      {
        heading: "Prime and composite",
        paragraphs: [
          "A prime number has exactly two different factors: 1 and the number itself. The first primes are 2, 3, 5, 7, and 11. 2 is the only even prime.",
          "A composite number has more than two factors. 4, 6, 8, 9, and 12 are composite. 1 is neither prime nor composite, because it has only one factor.",
        ],
      },
    ],
    formulas: [],
    examples: [
      {
        title: "Factors of 18",
        prompt: "List the factors of 18.",
        steps: [
          "1 × 18 = 18, so 1 and 18 are factors.",
          "2 × 9 = 18, so 2 and 9 are factors.",
          "3 × 6 = 18, so 3 and 6 are factors.",
        ],
        answer: "1, 2, 3, 6, 9, 18",
      },
    ],
    practice: [
      {
        id: "is-9-prime",
        question: "Is 9 prime or composite?",
        hint: "Check whether any number besides 1 and 9 divides it. 3 does.",
        answer: "composite",
        accepted: ["composite number"],
      },
    ],
    watchouts: [
      "1 is not prime. 2 is prime, even though it is even.",
    ],
  },
  {
    slug: "what-is-a-power",
    subject: "mathematics",
    subjectLabel: "Mathematics",
    discipline: "Algebra",
    topic,
    topicSlug,
    title: "What a power means",
    grades: [6, 7, 8],
    summary: "A power aⁿ means a multiplied by itself n times. a is the base and n is the exponent.",
    keywords: ["power", "base", "exponent", "index", "repeated multiplication"],
    sections: [
      {
        heading: "Base and exponent",
        paragraphs: [
          "A power is a short way to write repeated multiplication. In 2³, the base is 2 and the exponent is 3. It means 2 × 2 × 2, which is 8. You say it as 2 to the power 3, or 2 cubed.",
          "The exponent tells how many times the base is a factor. It does not tell you to multiply the base by the exponent. 2³ is not 2 × 3.",
          "In physics, the word power also means a rate in watts. In this lesson it means a base with an exponent.",
        ],
      },
      {
        heading: "Parentheses and a minus sign",
        paragraphs: [
          "(−3)² means (−3) × (−3), which is 9. The parentheses say the base is negative.",
          "−3² means the opposite of 3². First 3² = 9, then the sign makes −9. The exponent applies only to the 3, unless parentheses include the minus.",
        ],
      },
    ],
    formulas: [
      {
        name: "A positive integer power",
        expression: "aⁿ = a × a × … × a, n times",
        meaning: "The exponent counts the factors. The base is what you multiply.",
      },
    ],
    examples: [
      {
        title: "Five squared",
        prompt: "What is 5²?",
        steps: [
          "The exponent 2 means two factors of 5.",
          "5 × 5 = 25.",
        ],
        answer: "25",
      },
    ],
    practice: [
      {
        id: "two-cubed",
        question: "What is 2³?",
        hint: "Use 2 as a factor three times.",
        answer: "8",
        accepted: ["8"],
      },
      {
        id: "minus-square",
        question: "What is −4²?",
        hint: "Square 4 first, then apply the minus. There are no parentheses around −4.",
        answer: "−16",
        accepted: ["-16", "negative 16"],
      },
    ],
    watchouts: [
      "Do not multiply the base by the exponent.",
      "−4² and (−4)² are different. The second one is 16.",
    ],
  },
  {
    slug: "squares-and-cubes",
    subject: "mathematics",
    subjectLabel: "Mathematics",
    discipline: "Algebra",
    topic,
    topicSlug,
    title: "Squares and cubes",
    grades: [5, 6, 7],
    summary: "A square number is n². A cube number is n³. The first squares are 1, 4, 9, 16, 25. The first cubes are 1, 8, 27, 64, 125.",
    keywords: ["square", "cube", "square number", "cube number", "perfect square"],
    sections: [
      {
        heading: "Why the names fit",
        paragraphs: [
          "A square number counts the unit squares in a bigger square. A 3 by 3 square holds 9 unit squares, and 3² = 9. The first ten square numbers are 1, 4, 9, 16, 25, 36, 49, 64, 81, and 100.",
          "A cube number counts the unit cubes in a bigger cube. A 2 by 2 by 2 cube holds 8 unit cubes, and 2³ = 8. The first five cube numbers are 1, 8, 27, 64, and 125.",
        ],
      },
      {
        heading: "Squares you can recognise",
        paragraphs: [
          "Square numbers from 1² to 10² are worth knowing by heart, because later work with area and with roots uses them. A number that is some integer squared is a perfect square.",
          "0² = 0 and 0³ = 0. One squared and one cubed are both 1.",
        ],
      },
    ],
    formulas: [
      {
        name: "Square",
        expression: "n² = n × n",
        meaning: "The square of a whole number n.",
      },
      {
        name: "Cube",
        expression: "n³ = n × n × n",
        meaning: "The cube of a whole number n.",
      },
    ],
    examples: [
      {
        title: "Is 36 a square?",
        prompt: "Is 36 a square number?",
        steps: [
          "Look for a whole number whose square is 36.",
          "6 × 6 = 36, so 36 = 6².",
        ],
        answer: "Yes, 36 is 6 squared.",
      },
    ],
    practice: [
      {
        id: "seven-squared",
        question: "What is 7²?",
        hint: "Multiply 7 by 7.",
        answer: "49",
        accepted: ["49"],
      },
      {
        id: "three-cubed",
        question: "What is 3³?",
        hint: "Multiply 3 × 3 × 3.",
        answer: "27",
        accepted: ["27"],
      },
    ],
    watchouts: [
      "16 is both 4² and 2⁴, but as a square number in this lesson it is 4 squared. 8 is 2³, a cube, and it is not a square.",
    ],
  },
  {
    slug: "laws-of-exponents",
    subject: "mathematics",
    subjectLabel: "Mathematics",
    discipline: "Algebra",
    topic,
    topicSlug,
    title: "Laws of exponents",
    grades: [7, 8],
    summary: "Same base: add exponents when you multiply, subtract them when you divide. A power of a power multiplies the exponents.",
    keywords: ["product rule", "quotient rule", "power of a power", "same base", "laws of exponents"],
    sections: [
      {
        heading: "Same base, multiply or divide",
        paragraphs: [
          "When you multiply powers of the same base, add the exponents: aᵐ × aⁿ = aᵐ⁺ⁿ. For example, 2³ × 2⁴ = 2⁷, because you have 3 + 4 factors of 2.",
          "When you divide powers of the same base, and the base is not zero, subtract the exponents: aᵐ ÷ aⁿ = aᵐ⁻ⁿ. For example, 5⁶ ÷ 5² = 5⁴.",
          "The bases must match. 2³ × 3² is not 6⁵. You cannot add those exponents.",
        ],
      },
      {
        heading: "A power raised again, and a product",
        paragraphs: [
          "A power of a power multiplies the exponents: (aᵐ)ⁿ = aᵐⁿ. (2³)² = 2⁶ = 64. It is not 2⁵.",
          "A product raised to a power gives each factor that power: (ab)ⁿ = aⁿbⁿ. (2 × 5)² = 2² × 5² = 4 × 25 = 100, and 10² is also 100.",
          "These laws in this lesson use positive integer exponents. Zero and negative exponents have their own lesson.",
        ],
      },
    ],
    formulas: [
      {
        name: "Product of powers",
        expression: "aᵐ × aⁿ = aᵐ⁺ⁿ",
        meaning: "Same base only. Add the exponents.",
      },
      {
        name: "Quotient of powers",
        expression: "aᵐ ÷ aⁿ = aᵐ⁻ⁿ",
        meaning: "Same base, and the base is not zero. Subtract the exponents.",
      },
      {
        name: "Power of a power",
        expression: "(aᵐ)ⁿ = aᵐⁿ",
        meaning: "Multiply the exponents.",
      },
    ],
    examples: [
      {
        title: "Multiply powers of 3",
        prompt: "Simplify 3² × 3⁵.",
        steps: [
          "The bases match, so add the exponents.",
          "2 + 5 = 7.",
          "The product is 3⁷.",
        ],
        answer: "3⁷",
      },
    ],
    practice: [
      {
        id: "divide-ten",
        question: "Simplify 10⁸ ÷ 10³. Leave the answer as a power of 10.",
        hint: "Subtract the exponents.",
        answer: "10⁵",
        accepted: ["10^5", "10 to the power 5"],
      },
      {
        id: "power-of-power",
        question: "Simplify (4²)³ as a single power of 4.",
        hint: "Multiply the exponents 2 and 3.",
        answer: "4⁶",
        accepted: ["4^6", "4 to the power 6"],
      },
    ],
    watchouts: [
      "Add exponents only when the bases are the same and the powers are multiplied, not when they are added. 2³ + 2³ is not 2⁶. It is 8 + 8 = 16.",
    ],
  },
  {
    slug: "zero-and-negative-exponents",
    subject: "mathematics",
    subjectLabel: "Mathematics",
    discipline: "Algebra",
    topic,
    topicSlug,
    title: "Zero and negative exponents",
    grades: [8],
    summary: "For a base that is not zero, a⁰ = 1. A negative exponent writes a reciprocal: a⁻ⁿ = 1/aⁿ.",
    keywords: ["zero exponent", "negative exponent", "reciprocal", "undefined"],
    sections: [
      {
        heading: "A zero exponent",
        paragraphs: [
          "For any base except zero, a⁰ = 1. So 7⁰ = 1 and (−5)⁰ = 1. The pattern is that dividing a power by itself leaves exponent 0, and a number divided by itself is 1.",
          "0⁰ is left undefined on Bright Desk. Do not say it equals 1 or 0.",
        ],
      },
      {
        heading: "A negative exponent",
        paragraphs: [
          "A negative exponent means a reciprocal, not a negative number. a⁻ⁿ = 1/aⁿ, as long as a is not zero. 2⁻³ = 1/2³ = 1/8.",
          "5⁻¹ = 1/5. The result is positive when the base is positive. A negative exponent does not put a minus sign on the answer by itself.",
          "0 to a negative power is undefined, because it would divide by zero.",
        ],
      },
    ],
    formulas: [
      {
        name: "Zero exponent",
        expression: "a⁰ = 1, if a ≠ 0",
        meaning: "Any non-zero base to the power 0 is 1.",
      },
      {
        name: "Negative exponent",
        expression: "a⁻ⁿ = 1/aⁿ, if a ≠ 0",
        meaning: "The sign of the exponent moves the power into the denominator.",
      },
    ],
    examples: [
      {
        title: "Two to a negative power",
        prompt: "What is 2⁻³ as a fraction?",
        steps: [
          "A negative exponent takes the reciprocal.",
          "2⁻³ = 1/2³.",
          "2³ = 8, so the value is 1/8.",
        ],
        answer: "1/8",
      },
    ],
    practice: [
      {
        id: "nine-to-zero",
        question: "What is 9⁰?",
        hint: "The base is not zero.",
        answer: "1",
        accepted: ["1"],
      },
      {
        id: "five-inverse",
        question: "Write 5⁻² as a fraction.",
        hint: "Square 5 in the denominator.",
        answer: "1/25",
        accepted: ["1/25"],
      },
    ],
    watchouts: [
      "2⁻³ is 1/8, not −8.",
      "Do not give a value for 0⁰.",
    ],
  },
  {
    slug: "powers-of-ten",
    subject: "mathematics",
    subjectLabel: "Mathematics",
    discipline: "Algebra",
    topic,
    topicSlug,
    title: "Powers of ten",
    grades: [8],
    summary: "10ⁿ moves the decimal point. Positive n makes a large whole number. Negative n makes a small decimal. This is how standard form begins.",
    keywords: ["powers of ten", "standard form", "scientific notation", "decimal point", "10^3"],
    sections: [
      {
        heading: "Moving the decimal point",
        paragraphs: [
          "10² = 100, 10³ = 1000, and 10⁰ = 1. A positive whole exponent on 10 tells how many zeros follow 1.",
          "A negative exponent makes a decimal. 10⁻¹ = 0.1, 10⁻² = 0.01, and 10⁻³ = 0.001. The exponent −2 means two places to the right of the decimal point before the digit 1.",
        ],
      },
      {
        heading: "Standard form",
        paragraphs: [
          "Standard form writes a number as a number from 1 up to, but not including, 10, multiplied by a power of ten. 4,500 = 4.5 × 10³. 0.032 = 3.2 × 10⁻².",
          "Count how many places the decimal point moves to leave one digit in front. Moving left gives a positive exponent. Moving right gives a negative exponent.",
        ],
      },
    ],
    formulas: [
      {
        name: "A large number",
        expression: "a × 10ⁿ",
        meaning: "a is at least 1 and less than 10, and n is a positive integer for a number of 10 or more.",
      },
    ],
    examples: [
      {
        title: "Write 6,400 in standard form",
        prompt: "Write 6400 as a number between 1 and 10 times a power of ten.",
        steps: [
          "6.400 has one digit in front of the decimal point.",
          "The decimal point moved 3 places from the end of 6400.",
          "6400 = 6.4 × 10³.",
        ],
        answer: "6.4 × 10³",
      },
    ],
    practice: [
      {
        id: "ten-cubed",
        question: "What is 10³ as an ordinary number?",
        hint: "Three zeros after 1.",
        answer: "1000",
        accepted: ["1,000", "1000"],
      },
      {
        id: "small-power",
        question: "What is 10⁻² as a decimal?",
        hint: "Two decimal places: one hundredth.",
        answer: "0.01",
        accepted: ["0.01", ".01"],
      },
    ],
    watchouts: [
      "10⁻² is 0.01, not −100. The minus is on the exponent.",
      "In standard form the front number must be at least 1 and less than 10. 64 × 10² is a true product, but it is not standard form.",
    ],
  },
];
