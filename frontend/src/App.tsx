import NavigationBar from './components/NavigationBar';
import HeroSection from './components/HeroSection';
import LiveScoresSection from './components/LiveScoresSection';
import GamesGrid from './components/GamesGrid';
import PromotionsSection from './components/PromotionsSection';
import TestimonialsSection from './components/TestimonialsSection';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-near-black text-white">
      <NavigationBar />
      <main>
        <HeroSection />
        <LiveScoresSection />
        <GamesGrid />
        <PromotionsSection />
        <TestimonialsSection />
      </main>
      <Footer />
    </div>
  );
}
