const flashcards = [
  { front: "What is Biotechnology?", back: "The use of biology to develop new products, methods, and organisms to improve human health and society." },
  { front: "Define Homeostasis.", back: "The process by which animals maintain stable internal conditions such as temperature, water, and sugar balance" },
  { front: "Difference between Vertebrates and Invertebrates?", back: "Vertebrates have a backbone; Invertebrates lack a backbone" },
  { front: "What is an Enzyme?", back: "A protein that acts as a biological catalyst by lowering activation energy for reactions" },
  { front: "State Mendel’s First Law.", back: "Law of Segregation – Each organism carries two alleles for each trait but passes only one to its offspring." },
  { front: "What is DNA?", back: "Deoxyribonucleic acid – the genetic material in most organisms that stores genetic information in a double helix structure." },
  { front: "What is Osmoregulation?", back: "The control of water and electrolyte balance in the body, mainly by kidneys in humans" },
  { front: "Name two types of cell division.", back: "Mitosis and Meiosis" },
  { front: "What is Co-dominance?", back: "A form of inheritance where both alleles in a gene pair are fully expressed (e.g., AB blood group)." },
  { front: "Define Bioinformatics.", back: "A field combining biology, computer science, and IT to manage and analyze biological data" },
  { front: "What are Renewable Resources?", back: "Resources that are replenished naturally, such as solar energy and forests." },
  { front: "Main function of mRNA?", back: "Transfers genetic code from DNA to ribosomes for protein synthesis" },
  { front: "What is Genetic Drift?", back: "Random changes in allele frequency in a population over time." },
  { front: " List harmful traditional practices in Ethiopia.", back: "Female genital mutilation, early marriage, and others that harm health." },
  { front: "Factors affecting enzyme activity?", back: "Temperature, pH, substrate concentration, enzyme concentration." },
  { front: "What is Acid Rain?", back: "Precipitation with acidic components due to air pollution, damaging the environment." },
  { front: " What is the role of Insulin?", back: "Lowers blood glucose by promoting glycogen formation in the liver." },
  { front: "Define Fertilization.", back: "The fusion of male and female gametes to form a zygote." },
  { front: "What is the Rh Factor?", back: "A protein on red blood cells; its presence or absence determines Rh+ or Rh- blood type." },
  { front: "What is the function of Proteins in the body?", back: "Structural support, enzymes, hormones, and transport within cells and the body." },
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
