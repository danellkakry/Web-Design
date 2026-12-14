const forma = document.getElementById("forma");
const cena = document.getElementById("cena");
const okno = new bootstrap.Modal(document.getElementById("rezultat"));

forma.addEventListener("change", function () {
  cena.textContent = 9500 + Number(forma.elements.materialy.value) + "₽";
});

forma.addEventListener("submit", function (event) {
  event.preventDefault();
  document.getElementById("vremya-itog").textContent = forma.elements.vremya.value;
  document.getElementById("materialy-itog").textContent =
    forma.elements.materialy.value === "0" ? "Свои материалы" : "Набор от студии (+1500 ₽)";
  document.getElementById("cena-itog").textContent = cena.textContent;
  okno.show();
});
