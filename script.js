function calculate() {
  let unitPrice = parseFloat(document.getElementById("unitPrice").value) || 0;
  let goj = parseFloat(document.getElementById("goj").value) || 0;
  let gira = parseFloat(document.getElementById("gira").value) || 0;

  let result = (goj * unitPrice) + ((unitPrice / 8) * gira);
  document.getElementById("totalTaka").value = result.toFixed(2);
}

function resetCalc() {
  document.getElementById("unitPrice").value = "";
  document.getElementById("goj").value = "";
  document.getElementById("gira").value = "";
  document.getElementById("totalTaka").value = "";
}
