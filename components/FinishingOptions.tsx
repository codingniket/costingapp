import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Sparkles } from "lucide-react";

interface FinishingOptionsProps {
  data: {
    lamination: { enabled: boolean; rate: number; quantity: number };
    uv: { enabled: boolean; rate: number; quantity: number };
    foil: { enabled: boolean; rate: number; quantity: number };
    totalCost: number;
  };
  onUpdate: (data: any) => void;
}

const FinishingOptions = ({ data, onUpdate }: FinishingOptionsProps) => {
  const [formData, setFormData] = useState(data);

  const updateOption = (
    option: "lamination" | "uv" | "foil",
    field: string,
    value: any
  ) => {
    const newData = {
      ...formData,
      [option]: { ...formData[option], [field]: value },
    };

    // Calculate total cost by properly accessing the finishing option objects
    const totalCost = [newData.lamination, newData.uv, newData.foil].reduce(
      (sum, item) => {
        if (item.enabled && item.rate && item.quantity) {
          return sum + item.rate * item.quantity;
        }
        return sum;
      },
      0
    );

    newData.totalCost = totalCost;
    setFormData(newData);
    onUpdate(newData);
  };

  const FinishingOption = ({ name, label, data: optionData }: any) => (
    <div className="space-y-4 p-4 border rounded-lg">
      <div className="flex items-center justify-between">
        <Label htmlFor={name} className="text-base font-medium py-2">
          {label}
        </Label>
        <Switch
          id={name}
          checked={optionData.enabled}
          onCheckedChange={(checked) => updateOption(name, "enabled", checked)}
        />
      </div>

      {optionData.enabled && (
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor={`${name}-quantity`} className="py-2">
              Quantity
            </Label>
            <Input
              id={`${name}-quantity`}
              type="number"
              min="0"
              value={optionData.quantity || ""}
              onChange={(e) =>
                updateOption(name, "quantity", parseInt(e.target.value) || 0)
              }
              placeholder="Enter quantity"
            />
          </div>
          <div>
            <Label htmlFor={`${name}-rate`} className="py-2">
              Rate per Unit
            </Label>
            <Input
              id={`${name}-rate`}
              type="number"
              min="0"
              step="0.01"
              value={optionData.rate || ""}
              onChange={(e) =>
                updateOption(name, "rate", parseFloat(e.target.value) || 0)
              }
              placeholder="Enter rate"
            />
          </div>
        </div>
      )}
    </div>
  );

  return (
    <Card className="section-card">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-primary" />
          Finishing Options
        </CardTitle>
        <p className="text-muted-foreground">
          Add optional treatments like lamination, UV, or foil stamping. Toggle
          each on/off and input rates as needed.
        </p>
      </CardHeader>
      <CardContent className="form-section">
        <div className="space-y-6">
          <FinishingOption
            name="lamination"
            label="Lamination"
            data={formData.lamination}
          />

          <FinishingOption name="uv" label="UV Coating" data={formData.uv} />

          <FinishingOption
            name="foil"
            label="Foil Stamping"
            data={formData.foil}
          />
        </div>

        {formData.totalCost > 0 && (
          <div className="mt-4 p-4 bg-primary/10 rounded-lg">
            <div className="flex justify-between items-center">
              <span className="font-medium">Total Finishing Cost:</span>
              <span className="text-xl font-bold text-primary">
                ₹{formData.totalCost.toFixed(2)}
              </span>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default FinishingOptions;
