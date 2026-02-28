const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const {User} = require('../models/user.model.js');
require('dotenv').config();

const register = async (req, res) => {
    try {
        const {username, email, password} = req.body;
        const existingUser = await User.findOne({where: {email}});
        if (existingUser) {
            return res.status(400).json({message: 'El usuario ya existe'});
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = await User.create({
            username,
            email,
            password: hashedPassword,
        });
        res.status(201).json({message: 'Usuario registrado exitosamente', user: newUser});
    } catch (error) {
        console.error(error);
        res.status(500).json({message: 'Error en el servidor'});
    }
};
const login = async (req, res) => {
    try {
        const {email, password} = req.body;
        const user = await User.findOne({where: {email}});
        if (!user) {
            return res.status(400).json({message: 'Credenciales inválidas'});
        }   
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return res.status(400).json({message: 'Credenciales inválidas'});
        }
        const token = jwt.sign(
            {id: user.id, email: user.email},
            process.env.JWT_SECRET,
            {expiresIn: '1h'}
        );

        res.json({message: 'Login exitoso', token});
    } catch (error) {
        console.error(error);
        res.status(500).json({message: 'Error en el servidor'});
    }
};
module.exports = {register, login};