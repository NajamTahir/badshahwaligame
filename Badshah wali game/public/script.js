// List of 5 players
const roles = [
  "King",
  "Solider",
  "Wazier",
  "Chor",
  "Joker"
];

document.getElementById("pickBtn").addEventListener("click", () => {
  const random = roles[Math.floor(Math.random() * roles.length)];
  document.getElementById("result").textContent = "You got: " + random;
});
