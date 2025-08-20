# Task 002: Backend/API & Database Integration (MongoDB with Mongoose)

## Objective

Set up the backend infrastructure for the Printing Cost Estimator in the Next.js app. This includes connecting to MongoDB using Mongoose, designing database schemas, and implementing API routes for saving and retrieving client and quote data.

---

## Planned Steps

### 1. **Install & Configure Dependencies**

- Install `mongoose` and any required types.
- Set up environment variables for MongoDB connection (`.env` with `MONGO_URI`).
- Create a MongoDB connection utility in `lib/`.

### 2. **Database Schema Design**

- Design and implement Mongoose models for:
  - `Client`: `{ name, company, contact, email, ... }`
  - `Quote`: `{ clientId, breakdown, total, profit, createdAt, ... }`
- Place models in a suitable directory (e.g., `lib/models/`).

### 3. **API Route Implementation**

- Create Next.js API routes for:
  - Creating and saving a new quote (`/api/quotes`)
  - Fetching all quotes for a client (`/api/quotes?clientId=...`)
  - Creating and saving a new client (`/api/clients`)
  - Fetching client details (`/api/clients?email=...` or similar)
- Implement input validation (using `zod` or similar).

### 4. **Testing & Error Handling**

- Test API endpoints with sample data (using Postman or similar).
- Add error handling and return appropriate status codes/messages.

### 5. **Documentation**

- Document API endpoints and expected request/response formats.
- Update README with backend setup instructions.

---

## Deliverables

- MongoDB connection utility and environment variable setup.
- Mongoose models for `Client` and `Quote`.
- Next.js API routes for creating and fetching clients/quotes.
- Input validation and error handling in API routes.
- Documentation for API usage and backend setup.

---

## Notes

- Ensure all sensitive data (e.g., `MONGO_URI`) is stored in environment variables and not committed to version control.
- Structure code for easy extension (e.g., adding authentication in future tasks).
- Focus on backend logic; frontend integration will be handled in a later task.
