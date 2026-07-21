const flashcards = [
  { front: "What is 2 + 2?", back: "4" },
  { front: "Capital of Ethiopia?", back: "Addis Ababa" },
  { front: "10 × 5", back: "50" }
];

let currentIndex = 0;

const front = document.getElementById("card-front");
const back = document.getElementById("card-back");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

function updateCard() {
  front.textContent = flashcards[currentIndex].front;
  back.textContent = flashcards[currentIndex].back;
  prevBtn.disabled = currentIndex === 0;
  nextBtn.disabled = currentIndex === flashcards.length - 1;
}

function nextCard() {
  if (currentIndex < flashcards.length - 1) {
    currentIndex++;
    updateCard();
  }
}

function prevCard() {
  if (currentIndex > 0) {
    currentIndex--;
    updateCard();
  }
}

updateCard();
