
import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import authRoutes from './routes/authRoutes.js';
import ideaRoutes from './routes/ideaRoutes.js';
import vibeRoutes from "./routes/vibeRoutes.js";
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(path.dirname(fileURLToPath(import.meta.url)), '../public')));

app.use('/api/auth', authRoutes);
app.use('/api/ideas', ideaRoutes);
app.use("/api/vibe", vibeRoutes);

app.get('/', (req, res) => {
    res.sendFile(path.join(path.dirname(fileURLToPath(import.meta.url)), '../public/index.html'));
});

app.get('/profile', (req, res) => {
    res.sendFile(path.join(path.dirname(fileURLToPath(import.meta.url)), '../public/profile.html'));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
