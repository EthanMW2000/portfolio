import Image from "next/image";
import Icon from "@/components/Icon";

export function Intro() {
  return (
    <section className="home-hero content-width" aria-labelledby="hero-heading">
      <div className="hero-copy">
        <p className="eyebrow">AI SOLUTIONS & ENGINEERING · MOLEX</p>
        <h1 id="hero-heading">Hi, I’m Ethan.</h1>
        <p className="hero-description">
          I work on AI tools at Molex. Here you’ll find a bit about my work, my
          photos, and my record collection.
        </p>
        <div className="hero-actions">
          <a className="button button-dark" href="#work">
            About my work <Icon name="arrow-down" />
          </a>
          <a className="text-link" href="mailto:ethanmw2000@gmail.com">
            Email me <Icon name="mail" />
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
            quality={90}
            sizes="(max-width: 700px) 85vw, 400px"
          />
        </div>
      </figure>
    </section>
  );
}
