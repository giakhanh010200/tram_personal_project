import ScrollEffects from "./components/common/ScrollEffects";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import EducationJourney from "./components/sections/EducationJourney";
import SelectedWork from "./components/sections/SelectedWork";
import WhyMe from "./components/sections/WhyMe";
import Testimonials from "./components/sections/Testimonials";

export default function App() {
  return (
    <>
      <ScrollEffects />
      <Header />
      <main>
        <Hero />
        <About />
        <EducationJourney />
        <SelectedWork />
        <WhyMe />
        <Testimonials />
      </main>
      <Footer />
    </>
  );
}
