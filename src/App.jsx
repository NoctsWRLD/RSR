import { useEffect, useState } from 'react'
import './App.css'

const pages = [
  { id: 'predstavitev', label: 'Predstavitev' },
  { id: 'dejavnost', label: 'Dejavnost' },
  { id: 'informacije', label: 'Informacije' },
  { id: 'kontakt', label: 'Kontakt' },
]

function getPageFromHash() {
  const hash = window.location.hash.slice(1)
  return pages.some((page) => page.id === hash) ? hash : 'predstavitev'
}

function Navigation({ page }) {
  const [greeting, setGreeting] = useState('')

  useEffect(() => {
    function updateGreeting() {
      const now = new Date()
      const hour = now.getHours()
      const text = hour < 12 ? 'Dobro jutro' : hour < 18 ? 'Dober dan' : 'Dober večer'
      setGreeting(`${text} - ${now.toLocaleTimeString('sl-SI')}`)
    }

    updateGreeting()
    const timer = window.setInterval(updateGreeting, 1000)
    return () => window.clearInterval(timer)
  }, [])

  return (
    <header className="site-header">
      {page === 'predstavitev' ? (
        <>
          <p className="greeting" aria-live="off">
            {greeting}
          </p>
          <h1>Fotografiranje avtomobilov</h1>
          <p className="intro">
            Osebni fotografski hobi, predstavljen pod imenom <strong>NoctsMedia</strong>.
          </p>
        </>
      ) : (
        <h1>
          {pages.find((item) => item.id === page)?.label}
        </h1>
      )}
      <nav aria-label="Glavna navigacija">
        <ul>
          {pages.map((item) => (
            <li key={item.id}>
              <a href={`#${item.id}`} aria-current={page === item.id ? 'page' : undefined}>
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}

function HomePage() {
  return (
    <main className="home-grid">
      <section className="wide-section">
        <h2>Avtomobili skozi fotografski objektiv</h2>
        <p>
          Fotografiram predvsem predelane avtomobile, starodobnike in redke avtomobile.
          Fotografije nastajajo v prostem času in ob obiskih avtomobilskih srečanj
          oziroma avtošovov. Z njimi želim ujeti lepoto posameznega avtomobila.
        </p>
        <figure>
          <img
            src="/slike/avto-1.jpg"
            alt="Predelan, starodobni ali redek avtomobil na avtomobilskem dogodku"
            width="720"
            height="405"
          />
          <figcaption>Fotografija avtomobila iz osebnega fotografskega arhiva.</figcaption>
        </figure>
        <p className="cta-wrap">
          <a className="cta" href="#dejavnost">Oglej si, kaj fotografiram</a>
        </p>
      </section>

      <section>
        <h2>Komu je stran namenjena?</h2>
        <p>
          Stran je namenjena ljubiteljem avtomobilov, obiskovalcem avtošovov in vsem,
          ki jih zanima fotografiranje vozil. Predstavlja moj hobi in motive, ki jih rad
          iščem skozi objektiv.
        </p>
      </section>

      <section>
        <h2>Kaj lahko raziščeš?</h2>
        <ul>
          <li><a href="#dejavnost">Dejavnost</a> opisuje motive in fotografski pristop.</li>
          <li><a href="#informacije">Informacije</a> združujejo čas, lokacijo in dogovor.</li>
          <li><a href="#kontakt">Kontakt</a> vsebuje Instagram profil in obrazec.</li>
        </ul>
      </section>
    </main>
  )
}

const activities = [
  {
    name: 'Fotosprehod po avtošovu',
    date: '14. 3. 2027',
    place: 'Ljubljana',
    description: 'Skupno fotografiranje predelanih avtomobilov na srečanju.',
    slots: 6,
  },
  {
    name: 'Starodobniki ob zori',
    date: '11. 4. 2027',
    place: 'Bled',
    description: 'Fotografiranje starodobnih vozil v jutranji svetlobi.',
    slots: 0,
  },
  {
    name: 'Detajli in platišča',
    date: '9. 5. 2027',
    place: 'Maribor',
    description: 'Delavnica fotografiranja luči, platišč in karoserije.',
    slots: 3,
  },
  {
    name: 'Nočni avtomobilski kadri',
    date: '20. 6. 2027',
    place: 'Celje',
    description: 'Dolga osvetlitev in fotografiranje avtomobilov ponoči.',
    slots: 0,
  },
  {
    name: 'Redka vozila na srečanju',
    date: '18. 7. 2027',
    place: 'Koper',
    description: 'Iskanje redkih modelov in kompozicija v gneči.',
    slots: 10,
  },
]

function ActivityPage() {
  return (
    <main>
      <article>
        <h2 className="article-heading">Avtomobili, ki pritegnejo pogled</h2>
        <p className="article-lead">
          Moj fotografski hobi se osredotoča na predelane avtomobile, starodobnike
          in redka vozila. Največ priložnosti za fotografiranje je v prostem času
          in na avtomobilskih dogodkih. Pri fotografiji želim poudariti lepoto
          avtomobila.
        </p>

        <section className="media">
          <div>
            <h2>Izbira motiva</h2>
            <p>
              Vsak avtomobil ima svoje oblike in podrobnosti. Pri fotografiranju
              lahko pozornost namenim celotni silhueti ali posameznim elementom:
            </p>
            <ul className="dot-list">
              <li>celotna silhueta avtomobila</li>
              <li>platišča</li>
              <li>luči</li>
              <li>karoserija</li>
            </ul>
          </div>
          <figure>
            <img
              src="/slike/avto-2.jpg"
              alt="Podrobnost predelanega, starodobnega ali redkega avtomobila"
              width="720"
              height="405"
            />
            <figcaption>Primer avtomobilskega detajla iz osebnega arhiva.</figcaption>
          </figure>
        </section>

        <section>
          <h2>Kader in okolica</h2>
          <p>
            Na končni vtis vplivata položaj avtomobila v kadru in ozadje. Pri
            iskanju kompozicije si lahko pomagam s pravili:
          </p>
          <ul className="dot-list">
            <li>razporeditev motiva po tretjinah</li>
            <li>vodilne črte</li>
            <li>uravnotežen horizont</li>
          </ul>
          <p>To so fotografske smernice, ne stroga pravila.</p>
          <p>
            Več o osnovnih zamislih za kompozicijo pojasnjuje Nikonov vodnik{' '}
            <a href="https://www.nikonusa.com/learn-and-explore/c/tips-and-techniques/5-easy-composition-guidelines">
              5 Easy Composition Guidelines
            </a>.
          </p>
        </section>

        <section>
          <h2>Fotografiranje na dogodkih</h2>
          <p>
            Na avtošovu je lahko veliko obiskovalcev in vozil. Fotografiram
            spoštljivo do drugih obiskovalcev ter upoštevam pravila organizatorja
            in lastnika vozila. Za fotografiranje avtomobila ne stopam na vozno
            površino in ne oviram prometa.
          </p>
        </section>

        <section>
          <h2>Prihajajoče fotografske dejavnosti</h2>
          <ul className="activity-list">
            {activities.map((activity) => (
              <li className="activity-card" key={activity.name}>
                <h3>{activity.name}</h3>
                <p className="meta">{activity.date} · {activity.place}</p>
                <p>{activity.description}</p>
                <p className={activity.slots === 0 ? 'slots full' : 'slots'}>
                  {activity.slots === 0 ? 'Zasedeno' : `Prosta mesta: ${activity.slots}`}
                </p>
              </li>
            ))}
          </ul>
        </section>
      </article>
    </main>
  )
}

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

function ContactPage() {
  const [prepared, setPrepared] = useState(false)

  function prepareMessage(event) {
    event.preventDefault()
    setPrepared(true)
  }

  return (
    <main>
      <section>
        <h2>Piši mi</h2>
        <p>
          Za vprašanja o fotografijah mi lahko pišeš na Instagramu:{' '}
          <a href="https://www.instagram.com/noctsmedia/">@noctsmedia</a>.
        </p>
      </section>

      <section>
        <h2>Kontaktni obrazec</h2>
        <p>
          Obrazec pripravi podatke za sporočilo. Pošiljanje še ni povezano z
          strežnikom.
        </p>
        <form className="contact-form" onSubmit={prepareMessage}>
          <fieldset>
            <legend>Tvoji kontaktni podatki</legend>
            <p className="field">
              <label htmlFor="ime">Ime</label>
              <input id="ime" name="ime" type="text" autoComplete="name" minLength="2" maxLength="80" required />
            </p>
            <p className="field">
              <label htmlFor="eposta">E-poštni naslov</label>
              <input id="eposta" name="eposta" type="email" autoComplete="email" maxLength="254" required />
            </p>
            <fieldset>
              <legend>Spol</legend>
              <label className="radio">
                <input type="radio" id="moski" name="spol" value="moski" /> Moški
              </label>
              <label className="radio">
                <input type="radio" id="zenska" name="spol" value="zenska" /> Ženska
              </label>
            </fieldset>
          </fieldset>

          <fieldset>
            <legend>Sporočilo</legend>
            <p className="field">
              <label htmlFor="razlog">Razlog za stik</label>
              <select id="razlog" name="razlog" required defaultValue="">
                <option value="" disabled>Izberi razlog</option>
                <option value="fotografije">Vprašanje o fotografijah</option>
                <option value="dogodek">Avtomobilski dogodek</option>
                <option value="sodelovanje">Sodelovanje</option>
                <option value="drugo">Drugo</option>
              </select>
            </p>
            <p className="field">
              <label htmlFor="sporocilo">Sporočilo</label>
              <textarea id="sporocilo" name="sporocilo" rows="7" minLength="10" maxLength="2000" required />
            </p>
          </fieldset>
          <button type="submit">Pripravi sporočilo</button>
          {prepared && (
            <p className="form-status" role="status">
              Obrazec je pripravljen. Pošlji ga lahko prek Instagram profila.
            </p>
          )}
        </form>
      </section>
    </main>
  )
}

function Footer({ page }) {
  return (
    <footer>
      {page === 'predstavitev' ? (
        <p>
          Osebni fotografski hobi · Instagram:{' '}
          <a href="https://www.instagram.com/noctsmedia/">@noctsmedia</a>
        </p>
      ) : (
        <p>
          <a href="#predstavitev">Nazaj na predstavitev</a> · Instagram:{' '}
          <a href="https://www.instagram.com/noctsmedia/">@noctsmedia</a>
        </p>
      )}
    </footer>
  )
}

function App() {
  const [page, setPage] = useState(getPageFromHash)

  useEffect(() => {
    const handleHashChange = () => setPage(getPageFromHash())
    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  useEffect(() => {
    const label = pages.find((item) => item.id === page)?.label ?? 'Predstavitev'
    document.title =
      page === 'predstavitev'
        ? 'Fotografiranje avtomobilov | NoctsMedia'
        : `${label} | Fotografiranje avtomobilov`
  }, [page])

  return (
    <>
      <Navigation page={page} />
      {page === 'predstavitev' && <HomePage />}
      {page === 'dejavnost' && <ActivityPage />}
      {page === 'informacije' && <InformationPage />}
      {page === 'kontakt' && <ContactPage />}
      <Footer page={page} />
    </>
  )
}

export default App
