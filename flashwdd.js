const flashcards = [
  { front: "What is the Internet?", back: "The Internet is a global network of interconnected computers that communicate using standardized protocols." },
  { front: "What is the World Wide Web (WWW)?", back: "The WWW is a collection of web pages and resources accessed via the Internet using web browsers." },
  { front: "What is the difference between the Internet and the Web?", back: "The Internet is the infrastructure (network), while the Web is a service that uses the Internet to access websites and resources." },
  { front: "What is a URL?", back: "A URL (Uniform Resource Locator) is the address used to access a specific resource on the web." },
  { front: "What are the main components of a URL?", back: "1. Protocol (e.g., HTTP/HTTPS)\n2. Domain name (e.g., www.example.com)\n3. Path (e.g., /about-us)" },
  { front: "What is a web browser?", back: "A web browser is software used to access and display web pages (e.g., Chrome, Firefox, Safari)." },
  { front: "What is a search engine?", back: "A search engine is a tool that helps users find information on the web by indexing and ranking web pages (e.g., Google, Bing)." },
  { front: "What is the difference between a browser and a search engine?", back: "A browser displays web pages, while a search engine helps locate web pages." },
  { front: "What is HTTPS, and why is it important?", back: "HTTPS (HyperText Transfer Protocol Secure) encrypts data between the browser and server, ensuring secure communication." },
  { front: "What is caching in web browsers?", back: "Caching stores web page data locally to improve load times for future visits." },
  { front: "What is HTML?", back: "HTML (HyperText Markup Language) is the standard language for creating the structure of web pages." },
  { front: "What are HTML tags?", back: "HTML tags are elements enclosed in angle brackets (e.g., <p>) that define the structure and content of a web page." },
  { front: "What is the purpose of the <head> and <body> sections in HTML?", back: "<head>: Contains metadata and links to resources.\n<body>: Contains the visible content of the web page." },
  { front: "What is the difference between block-level and inline elements in HTML?", back: "Block-level elements: Take up full width (e.g., <div>, <p>).\nInline elements: Take up only as much width as needed (e.g., <span>, <a>)." },
  { front: "What is the purpose of the <title> tag in HTML?", back: "The <title> tag defines the title of the web page, displayed in the browser tab." },
  { front: "What is an HTML attribute?", back: "An HTML attribute provides additional information about an element (e.g., id, class, src)." },
  { front: "What is the purpose of the <img> tag in HTML?", back: "The <img> tag is used to embed images in a web page." },
  { front: "What is the difference between <ol> and <ul> in HTML?", back: "<ol>: Creates an ordered (numbered) list.\n<ul>: Creates an unordered (bulleted) list." },
  { front: "What is the purpose of the <a> tag in HTML?", back: "The <a> tag creates hyperlinks to navigate between web pages or resources." },
  { front: "What is the <table> tag used for in HTML?", back: "The <table> tag is used to create tables for displaying data in rows and columns." },
  { front: "What is CSS?", back: "CSS (Cascading Style Sheets) is used to style and format the layout of web pages." },
  { front: "What are the three types of CSS?", back: "1. Inline CSS\n2. Internal CSS\n3. External CSS" },
  { front: "What is the CSS box model?", back: "The CSS box model consists of content, padding, border, and margin, defining the layout of elements." },
  { front: "What is the difference between id and class selectors in CSS?", back: "id: Unique to one element (#idname).\nclass: Can be applied to multiple elements (.classname)." },
  { front: "What is the purpose of media queries in CSS?", back: "Media queries allow developers to apply styles based on screen size or device type, enabling responsive design." },
  { front: "What is the purpose of the <form> tag in HTML?", back: "The <form> tag is used to collect user input and send it to a server for processing." },
  { front: "What are the common input types in HTML forms?", back: "Text, Password, Checkbox, Radio, Submit" },
  { front: "What is the difference between GET and POST methods in forms?", back: "GET: Sends data via URL parameters (less secure).\nPOST: Sends data in the request body (more secure)." },
  { front: "What is the <textarea> tag used for in HTML?", back: "The <textarea> tag is used to create a multi-line text input field." },
  { front: "What is the <select> tag used for in HTML?", back: "The <select> tag creates a dropdown menu for selecting options." },
  { front: "What is JavaScript?", back: "JavaScript is a programming language used to add interactivity and dynamic behavior to web pages." },
  { front: "How do you add JavaScript to an HTML document?", back: "Use the <script> tag, either in the <head>, <body>, or linked as an external .js file." },
  { front: "What is the difference between let, const, and var?", back: "let: Block-scoped, reassignable\nconst: Block-scoped, not reassignable\nvar: Function-scoped, legacy usage" },
  { front: "What is a function in JavaScript?", back: "A function is a reusable block of code that performs a task. Defined using function myFunc() { ... }." },
  { front: "How do you display a message in JavaScript?", back: "Use alert(\"Hello!\") to show a popup or console.log(\"Hello\") for the developer console." },
  { front: "What is an event in JavaScript?", back: "An event is an action the browser can respond to (e.g., click, submit, mouseover)." },
  { front: "How do you handle an event in JavaScript?", back: "Use element.addEventListener(\"event\", function) or onclick attributes." },
  { front: "What is the DOM in JavaScript?", back: "The DOM (Document Object Model) is a programming interface for HTML documents, allowing JavaScript to access and change page content." },
  { front: "How do you select an HTML element using JavaScript?", back: "document.getElementById(\"id\")\ndocument.querySelector(\".class\")\ndocument.getElementsByTagName(\"tag\")" },
  { front: "What does innerHTML do in JavaScript?", back: "innerHTML sets or gets the HTML content inside an element." }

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
