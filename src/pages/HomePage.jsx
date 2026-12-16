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

export default HomePage
