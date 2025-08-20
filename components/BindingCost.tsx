import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Package } from "lucide-react";

interface BindingCostProps {
  data: {
    type: string;
    rate: number;
    totalCost: number;
  };
  copies: number;
  onUpdate: (data: any) => void;
}

const bindingTypes = [
  { value: "none", label: "No Binding", rate: 0 },
  { value: "staple", label: "Staple Binding", rate: 0.5 },
  { value: "spiral", label: "Spiral Binding", rate: 2.0 },
  { value: "perfect", label: "Perfect Binding", rate: 3.5 },
  { value: "hardcover", label: "Hardcover Binding", rate: 8.0 },
];

const BindingCost = ({ data, copies, onUpdate }: BindingCostProps) => {
  const [formData, setFormData] = useState(data);

  const updateField = (field: string, value: any) => {
    const newData = { ...formData, [field]: value };
    setFormData(newData);
    calculateCost(newData);
  };

  const calculateCost = (currentData: any) => {
    if (!copies || currentData.rate === undefined) return;

    const totalCost = copies * currentData.rate;
    const updatedData = { ...currentData, totalCost };
    setFormData(updatedData);
    onUpdate(updatedData);
  };

  const handleBindingTypeChange = (value: string) => {
    const bindingType = bindingTypes.find((b) => b.value === value);
    if (bindingType) {
      const newData = {
        type: value,
        rate: bindingType.rate,
        totalCost: copies * bindingType.rate,
      };
      setFormData(newData);
      onUpdate(newData);
    }
  };

  useEffect(() => {
    if (copies > 0 && formData.rate !== undefined) {
      calculateCost(formData);
    }
  }, [copies]);

  return (
    <Card className="section-card">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Package className="w-5 h-5 text-secondary" />
          Binding Options
        </CardTitle>
        <p className="text-muted-foreground">
          Select the binding type and rate to include binding costs in your
          estimate.
        </p>
      </CardHeader>
      <CardContent className="form-section">
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="binding-type" className="py-2">
              Binding Type
            </Label>
            <Select
              value={formData.type || "none"}
              onValueChange={handleBindingTypeChange}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select binding type" />
              </SelectTrigger>
              <SelectContent>
                {bindingTypes.map((type) => (
                  <SelectItem key={type.value} value={type.value}>
                    {type.label} {type.rate > 0 && `($${type.rate}/copy)`}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="binding-rate" className="py-2">
              Rate per Copy
            </Label>
            <Input
              id="binding-rate"
              type="number"
              min="0"
              step="0.01"
              value={formData.rate || ""}
              onChange={(e) =>
                updateField("rate", parseFloat(e.target.value) || 0)
              }
              placeholder="0.00"
            />
          </div>
        </div>

        {formData.totalCost > 0 && (
          <div className="mt-4 p-4 bg-primary/10 rounded-lg">
            <div className="flex justify-between items-center">
              <span className="font-medium">Total Binding Cost:</span>
              <span className="text-xl font-bold text-primary">
                ${formData.totalCost.toFixed(2)}
              </span>
            </div>
            <div className="text-sm text-muted-foreground mt-1">
              {copies} copies × ${formData.rate.toFixed(2)} each
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default BindingCost;
