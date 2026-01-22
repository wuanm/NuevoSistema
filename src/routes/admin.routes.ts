import { Router } from 'express';
import { pool } from '../config/database.js';

export const adminRouter = Router();

// 1. Obtener carreras (Este es el Array(9) que sí te funciona)
adminRouter.get('/carreras', async (req, res) => {
    try {
        const [filas] = await pool.query('SELECT id, nombre FROM carreras');
        res.json(filas);
    } catch (error) {
        res.status(500).json([]);
    }
});

// 2. Obtener usuarios (CORREGIDA: Solo una vez y sin la tabla roles)
adminRouter.get('/usuarios-lista', async (req, res) => {
    try {
        const [filas] = await pool.query(`
            SELECT u.nombre, u.correo, u.rol_id, IFNULL(c.nombre, 'Sin Carrera') as carrera
            FROM usuarios u
            LEFT JOIN carreras c ON u.carrera_id = c.id
        `);
        
        // Enviamos el array directamente para que no salga "success: false"
        res.json(filas); 
    } catch (error: any) {
        console.error("Error SQL:", error.message);
        res.json([]); // Si falla, mandamos lista vacía
    }
});

// 3. Crear usuario
adminRouter.post('/usuarios', async (req, res) => {
    const { nombre, correo, password, rol_id, carrera_id } = req.body;
    try {
        await pool.query(
            'INSERT INTO usuarios (nombre, correo, password, rol_id, carrera_id) VALUES (?, ?, ?, ?, ?)',
            [nombre, correo, password, rol_id, carrera_id]
        );
        res.json({ success: true, mensaje: "Usuario guardado" });
    } catch (error) {
        res.status(500).json({ success: false, mensaje: "Error al guardar" });
    }
});