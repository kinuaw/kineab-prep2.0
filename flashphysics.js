const flashcards = [
 { front: "What is the difference between displacement and distance?", back: "Displacement is the shortest straight-line path from the initial to the final position (vector), while distance is the total path traveled (scalar)." },
  { front: "What are the three equations of motion for constant acceleration?", back: "1. v = u + at\n2. s = ut + ½at²\n3. v² = u² + 2as" },
  { front: "State Newton’s third law of motion.", back: "3. Third law: For every action, there is an equal and opposite reaction." },
  { front: "Why does a car move forward when its wheels push backward against the ground?", back: "Due to Newton’s Third Law—the ground exerts an equal and opposite force on the car, moving it forward." },
  { front: "What is the relationship between work, energy, and power?", back: "Work (W) = Force × Distance\nEnergy is the capacity to do work.\nPower = Work ÷ Time, measuring the rate of doing work." },
  { front: "What is the difference between kinetic and potential energy?", back: "Kinetic Energy (KE) = ½mv², energy due to motion.\nPotential Energy (PE) = mgh, energy due to position." },
  { front: "State the law of conservation of momentum.", back: "Total momentum before a collision equals total momentum after, provided no external force acts." },
  { front: "Why is it safer to crash into a cushioned surface than a rigid wall?", back: "The cushioned surface increases impact time, reducing the force experienced due to F = Δp / Δt." },
  { front: "What is centripetal force, and why is it necessary in circular motion?", back: "A force that keeps an object moving in a circle by continuously changing its direction toward the center." },
  { front: "What is the difference between mass and weight?", back: "Mass is the amount of matter in an object (kg, constant).\nWeight is the force due to gravity (W = mg, varies with location)." },
  { front: "State Archimedes’ principle.", back: "A body submerged in a fluid experiences an upward force equal to the weight of the displaced fluid." },
  { front: "Why does a ship float while a small stone sinks?", back: "A ship displaces more water, creating greater buoyant force than its weight." },
  { front: "State the three laws of thermodynamics.", back: "1. First law: Energy is conserved, Q = U + W.\n2. Second law: Heat flows from hot to cold; entropy increases.\n3. Third law: Absolute zero cannot be reached." },
  { front: "Why does touching metal feel colder than wood at the same temperature?", back: "Metal has higher thermal conductivity, so it transfers heat away from your skin faster." },
  { front: "What’s the difference between transverse and longitudinal waves?", back: "Transverse: Particles move perpendicular to wave direction (light, water).\nLongitudinal: Particles move parallel to wave direction (sound)." },
  { front: "What is the Doppler effect?", back: "The change in frequency of a wave due to motion of the source or observer." },
  { front: "State Ohm’s law.", back: "V = IR, voltage equals current times resistance." },
  { front: "What is the difference between series and parallel circuits?", back: "Series: One path for current; voltage divides.\nParallel: Multiple paths; voltage is the same across components." },
  { front: "What is the function of a transformer?", back: "Changes voltage using electromagnetic induction." },
  { front: "Why does a moving charge create a magnetic field?", back: "Due to the interaction between electric and magnetic forces." },
  { front: "What is electromagnetic induction?", back: "The process by which a changing magnetic field induces an electric current." },
  { front: "What is the photoelectric effect, and how does it support quantum theory?", back: "Light behaves as particles (photons)—when light of high frequency hits metal, electrons are ejected." },
  { front: "How does nuclear fission differ from nuclear fusion?", back: "Fission: Splitting of nuclei (used in nuclear reactors).\nFusion: Combining of nuclei (powers the sun)." },
  { front: "Why does time slow down in special relativity?", back: "High speeds cause time dilation, where moving clocks tick slower relative to stationary ones." },
  { front: "What is Heisenberg’s uncertainty principle?", back: "It is impossible to precisely determine both the position and momentum of a particle at the same time." }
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
