import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Personvern | Arctic Defence Partners",
  description: "Slik behandler Arctic Defence Partners personopplysninger ved besøk på nettsiden og når du kontakter foreningen.",
};

export default function PrivacyPage() {
  return (
    <main className="wrap body-section privacy-page">
      <Link href="/">Tilbake til forsiden</Link>
      <h1>Personvernerklæring</h1>
      <p>Arctic Defence Partners (org.nr. 938 783 942) har ansvar for hvordan foreningen bruker personopplysninger. Du kan nå oss på <a href="mailto:kg@arcticenergy.net">kg@arcticenergy.net</a> eller skrive til Postboks 301 Sentrum, 9615 Hammerfest.</p>

      <h2>Når du kontakter oss</h2>
      <p>Når du skriver til oss, bruker kontaktpersonen du valgte navnet ditt, e-postadressen og meldingen for å svare deg. Det gjelder også spørsmål om medlemskap. Vi har en berettiget interesse i å følge opp henvendelser. Vi sletter vanligvis e-posten når saken er ferdig fulgt opp. Lovkrav eller en konkret tvist kan gjøre at vi må beholde den lenger.</p>

      <h2>Når du besøker nettsiden</h2>
      <p>Driftsleverandøren logger IP-adresser for å sikre nettsiden. Opplysningene kan behandles utenfor EØS, blant annet i USA. Du kan kontakte oss for mer informasjon om hvordan de beskyttes.</p>
      <p>Vi har en berettiget interesse i å gjøre foreningen lett å finne og kontakte. Derfor viser vi navn og kontaktopplysninger fra ADP så lenge vervet eller kontaktrollen er aktuell. Nettleseren deler IP-adressen med Kartverket når den henter kartbildet. Google Maps åpnes når du klikker på kartet. <a href="https://www.kartverket.no/om-kartverket/personvern/">Personvern hos Kartverket</a> · <a href="https://policies.google.com/privacy?hl=no">Personvern hos Google</a></p>

      <h2>Dine rettigheter</h2>
      <p>Kontakt oss hvis du vil ha innsyn eller be om retting, sletting eller begrensning av bruken. Du kan protestere mot behandling som bygger på berettiget interesse og be om å få vite hvordan vi har vurdert den. Du kan også klage til <a href="https://www.datatilsynet.no/">Datatilsynet</a>.</p>
    </main>
  );
}
