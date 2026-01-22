import mysql from 'mysql2/promise'; // Importante usar /promise para async/await
import dotenv from 'dotenv';

dotenv.config();

export const pool = mysql.createPool({
    host: 'localhost',
    user: 'root',      // Tu usuario de MySQL
    password: 'admin1974',      // Tu contraseña de MySQL
    database: 'escuela_prueba',
    waitForConnections: true,
    connectionLimit: 10
});

console.log('✅ Piscina de conexiones configurada');