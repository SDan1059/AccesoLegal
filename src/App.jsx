import { IconSprite } from './components/Icon.jsx';
import Background from './components/Background.jsx';
import Nav from './components/Nav.jsx';
import Hero from './components/Hero.jsx';
import HowItWorks from './components/HowItWorks.jsx';
import Calculator from './components/Calculator.jsx';
import Areas from './components/Areas.jsx';
import Lawyer from './components/Lawyer.jsx';
import Faq from './components/Faq.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  return (
    <>
      <Background />
      <IconSprite />
      <Nav />
      <main id="inicio">
        <Hero />
        <HowItWorks />
        <Calculator />
        <Areas />
        <Lawyer />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
