"use client";

import { useState } from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import Features from "@/components/Features";
import Pricing from "@/components/Pricing";
import OrderModal from "@/components/OrderModal";
import FAQ from "@/components/FAQ";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";
import type { Plan } from "@/components/Pricing";

const defaultPlan: Plan = {
  id: "unlimited",
  name: "Безлимит",
  price: "1 490",
  period: "30 дней",
  data: "∞ безлимит",
  popular: true,
  features: [
    "Безлимитный трафик",
    "Высокая скорость",
    "Все сервисы и платформы",
    "Приоритетная поддержка",
  ],
};

export default function Home() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<Plan>(defaultPlan);

  const openModal = (plan?: Plan) => {
    if (plan) setSelectedPlan(plan);
    else setSelectedPlan(defaultPlan);
    setModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-white dark:bg-black text-black dark:text-white">
      <Header onOpenModal={() => openModal()} />
      <main>
        <Hero onOpenModal={() => openModal()} />
        <HowItWorks />
        <Features />
        <Pricing onOpenModal={openModal} />
        <FAQ />
        <FinalCTA onOpenModal={() => openModal()} />
      </main>
      <Footer />
      <OrderModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        selectedPlan={selectedPlan}
      />
    </div>
  );
}
