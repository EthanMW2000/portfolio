import Image from "next/image";

export function Intro() {
  return (
    <section className="home-hero content-width" aria-labelledby="hero-heading">
      <div className="hero-copy">
        <p className="eyebrow">
          <span className="status-dot" /> SOFTWARE ENGINEER AT MOLEX
        </p>
        <h1 id="hero-heading">
          Ideas into
          <br />
          <em>useful things.</em>
        </h1>
        <p className="hero-description">
          I’m Ethan Wells. I build software with AI, follow my curiosity, and
          care about what makes something worth using.
        </p>
        <div className="hero-actions">
          <a className="button button-dark" href="#work">
            A little about my work <span aria-hidden="true">↘</span>
          </a>
          <a className="text-link" href="mailto:ethanmw2000@gmail.com">
            Let’s talk <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
      <figure className="hero-portrait">
        <div className="portrait-image">
          <Image
            src="/professional-headshot.jpeg"
            alt="Ethan Wells"
            fill
            priority
            sizes="(max-width: 700px) 85vw, 380px"
          />
        </div>
        <figcaption>
          <span>THE PERSON BEHIND THE PROJECTS</span>
          <span className="portrait-signature">Hello, I’m Ethan.</span>
        </figcaption>
        <span className="portrait-index" aria-hidden="true">
          ALWAYS CURIOUS / STILL BUILDING
        </span>
      </figure>
      <div className="hero-bottom">
        <span>Engineer by trade. Collector by nature.</span>
        <a href="#beyond">
          There’s more below <span aria-hidden="true">↓</span>
        </a>
      </div>
    </section>
  );
}
