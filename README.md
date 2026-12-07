# Gowtham MERN Portfolio

A responsive React portfolio with an Express/MongoDB contact API.

## Requirements
- Node.js 20+ (18+ should also work)
- MongoDB local server, or MongoDB Atlas connection string

## 1. Configure MongoDB
Open `backend/.env` and set `MONGO_URI`.
The default is:
`mongodb://127.0.0.1:27017/gowtham_portfolio`

## 2. Start the backend
```bash
cd backend
npm install
npm run dev
```
Backend: http://localhost:5000

## 3. Start the frontend (new terminal)
```bash
cd frontend
npm install
npm run dev
```
Frontend: http://localhost:5173

## Customize
- Edit portfolio text and project cards in `frontend/src/App.jsx`.
- Replace GitHub/LinkedIn URLs with your actual profiles.
- Add your own project links and profile photo.
- Frontend API URL is configured in `frontend/.env`.

## Contact API
`POST /api/contact`
JSON body:
```json
{"name":"Your Name","email":"you@example.com","message":"Hello"}
```

This is a learning starter. Before production, add robust email validation, rate limiting,
spam protection, secure admin authentication if adding an admin dashboard, and HTTPS.
