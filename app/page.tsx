import Header from "@/components/Header";
import Journal from "@/components/Journal";
import Profile from "@/components/Profile";
import Search from "@/components/Search";
import Experiences from "@/components/Experiences";
import Education from "@/components/Education";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Profile />
        <Search />
        <Experiences />
        <Education />
        <Projects />
        <Skills />
        <Journal />
        <Contact />
      </main>
    </>
  );
}
