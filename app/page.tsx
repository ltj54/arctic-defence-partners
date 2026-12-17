import Image from "next/image";
import Link from "next/link";
import CopyEmailButton from "./copy-email-button";
import logo from "./arctic-defence-partners-logo.png";
import fredrikPortrait from "./board/fredrik-holtet-lien.webp";
import gretePortrait from "./board/grete-ovanger.webp";
import kjellPortrait from "./board/kjell-giaever.webp";
import kurtPortrait from "./board/kurt-kristoffersen.webp";
import meretePortrait from "./board/merete-kristiansen.webp";
import helgelandPlastLogo from "./helgeland-plast.webp";
import hildePortrait from "./hilde-sjurelv.webp";
import arcticEnergyLogo from "./medlemmer/logoer/arctic-energy-partners.webp";
import barelLogo from "./medlemmer/logoer/barel.webp";
import heatworkLogo from "./medlemmer/logoer/heatwork.webp";
import momekLogo from "./medlemmer/logoer/momek.webp";
import rappBomekLogo from "./medlemmer/logoer/rapp-bomek.webp";
import industry from "./nordnorsk-industriverksted.webp";
import SiteMenu from "./site-menu";

const visitMapImage = `https://wms.geonorge.no/skwms1/wms.topo?${new URLSearchParams({
  service: "WMS",
  request: "GetMap",
  version: "1.3.0",
  crs: "EPSG:3857",
  bbox: "2635393,11287873,2636993,11288513",
  layers: "topo",
  styles: "",
  width: "800",
  height: "320",
  format: "image/png",
})}`;
const visitMapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("Sjøgata 9, 9600 Hammerfest")}`;

const sectionIds = {
  main: "innhold",
  network: "nettverket",
  activities: "arbeidet",
  members: "medlemmer",
  board: "styret",
  partners: "samarbeid",
  contact: "kontakt",
  membershipContact: "medlemskontakt",
} as const;

const links = [
  { href: `#${sectionIds.network}`, label: "Nettverket" },
  { href: `#${sectionIds.activities}`, label: "Aktiviteter" },
  { href: "/medlemmer/", label: "Medlemmer" },
  { href: `#${sectionIds.contact}`, label: "Kontakt" },
];

const partners = [
  {
    name: "Arctic Energy Partners",
    href: "https://arcticenergy.net/Nyheter/energistemmen-i-nord-norge",
    logo: arcticEnergyLogo,
    description: "Arctic Defence Partners samarbeider med søsternettverket Arctic Energy Partners. Nettverkets etablerte modell har bidratt til leverandøretableringer, industrielle samarbeid og økt verdiskaping i Nord-Norge.",
  },
  {
    name: "Rapp Bomek",
    href: "https://www.rappbomek.com/",
    logo: rappBomekLogo,
    darkBackground: true,
    description: "Rapp Bomek er en nordnorsk industribedrift med internasjonal virksomhet innen sikkerhets- og beskyttelsesløsninger. Selskapet utvikler og produserer sertifiserte løsninger for blant annet forsvar, kritisk infrastruktur, energi og maritim sektor.",
  },
  {
    name: "MOMEK Group",
    href: "https://www.momek.no/",
    logo: momekLogo,
    description: "MOMEK er et nordnorsk industrikonsern med hovedkontor i Mo i Rana og virksomhet innen mekanisk produksjon, engineering, vedlikehold og industrielle tjenester. Konsernet leverer til blant annet forsvarsindustrien, energisektoren og prosessindustrien.",
  },
  {
    name: "Barel",
    href: "https://www.barel.no/",
    logo: barelLogo,
    description: "Barel utvikler og produserer elektronikk til belysning i Kirkenes. Selskapet lager blant annet lysmoduler og strømforsyninger, og produserer interiørbelysning til fly på oppdrag for kunder.",
  },
  {
    name: "Helgeland Plast",
    href: "https://www.akvagroup.no/helgelandsplast/hjem/",
    logo: helgelandPlastLogo,
    description: "Helgeland Plast er en del av AKVA group og produserer rør, rørdeler og andre produkter i polyetylen (PE) i Mo i Rana. Selskapet står også bak Polarcirkel-båtene og Polarcirkel-merdene.",
  },
  {
    name: "HeatWork",
    href: "https://heatwork.com/om-oss/",
    logo: heatworkLogo,
    description: "HeatWork utvikler og produserer mobile, væskebårne varmeløsninger i Narvik. Løsningene brukes blant annet til teletining, betongherding, byggvarme og beredskap.",
  },
];

