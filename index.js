const express = require('express');
const app = express();
const sequelize = require('./config/db.js');
require('dotenv').config();
const authRoutes = require('./routes/auth.routes.js');
const taskRoutes = require('./routes/task.routes.js');
app.use(express.json());
app.use('/api/auth', authRoutes);
app.use('/api/tasks', taskRoutes);
app.get('/', (req, res) => {
    res.send('Bienvenido a la API de gestión de tareas');
});
const PORT = process.env.PORT || 3000;
sequelize.sync({alter: true}).then(() => {
    console.log('Conexión a la base de datos establecida');
    app.listen(PORT, () => {
        console.log(`Servidor corriendo en el puerto ${PORT}`);
    });
}).catch(err => {
    console.error('Error al conectar con la base de datos:', err);
});