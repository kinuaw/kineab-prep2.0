const flashcards = [
{ front: "What are cohesive devices?", back: "Words or phrases that connect ideas and ensure smooth flow (e.g., however, therefore, in addition)." },
  { front: "Why are cohesive devices important?", back: "They make writing and speech clearer by linking sentences and ideas logically." },
  { front: "What is an example of a contrast cohesive device?", back: "However, although, but, on the other hand." },
  { front: "What are verb tenses?", back: "Forms of verbs showing time of action (e.g., present, past, future)." },
  { front: "Name three perfect tenses.", back: "Present perfect, past perfect, future perfect." },
  { front: "What is the structure of the present perfect tense?", back: "Subject + has/have + past participle (e.g., She has gone)." },
  { front: "When do we use the past continuous tense?", back: "For actions that were happening at a specific moment in the past (e.g., They were eating at 7 pm)." },
  { front: "What are idiomatic expressions?", back: "Phrases whose meaning is different from their literal words (e.g., hit the sack = go to bed)." },
  { front: "Why are idioms important?", back: "They make language sound natural and fluent." },
  { front: "What is subject-verb agreement?", back: "The verb must match the subject in number and person (e.g., He plays, they play)." },
  { front: "What is a conditional sentence?", back: "A sentence expressing a possible condition and its result (e.g., If you run, you will be tired)." },
  { front: "What is the first conditional form?", back: "If + present simple, will + base verb (e.g., If it rains, we will stay home)." },
  { front: "What is the second conditional form?", back: "If + past simple, would + base verb (e.g., If I won, I would travel)." },
  { front: "What is the passive voice?", back: "A structure where the subject receives the action (e.g., The cake was baked by her)." },
  { front: "When is the passive voice useful?", back: "When the doer is unknown, unimportant, or obvious." },
  { front: "What is reported speech?", back: "Indirectly stating what someone else said (e.g., He said that he was busy)." },
  { front: "What change happens to tenses in reported speech?", back: "Tenses usually shift back (e.g., present → past)." },
  { front: "What are modal verbs?", back: "Verbs expressing possibility, necessity, permission (e.g., can, could, must, should)." },
  { front: "Give an example of modal verb showing possibility.", back: "Might, may, could." },
  { front: "What is a comparative adjective?", back: "Describes a difference between two things (e.g., taller, smaller)." },
  { front: "What is a superlative adjective?", back: "Describes the highest degree among three or more things (e.g., tallest, smallest)." },
  { front: "What is a relative clause?", back: "A clause starting with who, which, that giving more information (e.g., The man who called is my uncle)." },
  { front: "What are transition words?", back: "Words that guide readers by connecting ideas (e.g., firstly, in addition, finally)." },
  { front: "What is the difference between direct and indirect speech?", back: "Direct: Exact words (He said, 'I’m tired.')\nIndirect: Reported words (He said that he was tired)." },
  { front: "What is an infinitive?", back: "The base form of a verb with 'to' (e.g., to run, to write)." },
  { front: "What is a gerund?", back: "The -ing form of a verb used as a noun (e.g., Swimming is fun)." },
  { front: "What is parallel structure in writing?", back: "Using the same grammatical form for related ideas (e.g., She likes running, swimming, and cycling)." },
  { front: "What are collocations?", back: "Words that naturally go together (e.g., make a decision, heavy rain)." },
  { front: "What is an adverbial clause?", back: "A dependent clause that acts as an adverb (e.g., I will call you when I arrive)." },
  { front: "What is an antonym?", back: "A word opposite in meaning to another (e.g., hot – cold, fast – slow)." }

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
