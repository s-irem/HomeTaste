const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Sepet = sequelize.define('Sepet', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    musteri_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    urun_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    adet: {
        type: DataTypes.INTEGER,
        defaultValue: 1
    }
}, {
    tableName: 'basket', // MySQL'deki tablo adın
    timestamps: false
});

module.exports = Sepet;