import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import InteractiveShowcase from "./components/InteractiveShowcase";
import TeamRolesSection from "./components/TeamRolesSection";
import InocuidadSection from "./components/InocuidadSection";
import HowItWorksSection from "./components/HowItWorksSection";
import DemoContactSection from "./components/DemoContactSection";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#11221B]">
      <Navbar />
      <main>
        <HeroSection />
        <InteractiveShowcase />
        <TeamRolesSection />
        <InocuidadSection />
        <HowItWorksSection />
        <DemoContactSection />
      </main>
      <Footer />
    </div>
  );
}
