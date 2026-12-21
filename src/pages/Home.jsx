import { useRef } from "react";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import RaceIntro from "../components/animation/RaceIntro";
import ScrollTrack from "../components/animation/ScrollTrack";
import ProfileDialog from "../components/ui/ProfileDialog";
import Hero from "../sections/Hero";
import Bookshelf from "../sections/Bookshelf";
import Notebook from "../sections/Notebook";
import Writing from "../sections/Writing";
import Contact from "../sections/Contact";
import useRaceIntro from "../hooks/useRaceIntro";

export default function Home() {
  const siteRef = useRef(null);
  const dialogRef = useRef(null);
  const { phase, finish, replay, reducedMotion } = useRaceIntro();
  return (
    <>
      <RaceIntro phase={phase} onFinish={finish} />
      <div
        id="site"
        ref={siteRef}
        inert={phase === "running" ? true : undefined}
      >
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Navbar />
        <ScrollTrack siteRef={siteRef} />
        <main id="main">
          <Hero onOpenProfile={() => dialogRef.current?.showModal()} />
          <Bookshelf />
          <Notebook />
          <Writing />
          <Contact />
        </main>
        <Footer onReplay={replay} reducedMotion={reducedMotion} />
        <ProfileDialog dialogRef={dialogRef} />
      </div>
    </>
  );
}
