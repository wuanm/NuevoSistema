import express from 'express';
import { pool } from './config/database.js'; // Importamos el pool de la BD
const app = express();
app.use(express.json());
app.use(express.static('public'));
app.post('/api/login', async (req, res) => {
    const { correo, password } = req.body;
    try {
        // El servidor le pregunta a la base de datos:
        const [filas] = await pool.query('SELECT * FROM usuarios WHERE correo = ? AND password = ?', [correo, password]);
        if (filas.length > 0) {
            // Si encontró al usuario
            res.json({
                success: true,
                mensaje: `Bienvenido ${filas[0].nombre}`
            });
        }
        else {
            // Si no lo encontró
            res.json({
                success: false,
                mensaje: "Credenciales inválidas en la BD"
            });
        }
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ mensaje: "Error conectando a la base de datos" });
    }
});
app.listen(3000, () => console.log("🚀 Servidor en puerto 3000"));
