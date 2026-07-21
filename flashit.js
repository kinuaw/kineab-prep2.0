const flashcards = [
  { front: "What is the difference between data and information?", back: "Data is raw facts (e.g., '100'), while information is processed data with context (e.g., '100 kg weight')." },
  { front: "Name the five components of an information system.", back: "Hardware, software, data/information, people, and procedures." },
  { front: "What is e-government?", back: "The use of IT to provide electronic services to citizens, improving efficiency and transparency." },
  { front: "Give two benefits of e-banking.", back: "24/7 access to accounts and reduced operational costs for banks." },
  { front: "What is telemedicine?", back: "Remote healthcare services using digital devices (e.g., online consultations)." },
  { front: "Define Artificial Intelligence (AI).", back: "A branch of computer science that designs systems mimicking human intelligence (e.g., reasoning)." },
  { front: "What is the difference between VR and AR?", back: "VR creates a fully immersive virtual environment, while AR overlays digital data on the real world." },
  { front: "Name two applications of robotics.", back: "Car manufacturing assembly lines and household vacuum cleaners." },
  { front: "What are the three characteristics of big data?", back: "Volume, variety, and velocity." },
  { front: "How does NLP benefit social media?", back: "It powers spam detection, sentiment analysis, and fake news identification." },
  { front: "What is a primary key?", back: "A unique field in a table (e.g., Student_ID) that identifies each record." },
  { front: "What problem does the database approach solve?", back: "Data redundancy and inconsistency in file-based systems." },
  { front: "What does ERD stand for?", back: "Entity Relationship Diagram—a visual representation of data models." },
  { front: "Give an example of a one-to-many relationship.", back: "One department has many students." },
  { front: "How do you create a table in MS Access?", back: "Use 'Table Design,' define fields/data types, and set a primary key." },
  { front: "What are the foundations of the Web?", back: "HTML, HTTP, web servers, and web browsers." },
  { front: "Which HTML tag creates a hyperlink?", back: "<a href=\"URL\">Click here</a>." },
  { front: "What is the purpose of the <table> tag?", back: "To organize data into rows and columns." },
  { front: "How do you insert an image in HTML?", back: "<img src=\"image.jpg\">." },
  { front: "Name two types of HTML lists.", back: "Ordered (<ol>) and unordered (<ul>) lists." },
  { front: "What does POST stand for?", back: "Power On Self-Test—a diagnostic test during startup." },
  { front: "What does a yellow triangle in Device Manager indicate?", back: "A hardware problem (e.g., missing driver)." },
  { front: "Name two tools for disk maintenance.", back: "Disk Defragmenter and antivirus software." },
  { front: "Why use a UPS?", back: "To provide backup power during outages and protect against surges." },
  { front: "What is a logic error in programming?", back: "A bug where the program runs but produces incorrect results." },
  { front: "What is Python’s print() function used for?", back: "To display output (e.g., print(\"Hello\"))." },
  { front: "How do you assign a value to a variable?", back: "Use = (e.g., x = 5)." },
  { front: "What is the result of 5 ** 2 in Python?", back: "25 (exponentiation)." },
  { front: "What is type conversion?", back: "Changing a value’s data type (e.g., int(\"5\") converts string to integer)." },
  { front: "What does input() do?", back: "Reads user input from the keyboard (e.g., name = input(\"Enter name:\"))" }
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
