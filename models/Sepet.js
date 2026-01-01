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
    }, 
    fiyat: { 
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false
    }
}, {
    tableName: 'basket', 
    timestamps: false  
});

module.exports = Sepet;