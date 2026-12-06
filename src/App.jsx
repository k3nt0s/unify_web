import Header from './components/Header';
import Hero from './components/Hero';
import Roster from './components/Roster';
import Matches from './components/Matches';
import Media from './components/Media';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-brand-darker">
      <Header />
      <main>
        <Hero />
        <Roster />
        <Matches />
        <Media />
      </main>
      <Footer />
    </div>
  );
}