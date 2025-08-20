import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { User } from "lucide-react";

interface ClientDetailsProps {
  data: {
    name: string;
    company: string;
    email: string;
    phone: string;
  };
  onUpdate: (data: any) => void;
}

const ClientDetails = ({ data, onUpdate }: ClientDetailsProps) => {
  const [formData, setFormData] = useState(data);

  const updateField = (field: string, value: string) => {
    const newData = { ...formData, [field]: value };
    setFormData(newData);
    onUpdate(newData);
  };

  return (
    <Card className="section-card">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <User className="w-5 h-5 text-primary" />
          Client Information
        </CardTitle>
        <p className="text-muted-foreground">
          Enter basic client info for this job — it'll be saved for future
          reuse.
        </p>
      </CardHeader>
      <CardContent className="form-section">
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="client-name" className="py-2">
              Client Name
            </Label>
            <Input
              id="client-name"
              value={formData.name}
              onChange={(e) => updateField("name", e.target.value)}
              placeholder="Enter client name"
            />
          </div>

          <div>
            <Label htmlFor="job-title" className="py-2">
              Job Title
            </Label>
            <Input
              id="job-title"
              value={formData.company}
              onChange={(e) => updateField("company", e.target.value)}
              placeholder="Enter job title"
            />
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="email" className="py-2">
              Email Address
            </Label>
            <Input
              id="email"
              type="email"
              value={formData.email}
              onChange={(e) => updateField("email", e.target.value)}
              placeholder="client@example.com"
            />
          </div>

          <div>
            <Label htmlFor="phone" className="py-2">
              Phone Number
            </Label>
            <Input
              id="phone"
              type="tel"
              value={formData.phone}
              onChange={(e) => updateField("phone", e.target.value)}
              placeholder="+1 (555) 123-4567"
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default ClientDetails;
