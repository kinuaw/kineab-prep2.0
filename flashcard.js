const flashcards = [
      { front: "Question 1: 5 + 3", back: "Answer: 8" },
      { front: "Question 2: Capital of Kenya", back: "Answer: Nairobi" },
      { front: "Question 3: 12 × 6", back: "Answer: 72" }
    ];

    let currentIndex = 0;
    let flipped = false;

    const front = document.getElementById("card-front");
    const back = document.getElementById("card-back");
    const card = document.getElementById("card");

    function updateCard() {
      flipped = false;
      card.style.transform = "rotateY(0deg)";
      front.textContent = flashcards[currentIndex].front;
      back.textContent = flashcards[currentIndex].back;
      document.getElementById("prevBtn").disabled = currentIndex === 0;
      document.getElementById("nextBtn").disabled = currentIndex === flashcards.length - 1;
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

    function flipCard() {
      flipped = !flipped;
      card.style.transform = flipped ? "rotateY(180deg)" : "rotateY(0deg)";
    }

    updateCard();