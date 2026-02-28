const {dataTypes} = require('sequelize');
const sequelize = require('../config/db.js');

const User = sequelize.define('User', {
    id: {
        type: dataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    name: {
        type: dataTypes.STRING,
        allowNull: false,
    },
    email: {
        type: dataTypes.STRING,
        allowNull: false,
        unique: true,
    },
    password: {
        type: dataTypes.STRING,
        allowNull: false,
    },
}, {
    timestamps: true,
});

module.exports = User;