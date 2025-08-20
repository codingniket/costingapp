# Task 004: Quotation Management & Retrieval

## Objective

Allow users to save quotations, view a list of saved quotations, and download any saved quotation as a PDF. Add a "Save Quotation" button in the sidebar and implement a route for managing saved quotations.

---

## Planned Steps

1. **Sidebar Button**

   - Add a "Save Quotation" button below "PrintQuote Pro" in the left sidebar.
   - Use Next.js Link to navigate to the "Save Quotation" route.

2. **Save Quotation Route**

   - Create a new page/route for saved quotations.
   - Display a list of saved quotations with company and job title.
   - Add a "Show" button for each entry.

3. **Fetch & Download**

   - On "Show" button click, fetch the full quotation data from MongoDB.
   - Generate and download the PDF for the selected quotation.

4. **Testing & Validation**
   - Test navigation, data fetching, and PDF download for saved quotations.

---

## Deliverables

- Sidebar "Save Quotation" button with navigation.
- Saved quotations page with list and "Show"/download functionality.
- Integration with MongoDB for fetching and displaying saved data.
- Documentation for quotation management features.
