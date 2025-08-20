
import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Plus, Trash2 } from 'lucide-react';

interface MiscellaneousCostProps {
  data: {
    items: Array<{ description: string; cost: number }>;
    totalCost: number;
  };
  onUpdate: (data: any) => void;
}

const MiscellaneousCost = ({ data, onUpdate }: MiscellaneousCostProps) => {
  const [formData, setFormData] = useState(data);

  const addItem = () => {
    const newItems = [...formData.items, { description: '', cost: 0 }];
    const totalCost = newItems.reduce((sum, item) => sum + item.cost, 0);
    const newData = { items: newItems, totalCost };
    setFormData(newData);
    onUpdate(newData);
  };

  const removeItem = (index: number) => {
    const newItems = formData.items.filter((_, i) => i !== index);
    const totalCost = newItems.reduce((sum, item) => sum + item.cost, 0);
    const newData = { items: newItems, totalCost };
    setFormData(newData);
    onUpdate(newData);
  };

  const updateItem = (index: number, field: string, value: string | number) => {
    const newItems = [...formData.items];
    newItems[index] = { ...newItems[index], [field]: value };
    const totalCost = newItems.reduce((sum, item) => sum + item.cost, 0);
    const newData = { items: newItems, totalCost };
    setFormData(newData);
    onUpdate(newData);
  };

  return (
    <Card className="section-card">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Plus className="w-5 h-5 text-secondary" />
          Additional Costs
        </CardTitle>
        <p className="text-muted-foreground">
          Add any extra costs—like handling charges, design fees, or labeling—as separate line items.
        </p>
      </CardHeader>
      <CardContent className="form-section">
        <div className="space-y-4">
          {formData.items.map((item, index) => (
            <div key={index} className="flex gap-4 items-end">
              <div className="flex-1">
                <Label>Description</Label>
                <Input
                  value={item.description}
                  onChange={(e) => updateItem(index, 'description', e.target.value)}
                  placeholder="e.g., Design fee, Handling charge"
                />
              </div>
              <div className="w-32">
                <Label>Cost</Label>
                <Input
                  type="number"
                  min="0"
                  step="0.01"
                  value={item.cost || ''}
                  onChange={(e) => updateItem(index, 'cost', parseFloat(e.target.value) || 0)}
                  placeholder="0.00"
                />
              </div>
              <Button
                variant="outline"
                size="icon"
                onClick={() => removeItem(index)}
                className="text-destructive hover:text-destructive-foreground hover:bg-destructive"
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
          ))}
        </div>

        <Button
          onClick={addItem}
          variant="outline"
          className="mt-4 w-full"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Item
        </Button>

        {formData.totalCost > 0 && (
          <div className="mt-4 p-4 bg-primary/10 rounded-lg">
            <div className="flex justify-between items-center">
              <span className="font-medium">Total Additional Costs:</span>
              <span className="text-xl font-bold text-primary">${formData.totalCost.toFixed(2)}</span>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default MiscellaneousCost;
