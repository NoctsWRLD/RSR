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

export default ActivityPage
