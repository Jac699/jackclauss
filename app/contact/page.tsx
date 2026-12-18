import type { Metadata } from "next";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <div className="info">
      <h1 className="infoTitle">Contact</h1>

      <p className="infoText">
        I am an undergrad at Cornell where I study art but also other things like bonobos, parietal
        art, myth, (continental) philosophy, and cognitive science. If you&rsquo;d like to email me
        for some reason, feel free.
      </p>

      <p className="infoText infoEmail">
        <a className="infoLink" href="mailto:jac699@cornell.edu">
          jac699@cornell.edu
        </a>
      </p>
    </div>
  );
}