const activities = [
  {
    title: "Én samlet leverandørkraft i nord",
    description: "Vi samler nordnorske bedrifter og kompetansemiljøer for å styrke deres posisjon i forsvarsmarkedet.",
  },
  {
    title: "Partnerskap som gir kontrakter",
    description: "Vi kobler bedrifter, bygger konsortier og utvikler industrielle samarbeid som åpner for større forsvarsleveranser.",
  },
  {
    title: "Innovasjon fra behov til løsning",
    description: "Vi kobler Forsvarets behov med nordnorsk teknologi og kompetanse gjennom utvikling, testing og pilotprosjekter.",
  },
  {
    title: "Møteplasser som skaper muligheter",
    description: "Vi etablerer arenaer der Forsvaret, industrien og kunnskapsmiljøene møtes for å utvikle konkrete samarbeid.",
  },
  {
    title: "Hele Nord-Norge med på laget",
    description: "Vi mobiliserer aktører på tvers av Troms, Finnmark og Nordland for å sikre bred deltakelse og regional verdiskaping.",
  },
];

const membershipBenefits = [
  {
    title: "Nå nye markeder",
    description: "Få en inngang til norsk og internasjonal forsvarsindustri.",
  },
  {
    title: "Finn nye oppdrag og partnere",
    description: "Utforsk muligheter for oppdrag, partnerskap og etableringer.",
  },
  {
    title: "Møt relevante aktører",
    description: "Få tilgang til møteplasser, bransjeaktører og beslutningstakere.",
  },
  {
    title: "Koble kompetanse",
    description: "Samarbeid på tvers av næringsliv, forsvar, beredskap og forskning.",
  },
  {
    title: "Få en sterkere stemme",
    description: "Vær med på å forme satsingen på forsvar og beredskap i nord.",
  },
];

const boardMembers = [
  { name: "Kjell Giæver", description: "Styreleder · Arctic Energy Partners", portrait: kjellPortrait },
  { name: "Kurt Kristoffersen", description: "Rapp Bomek", portrait: kurtPortrait },
  { name: "Fredrik Holtet Lien", description: "Polarconsult", portrait: fredrikPortrait },
  { name: "Merete Kristiansen", description: "Kristiansen & Co", portrait: meretePortrait },
  { name: "Grete Ovanger", description: "ASKO Nord", portrait: gretePortrait },
];

const membershipContact = {
  name: "Hilde Sjurelv",
  phone: "+47 913 21 000",
  email: "hilde@sjurelv.no",
  portrait: hildePortrait,
  portraitCloseUp: false,
};

const contactPeople = [
  {
    name: "Kjell Giæver",
    phone: "+47 951 54 900",
    email: "kg@arcticenergy.net",
    portrait: kjellPortrait,
    portraitCloseUp: true,
  },
  membershipContact,
];

