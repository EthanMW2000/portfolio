import Link from "next/link";

const projects = [
  {
    number: "01",
    title: "AI & industrial software",
    category: "THE DAY JOB",
    description:
      "From connected operations and digital twins to AI-assisted workflows. Building software for the real world, not just the demo.",
    meta: "Molex · Previously INVISTA & StaffWise",
    href: null,
  },
  {
    number: "02",
    title: "A personal photography archive",
    category: "SIDE PROJECT",
    description:
      "A place for the moments I want to keep. A photography collection with an automated pipeline from full-resolution uploads to the web.",
    meta: "Photography, from capture to collection",
    href: "/photography",
  },
  {
    number: "03",
    title: "Sound, made visible",
    category: "SIDE PROJECT",
    description:
      "A Raspberry Pi spectrum analyzer that turns music into a real-time visual experience. A small project at home beside the HiFi.",
    meta: "Audio visualization & song identification",
    href: "https://github.com/EthanMW2000/spectrum-analyzer",
  },
];

export function Experience() {
  return (
    <section id="work" className="work-section content-width ruled-section">
      <div className="section-heading">
        <p className="eyebrow">WORK & EXPLORATIONS</p>
        <h2>
          A few things
          <br />
          <em>I’ve worked on.</em>
        </h2>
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
