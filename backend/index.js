import express from 'express';
import cors from 'cors';

const app = express();
const PORT = process.env.PORT || 5000;

// --- Middleware ---
app.use(cors({
    origin:[
      "http://localhost:5173",
      "http://localhost:5174",
      "http://localhost:3000",
      "http://localhost"
    ],
}));
app.use(express.json());

// --- Routes ---
app.get('/', (req, res) => {
  res.json({ message: 'API is active' });
});
app.get('/api/msg', (req, res) => {
  // console.log(req);
  res.json({ msg: 'Hello Chidanand' });
});

// --- Server ---
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on port ${PORT}`);
});