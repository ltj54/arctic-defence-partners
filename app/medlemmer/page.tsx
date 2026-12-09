import type { Metadata } from "next";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import adpLogo from "../arctic-defence-partners-logo.png";
import arcticEnergyLogo from "./logoer/arctic-energy-partners.webp";
import askoLogo from "./logoer/asko.webp";
import barelLogo from "./logoer/barel.webp";
import finnmarkLogo from "./logoer/finnmark-fylkeskommune.webp";
import heatworkLogo from "./logoer/heatwork.webp";
import loLogo from "./logoer/lo.webp";
import momekLogo from "./logoer/momek.webp";
import nhoLogo from "./logoer/nho.webp";
import nordLogo from "./logoer/nord-universitet.webp";
import polarkonsultLogo from "./logoer/polarkonsult.webp";
import rappBomekLogo from "./logoer/rapp-bomek.webp";
import tromsoHavnLogo from "./logoer/tromso-havn.webp";
import uitLogo from "./logoer/uit.webp";

export const metadata: Metadata = {
  title: "Medlemmer | Arctic Defence Partners",
  description: "Se medlemsvirksomhetene i Arctic Defence Partners og finn nettsidene deres.",
};

const members: ReadonlyArray<{
  name: string;
  href: string;
  logo: StaticImageData;
  darkBackground?: boolean;
}> = [
  { name: "Arctic Energy Partners", href: "https://arcticenergy.net/", logo: arcticEnergyLogo },
  {
    name: "Asko Nord AS",
    href: "https://asko.no/kontakt-oss/vare-asko-selskap/asko-nord-as/",
    logo: askoLogo,
  },
  { name: "Barel AS", href: "https://www.barel.no/", logo: barelLogo },
  { name: "Finnmark fylkeskommune", href: "https://www.ffk.no/", logo: finnmarkLogo },
  {
    name: "Handelshøgskolen ved Nord universitet",
    href: "https://www.nord.no/om/fakulteter-og-sentre/handelshogskolen",
    logo: nordLogo,
  },
  { name: "Heatwork AS", href: "https://heatwork.com/om-oss/", logo: heatworkLogo },
  {
    name: "LO Nord-Norge",
    href: "https://www.lo.no/hvem-vi-er/los-lokalorganisasjoner/",
    logo: loLogo,
  },
  {
    name: "NHO Arktis",
    href: "https://www.nho.no/regionforeninger/nho-arktis/",
    logo: nhoLogo,
  },
  { name: "Momek AS", href: "https://www.momek.no/", logo: momekLogo },
  { name: "Polarkonsult AS", href: "https://www.polarkonsult.com/nb/", logo: polarkonsultLogo, darkBackground: true },
  { name: "Rapp Bomek AS", href: "https://www.rappbomek.com/", logo: rappBomekLogo, darkBackground: true },
  { name: "Tromsø havn KF", href: "https://tromso.havn.no/", logo: tromsoHavnLogo, darkBackground: true },
  { name: "Universitetet i Tromsø – Norges arktiske universitet", href: "https://uit.no/", logo: uitLogo },
];

export default function MembersPage() {
  return <>
    <header className="site-header">
      <div className="wrap header-inner">
        <Link className="wordmark" href="/">
          <Image src={adpLogo} alt="Arctic Defence Partners – forsiden" />
        </Link>
      </div>
    </header>
    <main className="topics">
      <div className="wrap body-section member-directory">
        <Link href="/">Tilbake til forsiden</Link>
        <h1>Medlemmer</h1>
        <ul className="member-cards">
          {members.map(({ name, href, logo, darkBackground }) => (
            <li key={name}>
              <a href={href}>
                <span className={darkBackground ? "member-logo member-logo-dark" : "member-logo"}>
                  <Image src={logo} alt={name} />
                </span>
              </a>
            </li>
          ))}
        </ul>
        <Link className="action members-link" href="/#medlemskontakt">Bli medlem</Link>
      </div>
    </main>
  </>;
}
