import React from "react";
import Navbar from "../src/assets/Component/Navbar";
import HeroSection from "../src/assets/Component/HeroSection";
import DashboardGrid from "../src/assets/Component/DashboardGrid";
import CreatorCommandCenter from "./assets/Component/CreatorCommandCenter";
import FounderMessage from "./assets/Component/FounderMessage";
import MissionSection from "./assets/Component/MissionSection";
import Footer from "./assets/Component/Footer";



function App() {
  return (
    <div className="bg-white min-h-screen">
      <Navbar />
      <main className="flex justify-between px-16 pt-24">
        <HeroSection />
        <DashboardGrid />
    
      </main>
      <CreatorCommandCenter />
      <FounderMessage />
      <MissionSection />
      <Footer />
    </div>
  );
}

export default App;