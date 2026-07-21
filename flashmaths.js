const flashcards = [
  { front: "What is a relation?", back: "A set of ordered pairs showing a connection between elements of two sets." },
  { front: "What is a function?", back: "A relation where each input has exactly one output." },
  { front: "Define the domain of a function.", back: "The set of all possible input values (x-values)." },
  { front: "Define the range of a function.", back: "The set of all possible output values (y-values)." },
  { front: "What is the inverse of a function?", back: "A function that reverses the input-output pairs of the original function." },
  { front: "What is a rational expression?", back: "A fraction where numerator and denominator are polynomials." },
  { front: "How do you simplify a rational expression?", back: "Factor numerator and denominator, then cancel common factors." },
  { front: "What is a matrix?", back: "A rectangular array of numbers arranged in rows and columns." },
  { front: "What is the determinant of a 2x2 matrix [[a, b], [c, d]]?", back: "ad - bc." },
  { front: "What is the transpose of a matrix?", back: "A new matrix obtained by switching rows and columns." },
  { front: "Define a vector.", back: "A quantity with both magnitude and direction, represented as an arrow or ordered pair/triple." },
  { front: "How do you add two vectors A=(a1, a2) and B=(b1, b2)?", back: "A + B = (a1 + b1, a2 + b2)." },
  { front: "What is the scalar (dot) product of vectors A and B?", back: "a1*b1 + a2*b2." },
  { front: "Define the Euclidean norm (magnitude) of vector A=(a1, a2).", back: "sqrt(a1² + a2²)." },
  { front: "What is a polynomial?", back: "An expression with variables and coefficients combined using addition, subtraction, multiplication, with non-negative integer exponents." },
  { front: "What is the degree of the polynomial 3x⁴ + 2x² - 7?", back: "4 (highest power of x)." },
  { front: "What is the factor theorem?", back: "If f(c) = 0, then (x - c) is a factor of polynomial f(x)." },
  { front: "State the Binomial Theorem.", back: "(a + b)ⁿ = Σ from k=0 to n of C(n,k) aⁿ⁻ᵏ bᵏ." },
  { front: "What is an inequality?", back: "A mathematical statement comparing two expressions using >, <, ≥, or ≤." },
  { front: "How do you solve a quadratic inequality?", back: "Solve the equation, find critical points, and test intervals." },
  { front: "What is the equation of a straight line in slope-intercept form?", back: "y = mx + c, where m is slope and c is y-intercept." },
  { front: "How do you calculate slope given points (x₁, y₁) and (x₂, y₂)?", back: "m = (y₂ - y₁) / (x₂ - x₁)." },
  { front: "What is the distance formula between points (x₁, y₁) and (x₂, y₂)?", back: "sqrt((x₂ - x₁)² + (y₂ - y₁)²)." },
  { front: "Define trigonometric ratios in a right triangle.", back: "sinθ = opposite/hypotenuse, cosθ = adjacent/hypotenuse, tanθ = opposite/adjacent." },
  { front: "What is the Pythagorean identity?", back: "sin²θ + cos²θ = 1." },
  { front: "Formula for area of a triangle using vectors A and B?", back: "(1/2) * |A × B|." },
  { front: "What is the matrix multiplication rule?", back: "Number of columns in first matrix must equal number of rows in second." },
  { front: "Difference between arithmetic and geometric sequences?", back: "Arithmetic has constant difference; geometric has constant ratio." },
  { front: "Sum formula for first n terms of arithmetic sequence?", back: "Sₙ = n/2 [2a + (n - 1)d]." },
  { front: "Sum formula for first n terms of geometric sequence?", back: "Sₙ = a(1 - rⁿ)/(1 - r), where r ≠ 1." }

];


let currentIndex = 0;
let flipped = false;

const frontDiv = document.getElementById("front");
const backDiv = document.getElementById("back");
const innerDiv = document.querySelector(".inner");
const flashcard = document.getElementById("flashcard");

function showCard(index) {
  const card = flashcards[index];
  frontDiv.textContent = card.front;
  backDiv.textContent = card.back;
  flipped = false;
  innerDiv.style.transform = "rotateY(0deg)";
}

function nextCard() {
  if (currentIndex < flashcards.length - 1) {
    currentIndex++;
    showCard(currentIndex);
  }
}

function prevCard() {
  if (currentIndex > 0) {
    currentIndex--;
    showCard(currentIndex);
  }
}

function flipCard() {
  flipped = !flipped;
  innerDiv.style.transform = flipped ? "rotateY(180deg)" : "rotateY(0deg)";
}

flashcard.addEventListener("click", flipCard);
showCard(currentIndex);
