const matrix = document.querySelector(".matrix");

function gerarMatrix() {
  const columns = Math.floor(window.innerWidth / 12);
  const rows = Math.floor(window.innerHeight / 18);

  const binary = [];

  for (let i = 0; i < rows; i++) {
    let row = "";

    for (let j = 0; j < columns; j++) {
      row += Math.random() > 0.5 ? "0" : "1";
    }

    binary.push(row);
  }

  matrix.textContent = binary.join("\n");
}

gerarMatrix();

window.addEventListener("resize", gerarMatrix);

document
  .getElementById("btnContato")
  .addEventListener("click", () => {
    document
      .getElementById("contato")
      .scrollIntoView({ behavior: "smooth" });
  });