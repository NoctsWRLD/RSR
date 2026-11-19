// Nov objekt v polju = nova kartica na strani, brez urejanja HTML-ja
const dejavnosti = [
  {
    naziv: 'Fotosprehod po avtošovu',
    datum: '14. 3. 2027',
    kraj: 'Ljubljana',
    opis: 'Skupno fotografiranje predelanih avtomobilov na srečanju.',
    prostaMesta: 6,
  },
  {
    naziv: 'Starodobniki ob zori',
    datum: '11. 4. 2027',
    kraj: 'Bled',
    opis: 'Fotografiranje starodobnih vozil v jutranji svetlobi.',
    prostaMesta: 0,
  },
  {
    naziv: 'Detajli in platišča',
    datum: '9. 5. 2027',
    kraj: 'Maribor',
    opis: 'Delavnica fotografiranja luči, platišč in karoserije.',
    prostaMesta: 3,
  },
  {
    naziv: 'Nočni avtomobilski kadri',
    datum: '20. 6. 2027',
    kraj: 'Celje',
    opis: 'Dolga osvetlitev in fotografiranje avtomobilov ponoči.',
    prostaMesta: 0,
  },
  {
    naziv: 'Redka vozila na srečanju',
    datum: '18. 7. 2027',
    kraj: 'Koper',
    opis: 'Iskanje redkih modelov in kompozicija v gneči.',
    prostaMesta: 10,
  },
];

const seznam = document.getElementById('dejavnosti');

for (const d of dejavnosti) {
  const kartica = document.createElement('li');
  kartica.className = 'kartica';
  const zasedeno = d.prostaMesta === 0;
  kartica.innerHTML = `
    <h3>${d.naziv}</h3>
    <p class="meta">${d.datum} · ${d.kraj}</p>
    <p>${d.opis}</p>
    <p class="mesta${zasedeno ? ' zasedeno' : ''}">${zasedeno ? 'Zasedeno' : `Prosta mesta: ${d.prostaMesta}`}</p>
  `;
  seznam.append(kartica);
}
