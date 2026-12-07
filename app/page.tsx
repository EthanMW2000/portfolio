import SiteNav from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";
import { Intro } from "@/components/homepage/Intro";
import { About } from "@/components/homepage/About";
import { Experience } from "@/components/homepage/Experience";
import { Contact } from "@/components/homepage/Contact";
import Beyond from "@/components/homepage/Beyond";

export default function Home() {
  return (
    <>
      <SiteNav />
      <main id="main-content" tabIndex={-1}>
        <Intro />
        <About />
        <Experience />
        <Beyond />
        <Contact />
      </main>
      <SiteFooter />
    </>
  );
}
