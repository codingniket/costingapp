import { Button } from "@/components/ui/button";
import { Calculator, FileText, Clock } from "lucide-react";

interface HeroSectionProps {
  onStartEstimate: () => void;
}

const HeroSection = ({ onStartEstimate }: HeroSectionProps) => {
  return (
    <div className="section-card text-center py-16">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-5xl font-bold text-foreground mb-6">
          Professional Printing Quotations, Made Simple
        </h1>
        <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
          Auto-calculate paper usage, print costs, optional finishes, and profit
          — all in one fast, intuitive tool.
        </p>

        <Button
          onClick={onStartEstimate}
          className="btn-accent text-lg px-8 py-4 mb-12"
        >
          Start New Estimate
        </Button>

        <div className="grid md:grid-cols-3 gap-8 mt-12">
          <div className="flex flex-col items-center p-6">
            <Calculator className="w-12 h-12 text-secondary mb-4" />
            <h3 className="text-lg font-semibold mb-2">Smart Calculations</h3>
            <p className="text-muted-foreground text-center">
              Automated paper layout optimization and waste calculation
            </p>
          </div>

          <div className="flex flex-col items-center p-6">
            <FileText className="w-12 h-12 text-secondary mb-4" />
            <h3 className="text-lg font-semibold mb-2">Professional PDFs</h3>
            <p className="text-muted-foreground text-center">
              Generate polished quotations ready to send to clients
            </p>
          </div>

          <div className="flex flex-col items-center p-6">
            <Clock className="w-12 h-12 text-secondary mb-4" />
            <h3 className="text-lg font-semibold mb-2">Save Time</h3>
            <p className="text-muted-foreground text-center">
              Complete estimates in minutes, not hours
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
