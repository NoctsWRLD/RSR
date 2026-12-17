import { useState } from 'react'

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

export default ContactPage
