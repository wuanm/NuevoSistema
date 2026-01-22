import express from 'express';
import authRoutes from './routes/auth.routes.js'; // Importamos el módulo
import{ adminRouter } from './routes/admin.routes.js';

const app = express();

// Middlewares
app.use(express.json());
app.use(express.static('public'));

// --- CONEXIÓN DE RUTAS ---
// Todas las rutas dentro de authRoutes empezarán con /api
app.use('/api', authRoutes); 

app.use('/api', adminRouter);

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`🚀 Servidor modularizado corriendo en http://localhost:${PORT}`);
});