import Link from "next/link";
import Icon from "@/components/Icon";

export default function SiteFooter() {
  return (
    <footer className="site-footer content-width">
      <Link href="/" className="footer-name">
        Ethan Wells
      </Link>
      <span>Work, photos, and records.</span>
      <a href="https://github.com/EthanMW2000" target="_blank" rel="noreferrer">
        GitHub <Icon name="external-link" />
      </a>
      <a
        href="https://www.linkedin.com/in/ethan-wells00/"
        target="_blank"
        rel="noreferrer"
      >
        LinkedIn <Icon name="external-link" />
      </a>
      <span className="copyright">© {new Date().getFullYear()}</span>
    </footer>
  );
}
