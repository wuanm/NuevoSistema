import { Router } from 'express';
import { pool } from '../config/database.js';

export const adminRouter = Router();

// --- RUTA 1: OBTENER CARRERAS ---
adminRouter.get('/carreras', async (req, res) => {
    try {
        const [filas] = await pool.query('SELECT id, nombre FROM carreras');
        res.json(filas);
    } catch (error) {
        res.status(500).json([]);
    }
});

// --- RUTA 2: CREAR CARRERA ---
adminRouter.post('/carreras', async (req, res) => {
    const { nombre } = req.body;
    try {
        await pool.query('INSERT INTO carreras (nombre) VALUES (?)', [nombre]);
        res.json({ success: true, mensaje: "Carrera creada con éxito" });
    } catch (error) {
        res.status(500).json({ success: false, mensaje: "Error al crear carrera" });
    }
});

// --- RUTA 3: LISTAR USUARIOS (CORREGIDA SIN JOIN ROLES) ---
adminRouter.get('/usuarios-lista', async (req, res) => {
    try {
        // Solo unimos con carreras. El rol lo traducimos en el HTML.
        const [filas] = await pool.query(`
            SELECT u.nombre, u.correo, u.rol_id, IFNULL(c.nombre, 'Sin Carrera') as carrera
            FROM usuarios u
            LEFT JOIN carreras c ON u.carrera_id = c.id
        `);
        res.json(filas);
    } catch (error: any) {
        console.error("Error SQL:", error.message);
        res.json([]); // Mandamos array vacío si falla
    }
});

// --- RUTA 4: CREAR USUARIO ---
adminRouter.post('/usuarios', async (req, res) => {
    const { nombre, correo, password, rol_id, carrera_id } = req.body;
    try {
        const query = 'INSERT INTO usuarios (nombre, correo, password, rol_id, carrera_id) VALUES (?, ?, ?, ?, ?)';
        await pool.query(query, [nombre, correo, password, rol_id, carrera_id]);
        res.json({ success: true, mensaje: "¡Usuario guardado correctamente!" });
    } catch (error) {
        res.status(500).json({ success: false, mensaje: "Error al guardar usuario" });
    }
});