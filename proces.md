# Proces izdelave spletne strani

## Izbrana dejavnost in raziskovanje

Spletna stran predstavlja osebni hobi fotografiranja avtomobilov pod imenom Nocts Media. Podatke sem zbral v kratkem pogovoru z avtorjem oziroma organizatorjem dejavnosti prek tega pogovora:

- najraje fotografira predelane, starodobne in redke avtomobile;
- fotografira v prostem času in ob obiskih avtošovov;
- namen fotografij je ujeti lepoto avtomobilov;
- za javni kontakt je navedel Instagram **@noctsmedia**.

Ti podatki so bili posredovani neposredno od osebe, ki hobi izvaja. Pred oddajo je treba preveriti, ali povezava do profila Instagram pravilno odpre želeni profil.

## Viri in preverjanje

- Za dodatno razlago osnov kompozicije je uporabljena povezava do Nikonovega izobraževalnega članka: [5 Easy Composition Guidelines](https://www.nikonusa.com/learn-and-explore/c/tips-and-techniques/5-easy-composition-guidelines). Stran opisuje splošne fotografske smernice, kot so pravilo tretjin, horizont in vodilne črte.
- Termini so opisani samo kot prosti čas in obiski avtošovov, kot jih je navedel avtor. Stalnega urnika, lokacije, cenika ali plačljive ponudbe avtor ni navedel, zato jih stran ne izmišlja.
- Fotografije še niso vključene. Avtor jih bo dodal sam in pred oddajo preveril, da jih je posnel oziroma ima dovoljenje za uporabo in objavo.

## Fotografije

V mapo `slike` dodaj vsaj dve primerni fotografiji, za kateri imaš dovoljenje:

1. `slike/avto-1.jpg` – glavna fotografija na `index.html`.
2. `slike/avto-2.jpg` – fotografija ali detajl na `dejavnost.html`.

Če uporabiš drugo končnico ali ime, popravi tudi vrednosti `src` v HTML. Preveri, da opisi `alt` ustrezajo dejanski vsebini fotografij.

## Kratek prikaz podstrani

- `index.html` predstavi hobi, ciljne obiskovalce in vodi na ostale strani.
- `dejavnost.html` opiše izbrane avtomobilske motive, kompozicijo, fotografiranje na dogodkih in poveže z dodatnim virom.
- `informacije.html` poda razpoložljive termine in lokacijski kontekst v HTML-tabeli; ne navaja nepreverjenih krajev ali cen.
- `kontakt.html` objavi navedeni Instagram profil in vsebuje označen obrazec z validacijskimi atributi. Obrazec nima strežniške obdelave.

Vse štiri datoteke so povezane z isto navigacijo. Za prikaz odpri `index.html` v brskalniku in preizkusi povezave v glavi.

## Tehnična izvedba

Stran uporablja HTML, lastni CSS in lokalne slike; JavaScript in CSS ogrodja niso uporabljeni. Dokumenti uporabljajo `lang="sl"`, `meta charset`, odzivni `viewport`, opise strani in semantične elemente, kot so `header`, `nav`, `main`, `section`, `article`, `figure` in `footer`.

## Oblikovalski načrt (CSS)

Oblikovanje sledi mojemu sistemu iz projekta Scribe (temna tema): toplo besedilo na črnem ozadju, ena sama poudarjena barva, tanke črte namesto škatel. Temna tema se ujema tudi z imenom NoctsMedia (»noč«).

- **Barve:** primarna cinober `#e2452b` (gumb za poziv k dejanju, oznaka trenutne strani, pomembne vrstice tabele), sekundarna svetla cinober `#ff8f70` (povezave, fokus), nevtralna črnilo `#14120f` (ozadje) in toplo belo besedilo `#f5f0e6`, drugotno besedilo `#b0a899`. Vse kombinacije dosegajo kontrast WCAG AA.
- **Tipografija:** pisava Satoshi (Fontshare, licenca ITF FFL dovoljuje lastno gostovanje), naložena iz `fonts/`. Velik, tesno postavljen naslov, besedilo z višino vrstice 1.6 in širino največ 62 znakov.
- **Razmiki:** spremenljivke `--space-s` (0.5rem) do `--space-xl` (4rem); največja širina vsebine 70rem; vogali 2px.
- **Hierarhija:** naslov podstrani s cinober črto na robu → navigacija med dvema tankima črtama → sklopi, ločeni s tanko črto in prostorom → noga. Brez prelivov, senc in škatel.

### Datoteke

- `css/style.css` – skupni slog (spremenljivke, tipografija, glava, navigacija, vsebina, noga), povezan na vseh štirih straneh.
- `css/index.css`, `css/dejavnost.css`, `css/informacije.css`, `css/kontakt.css` – slog posamezne podstrani.

### Postavitev in odzivnost

- Pristop mobile-first; prilagoditve pri `768px` in `1024px`.
- **Flexbox:** navigacija se na ozkem zaslonu prelomi v več vrstic, zato deluje brez JavaScripta.
- **CSS Grid:** vsebinski sklopi na `index.html` (1 stolpec → 2 stolpca) in kombinacija besedila ter slike na `dejavnost.html`.
- Tabela na `informacije.html` je v drsnem vsebniku, zato se na ozkem zaslonu pomika samo tabela, ne cela stran.
- Obrazec ima jasno vidno stanje fokusa; pošiljanje ni simulirano.
- Širine za preverjanje: 375 px, 768 px, 1440 px (brez vodoravnega drsenja strani).
