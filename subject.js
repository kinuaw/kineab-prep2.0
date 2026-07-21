<script>
  const params = new URLSearchParams(window.location.search);
  const subject = params.get("subject");

  document.getElementById("flashcardsBtn").href = `flashcards/${subject}-flashcards.html`;
  document.getElementById("questionsBtn").href = `questions/${subject}-questions.html`;
</script>
