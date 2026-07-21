const flashcards = [
{ front: "What are the major branches of agriculture?", back: "Crop production, livestock farming, forestry, aquaculture, and agribusiness." },
  { front: "How does agriculture contribute to economic development?", back: "Provides food security, employment, export earnings, and raw materials for industries." },
  { front: "What are the main components of soil?", back: "Minerals, organic matter, water, and air." },
  { front: "What is soil pH, and why is it important?", back: "Soil pH affects nutrient availability and crop growth—ideal pH ranges from 6.0 to 7.5." },
  { front: "What are the essential nutrients for plant growth?", back: "Macronutrients (N, P, K, Ca, Mg, S) and micronutrients (Fe, Zn, Cu, Mn, B, Mo)." },
  { front: "How does photosynthesis impact food production?", back: "Converts solar energy into chemical energy, producing oxygen and glucose for plant growth." },
  { front: "What is crop rotation, and why is it important?", back: "Changing crop types seasonally improves soil fertility and reduces pests." },
  { front: "How does irrigation affect agricultural productivity?", back: "Provides water to crops, enhancing yield even in dry seasons." },
  { front: "What are common pest control methods?", back: "Biological control, chemical pesticides, cultural practices, and integrated pest management (IPM)." },
  { front: "What are symptoms of nutrient deficiency in plants?", back: "Yellow leaves (N), stunted growth (P), weak stems (K), leaf curling (Ca)." },
  { front: "What are the main livestock breeds used in agriculture?", back: "Cattle, poultry, sheep, goats, pigs, and fish." },
  { front: "Why is balanced feeding important in animal farming?", back: "Ensures growth, reproduction, milk production, and disease resistance." },
  { front: "What factors influence agricultural prices?", back: "Supply & demand, weather conditions, government policies, global trade." },
  { front: "What is agribusiness?", back: "The integration of farming, processing, marketing, and distribution in agriculture." },
  { front: "What are important factors in farm planning?", back: "Land selection, crop choice, cost analysis, labor management, and resource availability." },
  { front: "Why is record-keeping essential on farms?", back: "Helps track expenses, monitor productivity, and improve decision-making." },
  { front: "What are the principles of sustainable farming?", back: "Soil conservation, water management, biodiversity protection, and waste reduction." },
  { front: "How does organic farming benefit the environment?", back: "Reduces chemical use, enhances soil health, and promotes ecological balance." },
  { front: "What are common types of agricultural equipment?", back: "Tractors, plows, planters, harvesters, irrigation systems, and drones." },
  { front: "Why is mechanization important in modern farming?", back: "Increases efficiency, reduces labor costs, and boosts production." },
  { front: "What methods prevent post-harvest losses?", back: "Proper storage, temperature control, drying, and packaging techniques." },
  { front: "What factors affect food preservation?", back: "Moisture, temperature, air exposure, and microbial contamination." },
  { front: "How do farmers access markets effectively?", back: "Direct selling, cooperatives, agribusiness partnerships, and digital platforms." },
  { front: "How does climate change impact agriculture?", back: "Alters rainfall patterns, increases droughts, and shifts crop growth zones." },
  { front: "What role does biotechnology play in agriculture?", back: "Genetic modification, disease-resistant crops, and enhanced yields." }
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
