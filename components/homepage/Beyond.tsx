import Image from "next/image";
import Link from "next/link";

export default function Beyond() {
  return (
    <section id="beyond" className="beyond-section content-width ruled-section">
      <div className="section-heading">
        <p className="eyebrow">AWAY FROM THE KEYBOARD</p>
        <h2>
          Looking closer.
          <br />
          <em>Listening longer.</em>
        </h2>
        <p className="body-copy">
          Not everything needs to be a project. Sometimes it’s a good photograph
          or a record played all the way through.
        </p>
      </div>
      <div className="interest-grid">
        <Link href="/photography" className="interest-link">
          <div className="interest-visual photo-visual">
            <Image
              src="/table-rock.webp"
              alt="A photograph from Ethan’s Table Rock collection"
              fill
              sizes="(max-width: 700px) 90vw, 50vw"
            />
            <span className="visual-tag">THROUGH THE LENS</span>
          </div>
          <div className="interest-caption">
            <div>
              <span className="eyebrow">A DIFFERENT PERSPECTIVE</span>
              <h3>Photography</h3>
            </div>
            <span className="round-arrow" aria-hidden="true">
              ↗
            </span>
          </div>
        </Link>
        <Link href="/vinyl" className="interest-link">
          <div className="interest-visual record-visual" aria-hidden="true">
            <span className="record-sleeve">
              <span>
                THE
                <br />
                LISTENING
                <br />
                <em>ROOM.</em>
              </span>
              <small>SIDE A · ETHAN’S COLLECTION</small>
            </span>
            <span className="decorative-record">
              <span>ew.</span>
            </span>
            <span className="visual-tag">33⅓ RPM / NO SKIP BUTTON</span>
          </div>
          <div className="interest-caption">
            <div>
              <span className="eyebrow">BEST ENJOYED SLOWLY</span>
              <h3>Vinyl collection</h3>
            </div>
            <span className="round-arrow" aria-hidden="true">
              ↗
            </span>
          </div>
        </Link>
      </div>
    </section>
  );
}
