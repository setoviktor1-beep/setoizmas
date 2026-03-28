import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Filosofija from "@/components/Filosofija";
import Desniai from "@/components/Desniai";
import Pastorius from "@/components/Pastorius";
import Ritualai from "@/components/Ritualai";
import Hierarchija from "@/components/Hierarchija";
import Evangelijos from "@/components/Evangelijos";
import { JoinSection, Footer } from "@/components/JoinFooter";
import StarsCanvas from "@/components/StarsCanvas";
import ScrollRevealWrapper from "@/components/ScrollRevealWrapper";

export default function Home() {
  return (
    <>
      <StarsCanvas />
      {/* Nebula orbs */}
      <div className="nebula-orb nebula-orb-1" />
      <div className="nebula-orb nebula-orb-2" />
      <div className="nebula-orb nebula-orb-3" />

      <Nav />
      <ScrollRevealWrapper>
        <main className="page-content">
          <Hero />
          <Filosofija />
          <Desniai />
          <Pastorius />
          <Ritualai />
          <Hierarchija />
          <Evangelijos />
          <JoinSection />
        </main>
        <Footer />
      </ScrollRevealWrapper>
    </>
  );
}
