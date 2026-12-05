// Express = server banane ka framework
import express from 'express';

// CORS = frontend (alag port) ko backend se baat karne ki permission
import cors from 'cors';

// Naya Express app banao, saari routes isi pe judengi
const app = express();

// Frontend ko allow karo, iske bina CORS error aayega
app.use(cors());

// Frontend se aayi JSON body ko padh ke req.body mein rakho
// iske bina req.body undefined hoga
app.use(express.json());

// Test route: server chal raha hai ya nahi
// req = aayi hui request, res = hamara jawab
app.get('/api/health', (req, res) => {
  // JSON jawab bhejo
  res.json({ status: 'ok' });
});

// app ko export karo, taaki server.js ise use kar sake
export default app;