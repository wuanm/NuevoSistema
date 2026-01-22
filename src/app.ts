import express from 'express';
import { pool } from './config/database.js'; // Importamos el pool de la BD

const app = express();
app.use(express.json());
app.use(express.static('public'));

app.post('/api/login', async (req, res) => {
    const { correo, password } = req.body;
    try {
        const [filas]: any = await pool.query(
            'SELECT * FROM usuarios WHERE correo = ? AND password = ?',
            [correo, password]
        );

        if (filas.length > 0) {
            res.json({ success: true, nombre: filas[0].nombre });
        } else {
            res.json({ success: false, mensaje: "Datos incorrectos" });
        }
    } catch (error) {
        res.status(500).json({ success: false });
    }
});


app.listen(3000, () => console.log("****🚀 Servidor en puerto 3000"));