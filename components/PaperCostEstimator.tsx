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
import { FileText, WatchIcon } from "lucide-react";

interface PaperCostEstimatorProps {
  data: {
    type: string;
    size: string;
    copies: number;
    pages: number;
    gsm: number;
    ratePerKg: number;
    customWidth?: number;
    customHeight?: number;
    customUnit?: string;
    totalCost: number;
    bestSheet?: string;
    jobsPerSheet?: number;
    orientation?: string;
    selectedSheet?: string;
    usedSheet?: string;
  };
  onUpdate: (data: any) => void;
}

const paperTypes = [
  { value: "bond", label: "Bond Paper" },
  { value: "art", label: "Art Paper" },
  { value: "cardstock", label: "Cardstock" },
  { value: "photo", label: "Photo Paper" },
];

const paperSizes = [
  {
    value: "a4",
    label: "A4 (210 × 297mm)",
    dimensions: { width: 216, height: 303 },
  },
  {
    value: "a3",
    label: "A3 (297 × 420mm)",
    dimensions: { width: 297, height: 420 },
  },
  {
    value: "letter",
    label: "Letter (216 × 279mm)",
    dimensions: { width: 216, height: 279 },
  },
  {
    value: "legal",
    label: "Legal (216 × 356mm)",
    dimensions: { width: 216, height: 356 },
  },
  { value: "custom", label: "Custom (WxH mm)", dimensions: null },
];

const fullSheetSizes = [
  { label: "25x36", width: 635, height: 914 },
  { label: "23x36", width: 584, height: 914 },
  { label: "20x30", width: 508, height: 762 },
];

function getBestSheet(jobW: number, jobH: number) {
  let best = null;
  let maxJobs = 0;
  let bestOrientation = "portrait";
  for (const sheet of fullSheetSizes) {
    // Portrait orientation
    const jobsPortrait = Math.floor(
      Math.floor(sheet.width / jobW) * Math.floor(sheet.height / jobH)
    );

    // Landscape orientation
    const jobsLandscape = Math.floor(
      Math.floor(sheet.width / jobH) * Math.floor(sheet.height / jobW)
    );
    if (jobsPortrait > maxJobs) {
      maxJobs = jobsPortrait;
      best = sheet;
      bestOrientation = "portrait";
    }
    if (jobsLandscape > maxJobs) {
      maxJobs = jobsLandscape;
      best = sheet;
      bestOrientation = "landscape";
    }
  }
  return best && maxJobs > 0
    ? { ...best, jobsPerSheet: maxJobs, orientation: bestOrientation }
    : null;
}

