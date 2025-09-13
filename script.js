function saveMood() {
  const mood = document.getElementById("mood").value;
  const history = document.getElementById("history");

  const li = document.createElement("li");
  li.textContent = new Date().toLocaleDateString() + " - " + mood;

  history.appendChild(li);
}
