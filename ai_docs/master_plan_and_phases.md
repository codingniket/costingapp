# 1. Objective

To build a web-based costing tool that simplifies and speeds up the printing quotation process, accurately calculating costs for each component — paper, print, binding, lamination, transport, and others — while also factoring in profit margins. The app is tailored for practical business use.

# 2. Functional Requirements

## 2.1 Client Details

- Input: Client name, company, contact number, email
- Stored in MongoDB
- Reused in job quotations

## 2.2 Paper Costing

- Full Sheet Size:
  - Options: 25x36, 23x36, 20x30, etc.
  - Automatically selected based on job size
- Job Size: A4, A5, or custom WxH
- Wastage %: Mandatory
- Paper Rate Input: ₹ per kg
- Calculation Logic:
  - X = ((Full_Sheet_Size × GSM × Paper_Price)/3100)/500
  - Cost per unit = X / (number of jobs per full sheet)
- Smart Layout Engine:
  - Automatically detects best orientation (portrait/landscape)
  - Determines how many job-size units fit on one full sheet

## 2.3 Printing Cost

- Color Type Options:
  - Single Color
  - Four Color Offset
- Inputs:
  - Price per plate
  - Number of plates
  - Total = price × plates

## 2.4 Binding Cost

- Type: Spiral / Perfect / Stitching
- Rate: ₹ per copy

## 2.5 Lamination / UV / Foil (Optional Add-ons)

- Each has a Yes/No toggle
- If Yes:
  - Prompt user to input:
    - Quantity
    - Rate per unit
  - Add to total cost

## 2.6 Transport Cost

- Input fixed rate or rate per km
- Manual ₹ override allowed

## 2.7 Miscellaneous Cost

- Add multiple custom cost entries
  - Input: name + cost (₹)

## 2.8 Profit Margin

- Options:
  - 10%
  - 20%
  - Custom (user input)
- Note: Profit is added to the total for display only, excluded from final PDF.

## 2.9 Final Summary

- Displays:
  - Client info
  - Section-wise cost breakdown
  - Final cost (with profit)
- Export:
  - PDF quotation (excludes profit)
- Storage:
  - Saved in MongoDB with timestamp

# Printing Cost Estimator – Master Plan & Phase Execution

## 1. Project Overview

A web-based tool to streamline and automate the printing quotation process, with detailed cost breakdowns, profit margin calculations, and PDF export. Built with Next.js (frontend & backend), Tailwind CSS, and MongoDB.

---

## 2. High-Level Master Plan

### A. Initial Setup

- [x] Tailwind CSS and Next.js already installed
- [ ] Install and configure dependencies (shadcn/ui, MongoDB client, **mongoose**)
- [ ] Set up environment variables for MongoDB connection (**.env file with `MONGO_URI`**)

### B. Frontend Migration (from Vite React)

- [ ] **Implement the same styles and design from `paper-to-pdf-calc` in the Next.js codebase by referencing the code in `paper-to-pdf-calc` (no need to move or change all code directly)**
- [ ] Review the design and styles in `paper-to-pdf-calc/src/pages/Index.tsx`, then implement a new `app/page.tsx` in Next.js that matches the same design and style (no need to migrate or copy code directly).
- [ ] Refactor routing and state management for Next.js (Context API or hooks)
- [ ] Integrate Tailwind CSS and ensure all styles are preserved

### C. Backend/API Development

- [ ] Design API routes in Next.js (`/api/quotes`, `/api/clients`, etc.)
- [ ] Implement endpoints for:
  - Creating and saving quotations
  - Fetching client details
  - Fetching/saving job history
- [ ] Connect API routes to MongoDB (**using mongoose**)
- [ ] Add input validation (zod or similar)

### D. Database Schema

- [ ] Design MongoDB collections:
  - `clients`: { name, company, contact, email, ... }
  - `quotes`: { clientId, breakdown, total, profit, createdAt, ... }
- [ ] Implement models/helpers for DB operations (**using mongoose**)

### E. PDF Export

- [ ] Integrate jsPDF or react-pdf for generating quotations
- [ ] Ensure profit margin is excluded from client PDF
- [ ] Add download and preview functionality

### F. Final Touches

- [ ] Responsive UI polish
- [ ] Error handling and user feedback (toasts, modals)
- [ ] Testing (unit, integration, manual)
- [ ] Documentation (README, usage guide)

---

## 3. Step-by-Step Phase Execution

### **Phase 1: Project Bootstrap & Environment**

1. **(Done)** Create a new Next.js app with TypeScript and Tailwind CSS.
2. Set up shadcn/ui and configure Tailwind.
3. Add environment variable support for MongoDB (**.env with `MONGO_URI`**).
4. Initialize git and basic README.

### **Phase 2: Frontend Migration**

1. **Reference the code in `paper-to-pdf-calc/src/components` and implement the same styles and design in the Next.js `components/` directory. No need to move or change all code directly.**
2. Migrate `Index.tsx` to `app/page.tsx` (or a suitable route).
3. Update imports and resolve path aliases.
4. Refactor any Vite-specific code (e.g., routing, entry points) to Next.js conventions.
5. Test the UI for feature parity.

### **Phase 3: State Management & UI Integration**

1. Implement React Context or hooks for global state (estimate data, navigation, etc.).
2. Ensure all forms and sections update the central state.
3. Integrate navigation sidebar and section scrolling.
4. Polish UI and ensure responsiveness.

### **Phase 4: Backend/API & Database**

1. Set up MongoDB connection utility in `lib/` (**using mongoose**).
2. Create Next.js API routes for saving/fetching clients and quotes.
3. Implement input validation and error handling.
4. Test API endpoints with sample data.

### **Phase 5: PDF Export**

1. Integrate jsPDF or react-pdf for PDF generation.
2. Implement export logic in the Final Summary component.
3. Ensure profit margin is excluded from the PDF.
4. Add download and preview options.

### **Phase 6: Finalization & Testing**

1. Add toasts, modals, and user feedback for all actions.
2. Test all flows: create, save, export, and retrieve quotes.
3. Write documentation for setup, usage, and deployment.
4. Review and polish for production readiness.

---

## 4. Migration Notes

- Most UI code can be reused with minor changes (import paths, hooks).
- Routing and entry points must be adapted to Next.js app directory.
- API logic moves from frontend to Next.js API routes.
- MongoDB logic should be centralized in `lib/` for reuse (**using mongoose**).
- PDF export logic should be modular for easy updates.

---

## 5. Deliverables Checklist

- [x] Next.js app with Tailwind CSS and shadcn/ui
- [ ] All costing modules (paper, print, binding, finishing, transport, misc, profit)
- [ ] MongoDB integration for clients and quotes (**using mongoose**)
- [ ] PDF export (profit excluded)
- [ ] Responsive, production-ready UI
- [ ] Documentation and usage guide

---

_This plan ensures a smooth migration from Vite to Next.js and a robust, scalable implementation for the Printing Cost Estimator._
