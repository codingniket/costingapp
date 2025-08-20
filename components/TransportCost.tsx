import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Truck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Plus, Trash2 } from "lucide-react";

interface TransportCostProps {
  data: {
    costs: { cost: number }[];
  };
  onUpdate: (data: any) => void;
}

const TransportCost = ({ data, onUpdate }: TransportCostProps) => {
  const [costs, setCosts] = useState<{ cost: number }[]>(
    data.costs && data.costs.length ? data.costs : [{ cost: 0 }]
  );

  const updateCost = (idx: number, value: number) => {
    const newCosts = costs.map((c, i) => (i === idx ? { cost: value } : c));
    setCosts(newCosts);
    const total = newCosts.reduce((sum, c) => sum + (c.cost || 0), 0);
    onUpdate({ costs: newCosts, cost: total });
  };

  const addCost = () => {
    const newCosts = [...costs, { cost: 0 }];
    setCosts(newCosts);
    const total = newCosts.reduce((sum, c) => sum + (c.cost || 0), 0);
    onUpdate({ costs: newCosts, cost: total });
  };

  const removeCost = (idx: number) => {
    if (costs.length === 1) return; // Always keep at least one
    const newCosts = costs.filter((_, i) => i !== idx);
    setCosts(newCosts);
    const total = newCosts.reduce((sum, c) => sum + (c.cost || 0), 0);
    onUpdate({ costs: newCosts, cost: total });
  };

  return (
    <Card className="section-card">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Truck className="w-5 h-5 text-secondary" />
          Transport Cost
        </CardTitle>
        <p className="text-muted-foreground">
          Enter a fixed transport cost, or calculate based on distance. You can
          also manually override the total.
        </p>
      </CardHeader>
      <CardContent className="form-section">
        {costs.map((entry, idx) => (
          <div key={idx} className="mb-2 flex items-end gap-2">
            <div className="flex-1">
              <Label htmlFor={`transport-cost-${idx}`} className="py-2">
                Transport Cost {costs.length > 1 ? `#${idx + 1}` : ""}
              </Label>
              <Input
                id={`transport-cost-${idx}`}
                type="number"
                min="0"
                step="0.01"
                value={entry.cost || ""}
                onChange={(e) =>
                  updateCost(idx, parseFloat(e.target.value) || 0)
                }
                placeholder="0.00"
                className="mt-1"
              />
            </div>
            {costs.length > 1 && (
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={() => removeCost(idx)}
                aria-label="Remove transport cost"
              >
                <Trash2 className="w-4 h-4 text-destructive" />
              </Button>
            )}
          </div>
        ))}

        <Button
          type="button"
          variant="outline"
          size="sm"
          className="mt-2 mb-4 flex items-center gap-1"
          onClick={addCost}
        >
          <Plus className="w-4 h-4" /> Add Transport
        </Button>

        {costs.some((c) => c.cost > 0) && (
          <div className="mt-4 p-4 bg-primary/10 rounded-lg">
            <div className="flex flex-col gap-2">
              {costs.map((c, i) =>
                c.cost > 0 ? (
                  <div
                    key={i}
                    className="flex justify-between items-center py-1"
                  >
                    <span className="font-medium">
                      Transport Cost {costs.length > 1 ? `#${i + 1}` : ""}:
                    </span>
                    <span className="text-xl font-bold text-primary">
                      ₹{c.cost.toFixed(2)}
                    </span>
                  </div>
                ) : null
              )}
              <div className="flex justify-between items-center border-t pt-2 mt-2">
                <span className="font-semibold">Total Transport Cost:</span>
                <span className="text-xl font-extrabold text-primary">
                  ₹{costs.reduce((sum, c) => sum + (c.cost || 0), 0).toFixed(2)}
                </span>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default TransportCost;
