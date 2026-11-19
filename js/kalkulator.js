// Koliko fotografij gre na pomnilniško kartico: kapaciteta (GB) / velikost fotografije (MB)
const obrazec = document.getElementById("kalkulator");
const rezultat = document.getElementById("rezultat");

function steviloFotografij(kapacitetaGB, velikostMB) {
  return Math.floor((kapacitetaGB * 1000) / velikostMB);
}

console.assert(steviloFotografij(64, 25) === 2560, "kalkulator: 64 GB / 25 MB");

obrazec.addEventListener("submit", (e) => {
  e.preventDefault();
  const kapaciteta = Number(obrazec.kapaciteta.value);
  const velikost = Number(obrazec.velikost.value);
  if (!(kapaciteta > 0 && velikost > 0)) {
    rezultat.textContent = "Vnesi pozitivni števili.";
    return;
  }
  rezultat.textContent = `Na kartico gre približno ${steviloFotografij(kapaciteta, velikost)} fotografij.`;
});
