import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="site-footer content-width">
      <Link href="/" className="footer-name">
        Ethan Wells<span className="accent">.</span>
      </Link>
      <span>A work in progress. Just like the good stuff.</span>
      <a href="https://github.com/EthanMW2000" target="_blank" rel="noreferrer">
        GitHub ↗
      </a>
      <a
        href="https://www.linkedin.com/in/ethan-wells00/"
        target="_blank"
        rel="noreferrer"
      >
        LinkedIn ↗
      </a>
      <span className="copyright">© {new Date().getFullYear()}</span>
    </footer>
  );
}