export default function Home() {
  const contactFormEnabled = process.env.ADP_ENABLE_CONTACT_FORM === "true";

  return <>
    <a href={`#${sectionIds.main}`} className="skip">Hopp til innhold</a>
    <header className="site-header">
      <div className="wrap header-inner">
        <a className="wordmark" href={`#${sectionIds.main}`}>
          <Image src={logo} alt="Arctic Defence Partners" loading="eager" />
        </a>
        <SiteMenu links={links} />
      </div>
    </header>
    <main id={sectionIds.main} tabIndex={-1}>
      <section className="wrap hero" aria-labelledby="main-title">
        <div className="hero-copy">
          <h1 id="main-title">Fra strategisk landsdel <span>til industriell kraft.</span></h1>
          <p>Nord-Norge er et av Norges viktigste strategiske områder. Virksomhetene i nord kan og vil ta et nasjonalt ansvar for sikkerhet og beredskap.</p>
          <p>Arctic Defence Partners kobler nordnorsk industri, teknologi og kompetanse med forsvarssektorens behov. Målet er flere kontrakter, investeringer og arbeidsplasser i nord.</p>
        </div>
        <div className="hero-art">
          <Image className="hero-image" src={industry} alt="" fill loading="eager" fetchPriority="high" />
        </div>
        <Image className="hero-logo" src={logo} alt="" loading="eager" />
        <span className="hero-credit">KI-generert illustrasjon</span>
      </section>
      <nav className="wrap quick-links" aria-label="Snarveier">
        <a className="action" href={`#${sectionIds.membershipContact}`}>Bli medlem</a>
        <a className="action" href={`#${sectionIds.activities}`}>Våre aktiviteter</a>
        <a className="action" href={`#${sectionIds.contact}`}>Kontakt oss</a>
      </nav>
      <section id={sectionIds.network} className="wrap body-section split" tabIndex={-1}>
        <h2>Nettverket</h2>
        <div>
          <p>Arctic Defence Partners samler kreftene som skal skape større industriell verdiskaping i nord.</p>
          <p>ADP er en ideell medlemsforening som kobler nordnorsk næringsliv, forsvarsindustrien, Forsvaret og sentrale samfunnsaktører.</p>
          <p>Gjennom strategisk samarbeid skal nettverket styrke nordnorske bedrifters posisjon i forsvarsmarkedet. Vi skal bidra til at økte forsvarsinvesteringer gir flere kontrakter, etableringer og arbeidsplasser i landsdelen.</p>
        </div>
      </section>
      <section id={sectionIds.activities} className="topics" tabIndex={-1}>
        <div className="wrap body-section">
          <h2>Våre aktiviteter</h2>
          <ul className="activities">
            {activities.map(({ title, description }) => (
              <li key={title}>
                <h3>{title}</h3>
                <p>{description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="wrap body-section membership" aria-labelledby="membership-title">
        <div className="split">
          <h2 id="membership-title">Fem grunner til å bli medlem</h2>
          <ol className="membership-benefits">
            {membershipBenefits.map(({ title, description }) => (
              <li key={title}>
                <h3>{title}</h3>
                <p>{description}</p>
              </li>
            ))}
          </ol>
        </div>
        <div className="membership-invitation">
          <p>
            <strong>Bli med i Arctic Defence Partners.</strong>
            <span>Sammen skaper vi større verdier i nord.</span>
          </p>
          <a className="action" href={`#${sectionIds.membershipContact}`}>Bli medlem</a>
        </div>
      </section>
      <section id={sectionIds.members} className="wrap body-section split" tabIndex={-1}>
        <h2>Medlemmer</h2>
        <Link className="action members-link" href="/medlemmer/">Se medlemsoversikten</Link>
      </section>
      <section id={sectionIds.board} className="topics" tabIndex={-1}>
        <div className="wrap body-section">
          <h2>Styret</h2>
          <ul className="board-members">
            {boardMembers.map(({ name, description, portrait }) => (
              <li key={name}>
                <Image src={portrait} alt="" className="board-portrait" />
                <strong>{name}</strong>
                <span>{description}</span>
              </li>
            ))}
          </ul>
          <h3>Varamedlemmer</h3>
          <ul className="details-list">
            <li>Bente Haug – UiT Alta</li>
            <li>Reidar Schille – Heatworks</li>
          </ul>
        </div>
      </section>
      <section id={sectionIds.partners} className="wrap body-section split" tabIndex={-1}>
        <h2>Industrielle partnerskap</h2>
        <div>
          <p>Arctic Defence Partners (ADP) bygger industrielle partnerskap som kobler nordnorsk kompetanse og produksjonskapasitet med nasjonal og internasjonal forsvarsindustri. Gjennom samarbeid med etablerte industriaktører skal vi styrke nordnorske bedrifters posisjon i forsvars- og beredskapsmarkedet.</p>
          <p>I tillegg til medlemskap har Arctic Defence Partners en sterk industriell forankring gjennom partnerskap med ledende industribedrifter.</p>
          <h3>Våre samarbeidspartnere</h3>
          <ul className="partner-list">
            {partners.map(({ name, href, logo, darkBackground, description }) => (
              <li key={name}>
                <a className="partner-link" href={href}>
                  <span className={darkBackground ? "member-logo member-logo-dark" : "member-logo"}>
                    <Image src={logo} alt="" />
                  </span>
                  {name}
                </a>
                {description && <p>{description}</p>}
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section id={sectionIds.contact} className="topics" tabIndex={-1}>
        <div className="wrap body-section">
          <h2>Kontakt oss</h2>
          <div className="contact-grid">
            <form
              className="contact-panel contact-form"
              action={contactFormEnabled ? "https://formsubmit.co/kg@arcticenergy.net" : undefined}
              method="post"
              autoComplete="on"
              aria-labelledby="contact-form-title"
              aria-describedby="contact-form-note"
            >
              <h3 id="contact-form-title">Send en melding</h3>
              <p id="contact-form-note">
                {contactFormEnabled
                  ? "Meldingen sendes via FormSubmit. Unngå å oppgi sensitive opplysninger."
                  : "Skjemaet er en forhåndsvisning. Bruk e-post for å sende en henvendelse."}
              </p>
              <fieldset aria-labelledby="contact-form-title">
                {contactFormEnabled && <input type="hidden" name="_subject" value="Henvendelse til Arctic Defence Partners" />}
                <label>
                  <span>Navn</span>
                  <input name="name" autoComplete="name" maxLength={120} required />
                </label>
                <label>
                  <span>E-post</span>
                  <input type="email" name="email" autoComplete="email" maxLength={254} required />
                </label>
                <label>
                  <span>Melding</span>
                  <textarea name="message" rows={5} maxLength={4000} required />
                </label>
                <button className="action" type="submit" disabled={!contactFormEnabled}>Send melding</button>
              </fieldset>
            </form>
            <div className="contact-panel contact-details">
              <h3>Kontaktpersoner</h3>
              <p>Vil dere bli medlem? Send en e-post til <a href={`mailto:${membershipContact.email}`}>{membershipContact.name}</a>.</p>
              <dl>
                {contactPeople.map(({ name, phone, email, portrait, portraitCloseUp }) => {
                  const isMembershipContact = email === membershipContact.email;

                  return (
                    <div key={email}>
                      <dt
                        id={isMembershipContact ? sectionIds.membershipContact : undefined}
                        tabIndex={isMembershipContact ? -1 : undefined}
                      >
                        {name}
                      </dt>
                      <dd className="contact-person">
                        <span className={portraitCloseUp ? "contact-portrait contact-portrait-close-up" : "contact-portrait"}>
                          <Image src={portrait} alt="" />
                        </span>
                        <span className="contact-links">
                          <a href={`tel:${phone.replaceAll(" ", "")}`}>
                            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                              <path d="M5 3h3l2 5-2.5 2a15 15 0 0 0 6.5 6.5l2-2.5 5 2v3a2 2 0 0 1-2 2C10.2 21 3 13.8 3 5a2 2 0 0 1 2-2Z" />
                            </svg>
                            <span>{phone}</span>
                          </a>
                          <span className="contact-email">
                            <a href={`mailto:${email}`}>
                              <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                                <rect x="3" y="5" width="18" height="14" rx="2" />
                                <path d="m4 7 8 6 8-6" />
                              </svg>
                              <span>{email}</span>
                            </a>
                            <CopyEmailButton email={email} name={name} />
                          </span>
                        </span>
                      </dd>
                    </div>
                  );
                })}
              </dl>
            </div>
            <div className="contact-panel contact-details">
              <h3>Adresser</h3>
              <dl>
                <div>
                  <dt>Besøk oss</dt>
                  <dd>
                    Sjøgata 9, 5. etasje<br />9600 Hammerfest<br />Inngang via Nissensenteret eller Storgata.
                    <a className="visit-map" href={visitMapLink} aria-label="Åpne Sjøgata 9, 9600 Hammerfest i Google Maps">
                      <span className="visit-map-preview">
                        <Image src={visitMapImage} width={800} height={320} alt="" referrerPolicy="no-referrer" />
                        <span className="visit-map-pin" aria-hidden="true" />
                      </span>
                      <span className="visit-map-label">Åpne i Google Maps</span>
                    </a>
                    <a className="visit-map-credit" href="https://www.kartverket.no/">© Kartverket</a>
                  </dd>
                </div>
                <div>
                  <dt>Postadresse</dt>
                  <dd>Postboks 301 Sentrum<br />9615 Hammerfest</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>
    </main>
    <footer className="site-footer"><div className="wrap footer-inner">
      <div>
        <a className="wordmark" href={`#${sectionIds.main}`}><Image src={logo} alt="Arctic Defence Partners" /></a>
        <p className="footer-org">Org.nr. 938 783 942</p>
      </div>
      <nav aria-label="Bunnmeny">
        <a href={`#${sectionIds.membershipContact}`}>Bli medlem</a>
        <a href={`#${sectionIds.partners}`}>Industrielle partnerskap</a>
        <a href={`#${sectionIds.contact}`}>Kontakt oss</a>
        <Link href="/personvern/">Personvern</Link>
      </nav>
    </div></footer>
  </>;
}
