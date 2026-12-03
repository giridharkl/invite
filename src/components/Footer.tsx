import { BEST_COMPLEMENTS, COUPLE, FOOTER } from "../data/config";

export default function Footer() {
  return (
    <footer className="footer">
      <p className="footer-names">
        {COUPLE.bride.name} &amp; {COUPLE.groom.name}
      </p>
      <p className="footer-blessing">{FOOTER.blessing}</p>
      <section className="footer-complements" aria-label="Best Complements">
        <h2>Best Complements</h2>
        <ul>
          {BEST_COMPLEMENTS.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
      </section>
    </footer>
  );
}
