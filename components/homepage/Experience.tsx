import Link from "next/link";

const projects = [
  {
    number: "01",
    title: "This photography site",
    category: "SIDE PROJECT",
    description:
      "I built the gallery on this site to share my photos. Uploads are automatically resized for browsing, with camera settings available on each photo.",
    meta: "Photo gallery & image processing",
    href: "/photography",
  },
  {
    number: "02",
    title: "Raspberry Pi spectrum analyzer",
    category: "SIDE PROJECT",
    description:
      "An audio visualizer for my HiFi. It runs on a Raspberry Pi, displays the music’s frequency spectrum, and identifies the song that’s playing.",
    meta: "Audio visualization & song identification",
    href: "https://github.com/EthanMW2000/spectrum-analyzer",
  },
];

export function Experience() {
  return (
    <section id="projects" className="work-section content-width ruled-section">
      <div className="section-heading">
        <p className="eyebrow">PROJECTS</p>
        <h2>A couple of things I’ve built</h2>
      </div>
      <div className="project-list">
        {projects.map((project) => (
          <article className="project-row" key={project.number}>
            <span className="project-number">{project.number}</span>
            <div>
              <p className="eyebrow">{project.category}</p>
              <h3>
                {project.href ? (
                  <Link
                    href={project.href}
                    {...(project.href.startsWith("https")
                      ? { target: "_blank", rel: "noreferrer" }
                      : {})}
                  >
                    {project.title} <span aria-hidden="true">↗</span>
                  </Link>
                ) : (
                  project.title
                )}
              </h3>
              <p>{project.description}</p>
              <span className="project-meta">{project.meta}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
