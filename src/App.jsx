import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import HeroStrip from './components/HeroStrip.jsx';
import Problem from './components/Problem.jsx';
import Solution from './components/Solution.jsx';
import Prototypes from './components/Prototypes.jsx';
import HowItWorks from './components/HowItWorks.jsx';
import Audience from './components/Audience.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Hero />
        <HeroStrip />
        <Problem />
        <Solution />
        <Prototypes />
        <HowItWorks />
        <Audience />
      </main>
      <Footer />
    </>
  );
}
