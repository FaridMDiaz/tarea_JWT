const task = require('../models/task.Model');

const createTask = async (req, res) => {
    try {
        const {title, description} = req.body;
        const newTask = await task.create({title, description});
        res.status(201).json({message: 'Tarea creada exitosamente', task: newTask});
    }
    catch (error) {
        console.error(error);
        res.status(500).json({message: 'Error en el servidor'});
    }
};

const getTasks = async (req, res) => {
    try {
        const tasks = await task.findAll();
        res.json({tasks});
    }
    catch (error) {
        console.error(error);
        res.status(500).json({message: 'Error en el servidor'});
    }
};
const updateTask = async (req, res) => {
    try {
        const {id} = req.params;
        const {title, description} = req.body;
        const taskToUpdate = await task.findByPk(id);
        if (!taskToUpdate) {
            return res.status(404).json({message: 'Tarea no encontrada'});
        }
        taskToUpdate.title = title || taskToUpdate.title;
        taskToUpdate.description = description || taskToUpdate.description;
        await taskToUpdate.save();
        res.json({message: 'Tarea actualizada exitosamente', task: taskToUpdate});
    }
    catch (error) {
        console.error(error);
        res.status(500).json({message: 'Error en el servidor'});
    }
};

const deleteTask = async (req, res) => {
    try {
        const {id} = req.params;
        const taskToDelete = await task.findByPk(id);
        if (!taskToDelete) {
            return res.status(404).json({message: 'Tarea no encontrada'});
        }
        await taskToDelete.destroy();
        res.json({message: 'Tarea eliminada exitosamente'});
    }
    catch (error) {
        console.error(error);
        res.status(500).json({message: 'Error en el servidor'});
    }
};

module.exports = {
    createTask,
    getTasks,
    updateTask,
    deleteTask,
};