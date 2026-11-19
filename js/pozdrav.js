// Pozdrav glede na uro + ura, ki se posodobi vsako sekundo
const pozdrav = document.getElementById('pozdrav');

function posodobi() {
  const zdaj = new Date();
  const ura = zdaj.getHours();
  const besedilo =
    ura < 12 ? 'Dobro jutro' : ura < 18 ? 'Dober dan' : 'Dober večer';
  pozdrav.textContent = `${besedilo} - ${zdaj.toLocaleTimeString('sl-SI')}`;
}

posodobi();
setInterval(posodobi, 1000);
