import { useEffect, useState } from 'react'
import { getDogodki } from '../api'

function ActivityPage() {
  const [dogodki, setDogodki] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let active = true

    async function loadDogodki() {
      setLoading(true)
      setError(null)
      try {
        const data = await getDogodki()
        if (active) setDogodki(Array.isArray(data) ? data : [])
      } catch (err) {
        if (active) setError(err.message || 'Neznana napaka')
      } finally {
        if (active) setLoading(false)
      }
    }

    loadDogodki()
    return () => {
      active = false
    }
  }, [])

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
          {loading && (
            <p className="state loading" role="status">
              Nalagam dogodke …
            </p>
          )}
          {!loading && error && (
            <p className="state error" role="alert">
              Napaka pri pridobivanju dogodkov: {error}
            </p>
          )}
          {!loading && !error && dogodki.length === 0 && (
            <p className="state empty" role="status">
              Trenutno ni napovedanih dogodkov.
            </p>
          )}
          {!loading && !error && dogodki.length > 0 && (
            <ul className="activity-list">
              {dogodki.map((dogodek) => (
                <li className="activity-card" key={dogodek.id}>
                  <h3>{dogodek.naziv}</h3>
                  <p className="meta">{dogodek.datum} · {dogodek.kraj}</p>
                  <p>{dogodek.opis}</p>
                  <p className={dogodek.prostaMesta === 0 ? 'slots full' : 'slots'}>
                    {dogodek.prostaMesta === 0 ? 'Zasedeno' : `Prosta mesta: ${dogodek.prostaMesta}`}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </section>
      </article>
    </main>
  )
}

export default ActivityPage
