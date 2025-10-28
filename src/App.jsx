import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import CardSection from "./components/CardSection";
import Footer from "./components/Footer";

export default function App() {
  // activeCard used by CardSection; default 'card1'
  const [activeCard, setActiveCard] = useState("card1");

  return (
    <div>
      <Navbar />
      <Hero />
      <main className="container my-4">
        <CardSection activeCard={activeCard} setActiveCard={setActiveCard} />
      </main>
      <Footer />
    </div>
  );
}
