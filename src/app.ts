import express from 'express';
import { adminRouter } from './routes/usuarios.routes.js'; // Asegúrate que el nombre del archivo sea este

const app = express();
app.use(express.json());
app.use(express.static('public'));

app.use('/api', adminRouter);

app.listen(3000, () => {
    console.log("🚀 Servidor listo en http://localhost:3000");
});