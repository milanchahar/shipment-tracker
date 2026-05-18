# Shipment Tracker

A B2B Shipment Tracking mini-app built with Node.js, Express, React, Vite, and TailwindCSS.

## Project Structure
- `backend/`: Node.js Express API using an in-memory data store.
- `frontend/`: React application using Vite and TailwindCSS for a premium UI.

## How to Run

### Backend
1. Open a terminal and navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the server:
   ```bash
   npm start
   ```
   The backend will run on `http://localhost:3001`.

### Frontend
1. Open a new terminal and navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
   The frontend will run on `http://localhost:5173`.

## Next Steps (With More Time)
1. **Database Integration**: Swap the in-memory array for a MongoDB connection using Mongoose.
2. **Authentication**: Add a login screen and protect the API with JWT tokens.
3. **Advanced Filtering & Pagination**: Add pagination to the shipments list and more granular filtering options (e.g., date range).
4. **Validation**: Implement robust form validation using a library like Zod or Yup.
5. **Toast Notifications**: Add toast notifications for successful creates and status updates.

## AI Usage Note
I used the Antigravity Agent (Gemini 3.1 Pro) to scaffold the entire project rapidly. The AI handled the generation of the React components, Tailwind styling, and the Express backend setup, which drastically reduced boilerplate time. It excelled at creating a cohesive, premium dark-mode UI with proper Tailwind utilities. There were some minor hiccups with executing automated CLI commands that required interaction (like `npx create-vite`), but I quickly verified and bypassed this by manually writing the necessary configuration files and code directly using the agent's file system tools.
