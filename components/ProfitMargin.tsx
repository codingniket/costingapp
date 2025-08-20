
import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { DollarSign } from 'lucide-react';

interface ProfitMarginProps {
  data: {
    type: 'percentage' | 'fixed';
    value: number;
    totalProfit: number;
  };
  subtotal: number;
  onUpdate: (data: any) => void;
}

const ProfitMargin = ({ data, subtotal, onUpdate }: ProfitMarginProps) => {
  const [formData, setFormData] = useState(data);

  const updateField = (field: string, value: any) => {
    const newData = { ...formData, [field]: value };
    
    // Calculate total profit
    if (newData.type === 'percentage' && newData.value > 0) {
      newData.totalProfit = (subtotal * newData.value) / 100;
    } else if (newData.type === 'fixed') {
      newData.totalProfit = newData.value;
    } else {
      newData.totalProfit = 0;
    }
    
    setFormData(newData);
    onUpdate(newData);
  };

  return (
    <Card className="section-card">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <DollarSign className="w-5 h-5 text-primary" />
          Profit Settings
        </CardTitle>
        <p className="text-muted-foreground">
          Add a profit margin for your own reference — it's shown in summary but excluded from the final PDF.
        </p>
      </CardHeader>
      <CardContent className="form-section">
        <div className="space-y-4">
          <div>
            <Label className="text-base font-medium mb-3 block">Profit Type</Label>
            <RadioGroup
              value={formData.type}
              onValueChange={(value: 'percentage' | 'fixed') => updateField('type', value)}
              className="flex flex-col space-y-2"
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="percentage" id="percentage" />
                <Label htmlFor="percentage">Percentage</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="fixed" id="fixed" />
                <Label htmlFor="fixed">Fixed Amount</Label>
              </div>
            </RadioGroup>
          </div>

          <div>
            <Label htmlFor="profit-value">
              {formData.type === 'percentage' ? 'Profit Percentage (%)' : 'Fixed Profit Amount (₹)'}
            </Label>
            <Input
              id="profit-value"
              type="number"
              min="0"
              step={formData.type === 'percentage' ? '0.1' : '0.01'}
              value={formData.value || ''}
              onChange={(e) => updateField('value', parseFloat(e.target.value) || 0)}
              placeholder={formData.type === 'percentage' ? 'Enter percentage' : 'Enter amount'}
            />
          </div>
        </div>

        {formData.totalProfit > 0 && (
          <div className="mt-4 p-4 bg-accent/10 rounded-lg">
            <div className="flex justify-between items-center">
              <span className="font-medium">Total Profit:</span>
              <span className="text-xl font-bold text-accent">₹{formData.totalProfit.toFixed(2)}</span>
            </div>
            <div className="text-sm text-muted-foreground mt-1">
              Subtotal: ₹{subtotal.toFixed(2)} + Profit: ₹{formData.totalProfit.toFixed(2)}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default ProfitMargin;
