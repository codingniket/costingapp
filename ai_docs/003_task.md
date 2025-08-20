# Task 003: PDF Export & Data Storage

## Objective

Enable users to download the entire costing sheet as an A4-sized PDF and store all costing data in MongoDB in JSON format. Ensure every detail from the costing sheet is saved and can be mapped to the PDF during download.

---

## Planned Steps

1. **PDF Generation**

   - Integrate a PDF generation library (e.g., jsPDF or react-pdf).
   - Map all costing sheet data to a well-formatted A4 PDF layout.
   - Ensure all sections (client, job title, costing breakdown, etc.) are included except the Profit Settings and styled for print .

2. **Data Storage in MongoDB**

   - On save, store the entire costing sheet as a JSON object in MongoDB.
   - Ensure all relevant fields are captured (client, job title, all cost modules, totals, etc.).
   - Implement a Next.js API route for saving the quotation data.

3. **Download Functionality**

   - Add a "Download PDF" button to the UI.
   - On click, generate and download the PDF using the current state data.

4. **Testing & Validation**
   - Test PDF output for accuracy and formatting.
   - Validate that all data is correctly saved and retrievable from MongoDB.

---

## Deliverables

- PDF export feature with A4 formatting.
- MongoDB integration for saving all costing data as JSON.
- UI button for PDF download.
- Documentation for PDF and data storage logic.
