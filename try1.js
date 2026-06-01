const rootElem = document.getElementById("root");

function cElem() {
  for (let i = 0; i < 10; i++) {
    const btn = document.createElement("btn");
    btn.dataset.id = i;
    btn.textContent = i;
    btn.style.padding = "20px";

    btn.addEventListener("click", (e) => {
      console.log(`btn ${e.target.dataset.id} is clicked.`);
    });
    rootElem.appendChild(btn);
  }
}
cElem();
