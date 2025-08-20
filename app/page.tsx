"use client";
import { useState } from "react";
import HeroSection from "@/components/HeroSection";
import ClientDetails from "@/components/ClientDetails";
import PaperCostEstimator from "@/components/PaperCostEstimator";
import PrintCostCalculator from "@/components/PrintCostCalculator";
import BindingCost from "@/components/BindingCost";
import TransportCost from "@/components/TransportCost";
import MiscellaneousCost from "@/components/MiscellaneousCost";
import FinishingOptions from "@/components/FinishingOptions";
import ProfitMargin from "@/components/ProfitMargin";
import FinalSummary from "@/components/FinalSummary";
import NavigationSidebar from "@/components/NavigationSidebar";

export interface EstimateData {
  client: {
    name: string;
    company: string;
    email: string;
    phone: string;
  };
  paper: {
    type: string;
    size: string;
    copies: number;
    wastagePercent: number;
    gsm: number;
    totalCost: number;
  };
  printing: {
    sides: "single" | "double";
    color: "bw" | "color";
    plateCost: number;
    totalCost: number;
  };
  binding: {
    type: string;
    rate: number;
    totalCost: number;
  };
  finishing: {
    lamination: { enabled: boolean; rate: number; quantity: number };
    uv: { enabled: boolean; rate: number; quantity: number };
    foil: { enabled: boolean; rate: number; quantity: number };
    totalCost: number;
  };
  transport: {
    cost: number;
  };
  miscellaneous: {
    items: Array<{ description: string; cost: number }>;
    totalCost: number;
  };
  profit: {
    type: "percentage" | "fixed";
    value: number;
    totalProfit: number;
  };
}

const Home = () => {
  const [currentSection, setCurrentSection] = useState("hero");
  const [estimateData, setEstimateData] = useState<EstimateData>({
    client: { name: "", company: "", email: "", phone: "" },
    paper: {
      type: "bond",
      size: "a4",
      copies: 0,
      wastagePercent: 10,
      gsm: 80,
      totalCost: 0,
    },
    printing: { sides: "single", color: "bw", plateCost: 0, totalCost: 0 },
    binding: { type: "none", rate: 0, totalCost: 0 },
    finishing: {
      lamination: { enabled: false, rate: 0, quantity: 0 },
      uv: { enabled: false, rate: 0, quantity: 0 },
      foil: { enabled: false, rate: 0, quantity: 0 },
      totalCost: 0,
    },
    transport: { cost: 0 },
    miscellaneous: { items: [], totalCost: 0 },
    profit: { type: "percentage", value: 0, totalProfit: 0 },
  });

  const updateEstimateData = (section: keyof EstimateData, data: any) => {
    setEstimateData((prev) => ({
      ...prev,
      [section]: { ...prev[section], ...data },
    }));
  };

  const scrollToSection = (sectionId: string) => {
    setCurrentSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const getSubtotalCost = () => {
    return (
      estimateData.paper.totalCost +
      estimateData.printing.totalCost +
      estimateData.binding.totalCost +
      estimateData.finishing.totalCost +
      estimateData.transport.cost +
      estimateData.miscellaneous.totalCost
    );
  };

  const getTotalCost = () => {
    return getSubtotalCost() + estimateData.profit.totalProfit;
  };

  return (
    <div className="min-h-screen bg-muted">
      <NavigationSidebar
        currentSection={currentSection}
        onSectionChange={scrollToSection}
        totalCost={getTotalCost()}
      />

      <main className="lg:ml-64 p-4 lg:p-8">
        <div className="max-w-4xl mx-auto">
          <section id="hero">
            <HeroSection onStartEstimate={() => scrollToSection("client")} />
          </section>

          <section id="client">
            <ClientDetails
              data={estimateData.client}
              onUpdate={(data) => updateEstimateData("client", data)}
            />
          </section>

          <section id="paper">
            <PaperCostEstimator
              data={estimateData.paper}
              onUpdate={(data) => updateEstimateData("paper", data)}
            />
          </section>

          <section id="printing">
            <PrintCostCalculator
              data={estimateData.printing}
              paperCopies={estimateData.paper.copies}
              onUpdate={(data) => updateEstimateData("printing", data)}
            />
          </section>

          <section id="binding">
            <BindingCost
              data={estimateData.binding}
              copies={estimateData.paper.copies}
              onUpdate={(data) => updateEstimateData("binding", data)}
            />
          </section>

          <section id="finishing">
            <FinishingOptions
              data={estimateData.finishing}
              onUpdate={(data) => updateEstimateData("finishing", data)}
            />
          </section>

          <section id="transport">
            <TransportCost
              data={estimateData.transport}
              onUpdate={(data) => updateEstimateData("transport", data)}
            />
          </section>

          <section id="miscellaneous">
            <MiscellaneousCost
              data={estimateData.miscellaneous}
              onUpdate={(data) => updateEstimateData("miscellaneous", data)}
            />
          </section>

          <section id="profit">
            <ProfitMargin
              data={estimateData.profit}
              subtotal={getSubtotalCost()}
              onUpdate={(data) => updateEstimateData("profit", data)}
            />
          </section>

          <section id="summary">
            <FinalSummary
              estimateData={estimateData}
              totalCost={getTotalCost()}
              subtotalCost={getSubtotalCost()}
            />
          </section>
        </div>
      </main>
    </div>
  );
};

export default Home;
