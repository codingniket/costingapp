import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Printer } from "lucide-react";

interface PrintCostCalculatorProps {
  data: {
    sides: "single" | "double";
    color: "bw" | "color";
    plateCost: number;
    totalCost: number;
  };
  paperCopies: number;
  onUpdate: (data: any) => void;
}

const PrintCostCalculator = ({
  data,
  paperCopies,
  onUpdate,
}: PrintCostCalculatorProps) => {
  const [formData, setFormData] = useState(data);

  const updateField = (field: string, value: any) => {
    const newData = { ...formData, [field]: value };
    setFormData(newData);
    calculateCost(newData);
  };

  const calculateCost = (currentData: any) => {
    if (!paperCopies || !currentData.plateCost) return;

    const impressionMultiplier = currentData.sides === "double" ? 2 : 1;
    const colorMultiplier = currentData.color === "color" ? 3 : 1;
    const baseRate = 0.02; // Base rate per impression

    const impressionCost =
      paperCopies * impressionMultiplier * baseRate * colorMultiplier;
    const totalCost = impressionCost + currentData.plateCost;

    const updatedData = { ...currentData, totalCost };
    setFormData(updatedData);
    onUpdate(updatedData);
  };

  useEffect(() => {
    if (paperCopies > 0 && formData.plateCost > 0) {
      calculateCost(formData);
    }
  }, [paperCopies]);

  return (
    <Card className="section-card">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Printer className="w-5 h-5 text-secondary" />
          Printing Cost
        </CardTitle>
        <p className="text-muted-foreground">
          Choose single or double-sided and B/W or color printing. Add plate
          cost (mandatory). The cost per impression will be calculated
          automatically.
        </p>
      </CardHeader>
      <CardContent className="form-section">
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <Label className="text-base font-medium mb-3 block">
              Print Sides
            </Label>
            <RadioGroup
              value={formData.sides}
              onValueChange={(value: "single" | "double") =>
                updateField("sides", value)
              }
              className="flex flex-col space-y-2"
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="single" id="single" />
                <Label htmlFor="single">Single-sided</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="double" id="double" />
                <Label htmlFor="double">Double-sided</Label>
              </div>
            </RadioGroup>
          </div>

          <div>
            <Label className="text-base font-medium mb-3 block">
              Print Color
            </Label>
            <RadioGroup
              value={formData.color}
              onValueChange={(value: "bw" | "color") =>
                updateField("color", value)
              }
              className="flex flex-col space-y-2"
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="bw" id="bw" />
                <Label htmlFor="bw">Black & White</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="color" id="color" />
                <Label htmlFor="color">Color</Label>
              </div>
            </RadioGroup>
          </div>
        </div>

        <div className="mt-4">
          <Label htmlFor="plate-cost">Plate Cost * (Required)</Label>
          <Input
            id="plate-cost"
            type="number"
            min="0"
            step="0.01"
            value={formData.plateCost || ""}
            onChange={(e) =>
              updateField("plateCost", parseFloat(e.target.value) || 0)
            }
            placeholder="Enter plate cost"
            className="mt-1"
          />
        </div>

        {formData.totalCost > 0 && (
          <div className="mt-4 p-4 bg-primary/10 rounded-lg">
            <div className="flex justify-between items-center">
              <span className="font-medium">Total Print Cost:</span>
              <span className="text-xl font-bold text-primary">
                ${formData.totalCost.toFixed(2)}
              </span>
            </div>
            <div className="text-sm text-muted-foreground mt-1">
              {formData.sides === "double" ? "Double-sided" : "Single-sided"} •{" "}
              {formData.color === "color" ? "Color" : "B&W"}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default PrintCostCalculator;
