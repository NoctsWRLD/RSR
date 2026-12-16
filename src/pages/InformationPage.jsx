import { useState } from 'react'

function InformationPage() {
  const [capacity, setCapacity] = useState(64)
  const [size, setSize] = useState(25)
  const [result, setResult] = useState('')

  function calculate(event) {
    event.preventDefault()
    const cardCapacity = Number(capacity)
    const photoSize = Number(size)

    if (!(cardCapacity > 0 && photoSize > 0)) {
      setResult('Vnesi pozitivni števili.')
      return
    }

    setResult(`Na kartico gre približno ${Math.floor((cardCapacity * 1000) / photoSize)} fotografij.`)
  }

  return (
    <main>
      <section>
        <h2>Kdaj in kje nastajajo fotografije?</h2>
        <p>
          Fotografiranje poteka v prostem času in ob obiskih avtošovov.
          Posamezne lokacije so zato odvisne od dogodkov, ki se jih udeležim.
          Rednega tedenskega urnika ni.
        </p>
      </section>

      <section>
        <h2>Pregled podatkov</h2>
        <div className="table-wrap" role="region" aria-label="Praktične informacije" tabIndex="0">
          <table>
            <caption>Trenutno znane praktične informacije</caption>
            <thead>
              <tr>
                <th scope="col">Podatek</th>
                <th scope="col">Informacija</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Vrsta dejavnosti</th>
                <td>Osebni hobi: fotografiranje predelanih, starodobnih in redkih avtomobilov.</td>
              </tr>
              <tr className="important">
                <th scope="row">Termini</th>
                <td>V prostem času in ob obiskih avtomobilskih dogodkov; stalnega urnika ni.</td>
              </tr>
              <tr>
                <th scope="row">Lokacija</th>
                <td>Na avtomobilskih dogodkih, ki jih obiščem. Posamezni kraji in datumi so odvisni od dogodka.</td>
              </tr>
              <tr>
                <th scope="row">Naročilo ali cena</th>
                <td>Na tej strani ni objavljene ponudbe ali cenika. Za vprašanje piši na Instagram.</td>
              </tr>
              <tr className="important">
                <th scope="row">Kontakt</th>
                <td><a href="https://www.instagram.com/noctsmedia/">Instagram @noctsmedia</a></td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section>
        <h2>Kalkulator pomnilniške kartice</h2>
        <p>Izračunaj, koliko fotografij lahko posnameš na eno pomnilniško kartico.</p>
        <form className="calculator" onSubmit={calculate}>
          <label>
            Kapaciteta kartice (GB)
            <input
              name="capacity"
              type="number"
              min="1"
              step="any"
              value={capacity}
              onChange={(event) => setCapacity(event.target.value)}
              required
            />
          </label>
          <label>
            Velikost ene fotografije (MB)
            <input
              name="size"
              type="number"
              min="0.1"
              step="any"
              value={size}
              onChange={(event) => setSize(event.target.value)}
              required
            />
          </label>
          <button type="submit">Izračunaj</button>
        </form>
        <p className="result" aria-live="polite">{result}</p>
      </section>

      <section>
        <h2>Dogovor in vključitev</h2>
        <p>
          Če želiš vprašati o fotografijah ali morebitnem dogovoru, mi piši prek
          profila <a href="https://www.instagram.com/noctsmedia/">@noctsmedia</a>.
          Pred objavo fotografije prepoznavnega avtomobila je primerno pridobiti
          dovoljenje lastnika, kadar je to potrebno.
        </p>
      </section>
    </main>
  )
}

export default InformationPage
