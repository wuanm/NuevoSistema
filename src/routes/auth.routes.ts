// 1. Extraemos solo la herramienta de enrutamiento de la librería Express
import { Router } from 'express'; 

// 2. Traemos la conexión a la BD que ya probamos antes
import { pool } from '../config/database.js'; 

// 3. Inicializamos el enrutador. Ahora 'router' tiene el poder de crear rutas.
const router = Router(); 

// 4. Definimos que cuando alguien haga un POST a la ruta '/login'...
router.post('/login', async (req, res) => {
    
    // 5. Desestructuración: sacamos correo y password de lo que envió el usuario (req.body)
    const { correo, password } = req.body;

    try {
        // 6. SQL con JOIN: No solo buscamos al usuario, 
        // le pedimos a la BD que nos traiga el nombre de su ROL desde la otra tabla.
        // Los '?' son por seguridad (evitan que nos hackeen la BD).
        const [filas]: any = await pool.query(
            `SELECT u.nombre, r.nombre as rol 
             FROM usuarios u 
             JOIN roles r ON u.rol_id = r.id 
             WHERE u.correo = ? AND u.password = ?`,
            [correo, password]
        );

        // 7. Si 'filas.length > 0', significa que el usuario existe y su clave es correcta.
        if (filas.length > 0) {
            // Enviamos los datos al Frontend para que sepa a qué página mandarlo
            res.json({ 
                success: true, 
                nombre: filas[0].nombre, 
                rol: filas[0].rol 
            });
        } else {
            // Si la BD regresó una lista vacía, avisamos que falló.
            res.json({ success: false, mensaje: "Credenciales incorrectas" });
        }
    } catch (error) {
        // 8. Si hubo un error de conexión o de código, respondemos error 500 (Server Error)
        res.status(500).json({ success: false });
    }
});

// 9. Exportamos el router para que app.ts pueda usarlo.
export default router;