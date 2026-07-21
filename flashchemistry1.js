const flashcards = [
{ front: "Why does atomic radius decrease across a period but increase down a group?", back: "Across a period, increasing nuclear charge pulls electrons closer. Down a group, more electron shells lead to a larger radius despite increased shielding." },
  { front: "Why do noble gases have the highest ionization energies?", back: "They have stable electron configurations, requiring significant energy to remove an electron." },
  { front: "Explain why transition metals exhibit variable oxidation states.", back: "Their d-orbitals allow flexible electron loss, leading to multiple oxidation states." },
  { front: "Why are ionic compounds brittle while metals are malleable?", back: "Ionic compounds have rigid lattice structures—shifting ions cause repulsion. Metals have delocalized electrons, allowing atoms to slide." },
  { front: "Why is the boiling point of H₂O higher than H₂S despite both having similar molecular mass?", back: "Water has strong hydrogen bonding, while H₂S only has weak dipole-dipole interactions." },
  { front: "Why do diamond and graphite (both carbon allotropes) have vastly different properties?", back: "Diamond has a 3D tetrahedral network, making it extremely hard, while graphite has weakly bonded layers, allowing electrical conductivity and softness." },
  { front: "How does the limiting reagent affect reaction yield?", back: "The limiting reagent dictates the maximum product amount—once consumed, the reaction halts." },
  { front: "Why do gases deviate from the ideal gas law at high pressures and low temperatures?", back: "Intermolecular forces and finite molecular size cause deviations." },
  { front: "Explain how Avogadro’s hypothesis helps determine molar volume of gases.", back: "Equal gas volumes at same temperature and pressure contain equal number of molecules." },
  { front: "Why does ice float on water despite being solid?", back: "Ice has a lower density due to hydrogen-bonded hexagonal structures, creating empty spaces." },
  { front: "Why does entropy increase during phase transitions from solid → liquid → gas?", back: "Molecular disorder rises as particles gain more freedom." },
  { front: "Explain why water has a high specific heat capacity and why it matters in climate regulation.", back: "Strong hydrogen bonding makes water resist temperature changes, stabilizing climates." },
  { front: "What makes a buffer effective?", back: "A buffer contains a weak acid & its conjugate base, resisting pH changes when small amounts of acid/base are added." },
  { front: "Why does a strong acid completely dissociate in water while a weak acid does not?", back: "Strong acids have very low pKa values, leading to full ionization." },
  { front: "How does Le Chatelier’s principle apply to chemical equilibrium shifts?", back: "When equilibrium is disturbed (concentration, pressure, temperature), the system adjusts to counteract the change." },
  { front: "Why does oxidation always occur at the anode and reduction at the cathode in electrochemical cells?", back: "Electrons flow from anode to cathode—oxidation releases electrons; reduction gains them." },
  { front: "Why do rechargeable batteries depend on reversible redox reactions?", back: "Charge cycles shift oxidation/reduction reactions back and forth, regenerating reactants." },
  { front: "Why does corrosion of metals often involve redox reactions?", back: "Metal oxidation leads to ion formation, reacting with environmental elements (oxygen/water), forming rust or tarnish." },
  { front: "How does salt bridge function in a galvanic cell?", back: "Maintains electrical neutrality by allowing ion flow, preventing charge buildup." },
  { front: "Why is hydrogen used as the standard electrode in electrochemical potential measurements?", back: "The hydrogen electrode has a stable potential of 0V, making it a universal reference." },
  { front: "How does electronegativity difference determine bond type?", back: "< 0.5: Nonpolar covalent; 0.5–1.7: Polar covalent; > 1.7: Ionic" },
  { front: "Why do gases expand to fill any container regardless of shape?", back: "High kinetic energy & weak intermolecular forces allow unrestricted movement." },
  { front: "Why does water’s boiling point decrease at higher altitudes?", back: "Lower atmospheric pressure reduces the energy needed for vaporization." },
  { front: "How do catalysts speed up reactions without being consumed?", back: "They lower activation energy, providing an alternate pathway." },
  { front: "Why is Gibbs free energy important in predicting reaction spontaneity?", back: "ΔG < 0: Spontaneous; ΔG > 0: Non-spontaneous; ΔG = 0: At equilibrium" }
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