const PaperCostEstimator = ({ data, onUpdate }: PaperCostEstimatorProps) => {
  const [formData, setFormData] = useState({
    ...data,
    ratePerKg: data.ratePerKg || 0,
    customWidth: typeof data.customWidth === "number" ? data.customWidth : 0,
    customHeight: typeof data.customHeight === "number" ? data.customHeight : 0,
    customUnit: data.customUnit || "mm",
    selectedSheet: data.selectedSheet || "",
    pages: data.pages || 1,
  });

  const convertToMM = (value: number, unit: string) => {
    if (unit === "mm") return value;
    if (unit === "cm") return value * 10;
    if (unit === "inches") return value * 25.4;
    return value;
  };

  const mmToInches = (mm: number) => mm / 25.4;

  // Helper to convert mm to any unit
  const mmToUnit = (mm: number, unit: string) => {
    if (unit === "mm") return mm;
    if (unit === "cm") return mm / 10;
    if (unit === "inches") return mm / 25.4;
    return mm;
  };

  // Handler for custom unit change
  const handleCustomUnitChange = (newUnit: string) => {
    // Convert current width/height to mm first
    const widthInMM = convertToMM(formData.customWidth, formData.customUnit);
    const heightInMM = convertToMM(formData.customHeight, formData.customUnit);
    // Convert mm to new unit
    const newWidth = parseFloat(mmToUnit(widthInMM, newUnit).toFixed(3));
    const newHeight = parseFloat(mmToUnit(heightInMM, newUnit).toFixed(3));
    // Update state
    const newData = {
      ...formData,
      customUnit: newUnit,
      customWidth: newWidth,
      customHeight: newHeight,
    };
    setFormData(newData);
    calculateCost(newData);
  };

  const updateField = (field: string, value: any) => {
    const newData = { ...formData, [field]: value };
    setFormData(newData);
    calculateCost(newData);
  };

  const calculateCost = (currentData: any) => {
    const paperSize = paperSizes.find((s) => s.value === currentData.size);
    let jobW = 0,
      jobH = 0;
    if (currentData.size === "custom") {
      jobW =
        typeof currentData.customWidth === "number"
          ? convertToMM(currentData.customWidth, currentData.customUnit)
          : 0;
      jobH =
        typeof currentData.customHeight === "number"
          ? convertToMM(currentData.customHeight, currentData.customUnit)
          : 0;
    } else if (paperSize && paperSize.dimensions) {
      jobW = paperSize.dimensions.width;
      jobH = paperSize.dimensions.height;
    }
    jobW = jobW > 0 ? jobW + 6 : 0;
    jobH = jobH > 0 ? jobH + 6 : 0;
    if (
      !jobW ||
      !jobH ||
      !currentData.copies ||
      !currentData.gsm ||
      !currentData.ratePerKg ||
      !currentData.pages
    )
      return;
    const bestSheet = getBestSheet(jobW, jobH);
    let usedSheet = bestSheet;
    if (currentData.selectedSheet) {
      const manualSheet = fullSheetSizes.find(
        (s) => s.label === currentData.selectedSheet
      );
      if (manualSheet) {
        const jobsPortrait = Math.floor(
          Math.floor(manualSheet.width / jobW) *
            Math.floor(manualSheet.height / jobH)
        );
        const jobsLandscape = Math.floor(
          Math.floor(manualSheet.width / jobH) *
            Math.floor(manualSheet.height / jobW)
        );
        let jobsPerSheet = jobsPortrait;
        let orientation = "portrait";
        if (jobsLandscape > jobsPortrait) {
          jobsPerSheet = jobsLandscape;
          orientation = "landscape";
        }
        usedSheet = { ...manualSheet, jobsPerSheet, orientation };
      }
    }
    if (!usedSheet || usedSheet.jobsPerSheet === 0) return;
    const sheetWidthIn = mmToInches(usedSheet.width);
    const sheetHeightIn = mmToInches(usedSheet.height);
    const jobWIn = mmToInches(jobW);
    const jobHIn = mmToInches(jobH);
    const sheetAreaIn = sheetWidthIn * sheetHeightIn;
    // let X =(sheetAreaIn * currentData.gsm * currentData.ratePerKg) / 3100 / 500;
    let X = (sheetAreaIn * currentData.gsm * currentData.ratePerKg) / 775000;
    X = X / (2 * usedSheet.jobsPerSheet);
    X = X * currentData.copies * currentData.pages;
    const wastage = X * 0.05;
    const totalCost = X + wastage;
    const updatedData = {
      ...currentData,
      totalCost,
      bestSheet: bestSheet ? bestSheet.label : "",
      jobsPerSheet: usedSheet.jobsPerSheet,
      orientation: usedSheet.orientation,
      usedSheet: usedSheet.label,
    };
    setFormData(updatedData);
    onUpdate(updatedData);
  };

  useEffect(() => {
    if (
      formData.size &&
      formData.copies > 0 &&
      formData.gsm > 0 &&
      formData.ratePerKg > 0 &&
      formData.pages > 0 &&
      (formData.size !== "custom" ||
        (formData.customWidth > 0 && formData.customHeight > 0))
    ) {
      calculateCost(formData);
    }
  }, []);

  return (
    <Card className="section-card">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <FileText className="w-5 h-5 text-primary" />
          Paper & Layout Optimization
        </CardTitle>
        <p className="text-muted-foreground">
          Enter your job size, GSM, and paper rate. The smart layout engine will
          auto-select the best full sheet, calculate cost per unit, and factor
          in wastage automatically.
        </p>
      </CardHeader>
      <CardContent className="form-section">
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="paper-type">Paper Type</Label>
            <Select
              value={formData.type}
              onValueChange={(value) => updateField("type", value)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select paper type" />
              </SelectTrigger>
              <SelectContent>
                {paperTypes.map((type) => (
                  <SelectItem key={type.value} value={type.value}>
                    {type.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="job-size">Job Size</Label>
            <Select
              value={formData.size}
              onValueChange={(value) => updateField("size", value)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select job size" />
              </SelectTrigger>
              <SelectContent>
                {paperSizes.map((size) => (
                  <SelectItem key={size.value} value={size.value}>
                    {size.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {formData.size === "custom" && (
              <div className="flex gap-2 mt-2 items-end">
                <Input
                  type="number"
                  min="1"
                  placeholder="Width"
                  value={formData.customWidth ?? 0}
                  onChange={(e) =>
                    updateField("customWidth", parseFloat(e.target.value) || 0)
                  }
                />
                <Input
                  type="number"
                  min="1"
                  placeholder="Height"
                  value={formData.customHeight ?? 0}
                  onChange={(e) =>
                    updateField("customHeight", parseFloat(e.target.value) || 0)
                  }
                />
                <select
                  className="border rounded px-2 py-1 text-sm"
                  value={formData.customUnit}
                  onChange={(e) => handleCustomUnitChange(e.target.value)}
                >
                  <option value="mm">mm</option>
                  <option value="cm">cm</option>
                  <option value="inches">inches</option>
                </select>
              </div>
            )}
          </div>
        </div>
        <div className="grid md:grid-cols-2 gap-4 mt-4">
          <div>
            <Label htmlFor="full-sheet">Paper Size</Label>
            <Select
              value={formData.selectedSheet || formData.bestSheet || ""}
              onValueChange={(value) => updateField("selectedSheet", value)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select paper size" />
              </SelectTrigger>
              <SelectContent>
                {fullSheetSizes.map((sheet) => (
                  <SelectItem key={sheet.label} value={sheet.label}>
                    {sheet.label} ({sheet.width}x{sheet.height} mm)
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <div className="text-xs text-muted-foreground mt-1">
              Default is best fit for your job size.
            </div>
          </div>
        </div>
        <div className="grid md:grid-cols-4 gap-4 mt-4">
          <div>
            <Label htmlFor="gsm">GSM</Label>
            <Input
              id="gsm"
              type="number"
              min="60"
              max="400"
              value={formData.gsm || ""}
              onChange={(e) =>
                updateField("gsm", parseInt(e.target.value) || 0)
              }
              placeholder="Enter GSM"
            />
          </div>
          <div>
            <Label htmlFor="rate">Paper Rate (₹/kg)</Label>
            <Input
              id="rate"
              type="number"
              min="1"
              value={formData.ratePerKg || ""}
              onChange={(e) =>
                updateField("ratePerKg", parseFloat(e.target.value) || 0)
              }
              placeholder="Enter rate per kg"
            />
          </div>
          <div>
            <Label htmlFor="pages">Number of Pages</Label>
            <Input
              id="pages"
              type="number"
              min="1"
              value={formData.pages || ""}
              onChange={(e) =>
                updateField("pages", parseInt(e.target.value) || 0)
              }
              placeholder="Enter number of pages"
            />
          </div>
        </div>
        <div className="grid md:grid-cols-2 gap-4 mt-4">
          <div>
            <Label htmlFor="copies">Number of Copies</Label>
            <Input
              id="copies"
              type="number"
              min="1"
              value={formData.copies || ""}
              onChange={(e) =>
                updateField("copies", parseInt(e.target.value) || 0)
              }
              placeholder="Enter number of copies"
            />
          </div>
        </div>
        {formData.usedSheet && (
          <div className="mt-4 p-3 bg-muted rounded-lg">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
              <span className="font-medium">Paper Size Used in Formula:</span>
              <span className="font-bold">
                {formData.usedSheet} ({formData.orientation},{" "}
                {formData.jobsPerSheet} jobs/sheet)
              </span>
            </div>
          </div>
        )}
        {formData.totalCost > 0 && (
          <div className="mt-4 p-4 bg-primary/10 rounded-lg">
            <div className="flex justify-between items-center">
              <span className="font-medium">Total Paper Cost:</span>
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

export default PaperCostEstimator;
