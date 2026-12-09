import Image from "next/image";
import Link from "next/link";
import Icon from "@/components/Icon";
import { cdnDomain, cdnUrl } from "@/lib/aws";
import { featuredPhotos } from "@/lib/featured";

const cover = cdnDomain
  ? {
      src: cdnUrl(`${process.env.S3_WEB_PREFIX}${featuredPhotos[0].key}.webp`),
      place: featuredPhotos[0].place,
    }
  : { src: "/table-rock.webp", place: "Table Rock" };

export default function Beyond() {
  return (
    <section id="beyond" className="beyond-section content-width ruled-section">
      <div className="section-heading">
        <p className="eyebrow">OUTSIDE WORK</p>
        <h2>Photos and records</h2>
        <p className="body-copy">
          I take photos and collect vinyl. Both collections are here.
        </p>
      </div>
      <div className="interest-grid">
        <Link href="/photography" className="interest-link">
          <div className="interest-visual photo-visual">
            <Image
              src={cover.src}
              alt={`A photograph from Ethan’s ${cover.place} collection`}
              fill
              quality={90}
              sizes="(max-width: 700px) 90vw, 50vw"
            />
            <span className="visual-tag">{cover.place.toUpperCase()}</span>
          </div>
          <div className="interest-caption">
            <div>
              <h3>Photography</h3>
            </div>
            <span className="round-arrow" aria-hidden="true">
              <Icon name="arrow-right" />
            </span>
          </div>
        </Link>
        <Link href="/vinyl" className="interest-link">
          <div className="interest-visual record-preview">
            <Image
              src="https://d3nlnb6o0sfl9e.cloudfront.net/vinyl/covers/d380ffc0-d51c-46ed-be0c-53e5399f67d7.jpg"
              alt="Portrait in Jazz by Bill Evans Trio, from my collection"
              fill
              sizes="(max-width: 700px) 90vw, 50vw"
            />
          </div>
          <div className="interest-caption">
            <div>
              <h3>Vinyl collection</h3>
            </div>
            <span className="round-arrow" aria-hidden="true">
              <Icon name="arrow-right" />
            </span>
          </div>
        </Link>
      </div>
    </section>
  );
}
