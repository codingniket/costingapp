import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Calculator, Save, FileDown } from "lucide-react";
import { EstimateData } from "@/app/page";
import jsPDF from "jspdf";

interface FinalSummaryProps {
  estimateData: EstimateData;
  totalCost: number;
  subtotalCost: number;
}

const FinalSummary = ({
  estimateData,
  totalCost,
  subtotalCost,
}: FinalSummaryProps) => {
  const handleSaveJob = async () => {
    try {
      // Generate clientId from client name (lowercase, trimmed, replace spaces with underscores)
      const clientName = estimateData.client.name || "";
      const clientId = clientName.trim().toLowerCase().replace(/\s+/g, "_");
      if (!clientId) {
        window.alert("Client name is required to save the quotation.");
        return;
      }
      const payload = {
        clientId,
        breakdown: estimateData,
        total: subtotalCost, // excluding profit
        profit: estimateData.profit.totalProfit || 0,
      };
      const res = await fetch("/api/quotes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const error = await res.json();
        window.alert(
          "Failed to save quotation: " + (error.error || res.status)
        );
        return;
      }
      window.alert("✅ Quotation saved successfully!");
    } catch (err) {
      window.alert("An error occurred while saving the quotation.");
      console.error(err);
    }
  };

  const handleDownloadPDF = () => {
    const doc = new jsPDF({ format: "a4" });
    let y = 20;
    doc.setFontSize(18);
    doc.text("Quotation Sheet", 105, y, { align: "center" });
    y += 12;
    doc.setFontSize(12);
    doc.text("Date: " + new Date().toLocaleDateString(), 15, y);
    y += 10;

    // Client & Job Info
    doc.setFontSize(14);
    doc.text("Client Details", 15, y);
    y += 8;
    doc.setFontSize(12);
    doc.text(`Name: ${estimateData.client.name || "-"}`, 15, y);
    y += 7;
    doc.text(`Job Title: ${estimateData.client.company || "-"}`, 15, y);
    y += 7;
    doc.text(`Email: ${estimateData.client.email || "-"}`, 15, y);
    y += 7;
    doc.text(`Phone: ${estimateData.client.phone || "-"}`, 15, y);
    y += 10;

    // Paper Cost
    doc.setFontSize(14);
    doc.text("Paper Cost", 15, y);
    y += 8;
    doc.setFontSize(12);
    doc.text(`Type: ${estimateData.paper.type || "-"}`, 15, y);
    doc.text(`Size: ${estimateData.paper.size || "-"}`, 70, y);
    doc.text(`GSM: ${estimateData.paper.gsm || "-"}`, 120, y);
    y += 7;
    doc.text(`Copies: ${estimateData.paper.copies || 0}`, 15, y);
    doc.setFont("helvetica", "bold");
    doc.text(`Total: ${estimateData.paper.totalCost.toFixed(2)}`, 180, y, {
      align: "right",
    });
    doc.setFont("helvetica", "normal");
    y += 10;

    // Printing Cost
    doc.setFontSize(14);
    doc.text("Printing Cost", 15, y);
    y += 8;
    doc.setFontSize(12);
    doc.text(`Sides: ${estimateData.printing.sides}`, 15, y);
    doc.text(`Color: ${estimateData.printing.color}`, 70, y);
    doc.text(
      `Plate Cost: ${estimateData.printing.plateCost.toFixed(2)}`,
      120,
      y
    );
    y += 7;
    doc.setFont("helvetica", "bold");
    doc.text(`Total: ${estimateData.printing.totalCost.toFixed(2)}`, 180, y, {
      align: "right",
    });
    doc.setFont("helvetica", "normal");
    y += 10;

    // Binding Cost
    doc.setFontSize(14);
    doc.text("Binding Cost", 15, y);
    y += 8;
    doc.setFontSize(12);
    doc.text(`Type: ${estimateData.binding.type}`, 15, y);
    doc.text(`Rate: ${estimateData.binding.rate.toFixed(2)}`, 70, y);
    doc.setFont("helvetica", "bold");
    doc.text(`Total: ${estimateData.binding.totalCost.toFixed(2)}`, 180, y, {
      align: "right",
    });
    doc.setFont("helvetica", "normal");
    y += 10;

    // Finishing Options
    doc.setFontSize(14);
    doc.text("Finishing Options", 15, y);
    y += 8;
    doc.setFontSize(12);
    (["lamination", "uv", "foil"] as const).forEach((opt) => {
      const option = estimateData.finishing[opt];
      if (option.enabled) {
        doc.text(
          `${opt.charAt(0).toUpperCase() + opt.slice(1)}: Qty ${
            option.quantity
          }, Rate ${option.rate}, Total ${(
            option.quantity * option.rate
          ).toFixed(2)}`,
          15,
          y
        );
        y += 7;
      }
    });
    doc.setFont("helvetica", "bold");
    doc.text(
      `Total: ${estimateData.finishing.totalCost.toFixed(2)}`,
      180,
      y - 7,
      { align: "right" }
    );
    doc.setFont("helvetica", "normal");
    y += 3;

    // Transport Cost
    doc.setFontSize(14);
    doc.text("Transport Cost", 15, y);
    y += 8;
    doc.setFontSize(12);
    doc.setFont("helvetica", "bold");
    doc.text(`Cost: ${estimateData.transport.cost.toFixed(2)}`, 180, y, {
      align: "right",
    });
    doc.setFont("helvetica", "normal");
    y += 10;

    // Miscellaneous Cost
    doc.setFontSize(14);
    doc.text("Miscellaneous Cost", 15, y);
    y += 8;
    doc.setFontSize(12);
    if (estimateData.miscellaneous.items.length > 0) {
      estimateData.miscellaneous.items.forEach((item) => {
        doc.text(`${item.description}: ${item.cost.toFixed(2)}`, 15, y);
        y += 7;
      });
    } else {
      doc.text("None", 15, y);
      y += 7;
    }
    doc.setFont("helvetica", "bold");
    doc.text(
      `Total: ${estimateData.miscellaneous.totalCost.toFixed(2)}`,
      180,
      y - 7,
      { align: "right" }
    );
    doc.setFont("helvetica", "normal");
    y += 10;

    // Grand Total (excluding profit)
    doc.setFontSize(16);
    doc.setFont("helvetica", "bold");
    doc.text(
      `INR Grand Total: ${(
        estimateData.paper.totalCost +
        estimateData.printing.totalCost +
        estimateData.binding.totalCost +
        estimateData.finishing.totalCost +
        estimateData.transport.cost +
        estimateData.miscellaneous.totalCost
      ).toFixed(2)}`,
      15,
      y
    );
    doc.setFont("helvetica", "normal");

    doc.save("quotation.pdf");
  };

  return (
    <Card className="section-card">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Calculator className="w-5 h-5 text-primary" />
          Job Summary & Quote
        </CardTitle>
        <p className="text-muted-foreground">
          Review the full cost breakdown with client info and totals. Save the
          job and download a PDF quote.
        </p>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Client Information */}
        <div>
          <h3 className="font-semibold mb-2">Client Details</h3>
          <div className="text-sm text-muted-foreground space-y-1">
            <p>
              {estimateData.client.name}{" "}
              {estimateData.client.company &&
                `(${estimateData.client.company})`}
            </p>
            <p>{estimateData.client.email}</p>
            <p>{estimateData.client.phone}</p>
          </div>
        </div>

        <Separator />

        {/* Cost Breakdown */}
        <div className="space-y-3">
          <h3 className="font-semibold">Cost Breakdown</h3>

          {estimateData.paper.totalCost > 0 && (
            <div className="flex justify-between">
              <span>
                Paper Cost ({estimateData.paper.copies} copies,{" "}
                {estimateData.paper.gsm} GSM)
              </span>
              <span>₹{estimateData.paper.totalCost.toFixed(2)}</span>
            </div>
          )}

          {estimateData.printing.totalCost > 0 && (
            <div className="flex justify-between">
              <span>
                Printing Cost ({estimateData.printing.sides},{" "}
                {estimateData.printing.color})
              </span>
              <span>₹{estimateData.printing.totalCost.toFixed(2)}</span>
            </div>
          )}

          {estimateData.binding.totalCost > 0 && (
            <div className="flex justify-between">
              <span>Binding Cost ({estimateData.binding.type})</span>
              <span>₹{estimateData.binding.totalCost.toFixed(2)}</span>
            </div>
          )}

          {estimateData.finishing.totalCost > 0 && (
            <div className="flex justify-between">
              <span>Finishing Options</span>
              <span>₹{estimateData.finishing.totalCost.toFixed(2)}</span>
            </div>
          )}

          {estimateData.transport.cost > 0 && (
            <div className="flex justify-between">
              <span>Transport Cost</span>
              <span>₹{estimateData.transport.cost.toFixed(2)}</span>
            </div>
          )}

          {estimateData.miscellaneous.totalCost > 0 && (
            <div className="flex justify-between">
              <span>Additional Costs</span>
              <span>₹{estimateData.miscellaneous.totalCost.toFixed(2)}</span>
            </div>
          )}
        </div>

        <Separator />

        <div className="space-y-2">
          <div className="flex justify-between items-center text-lg font-medium">
            <span>Subtotal:</span>
            <span>₹{subtotalCost.toFixed(2)}</span>
          </div>

          {estimateData.profit.totalProfit > 0 && (
            <div className="flex justify-between items-center text-sm text-muted-foreground">
              <span>Profit Margin (Internal):</span>
              <span>₹{estimateData.profit.totalProfit.toFixed(2)}</span>
            </div>
          )}

          <div className="flex justify-between items-center text-xl font-bold border-t pt-2">
            <span>Total with Profit:</span>
            <span className="text-primary">₹{totalCost.toFixed(2)}</span>
          </div>
        </div>

        <div className="bg-accent/10 p-4 rounded-lg text-sm">
          <strong>Note:</strong> Profit margin is for internal reference only
          and will not be included in the client PDF.
        </div>

        <div className="flex gap-4 pt-4">
          <Button onClick={handleSaveJob} variant="outline" className="flex-1">
            <Save className="w-4 h-4 mr-2" />
            Save Quotation
          </Button>
          <Button onClick={handleDownloadPDF} className="btn-primary flex-1">
            <FileDown className="w-4 h-4 mr-2" />
            Download PDF Quote
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default FinalSummary;
