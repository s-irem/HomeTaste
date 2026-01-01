const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');


const Yemek = sequelize.define('Yemek', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    ad: {
        type: DataTypes.STRING,
        allowNull: false
    },
    fiyat: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false
    },
    resim: {
        type: DataTypes.STRING,
        allowNull: false,
        defaultValue: '/img/default-food.png'
    },
    kategori: {
        type: DataTypes.STRING,
        allowNull: false
    },
    porsiyon: {
        type: DataTypes.STRING,
        allowNull: true
    },
    hazirlanma_suresi: {
        type: DataTypes.STRING,
        allowNull: true
    },
    alerjen_bilgisi: {
        type: DataTypes.STRING,
        allowNull: true
    },
    icerik: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    durum: {
        type: DataTypes.ENUM('aktif', 'pasif'),
        defaultValue: 'aktif'
    },
    satici_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    }
}, {
    tableName: 'yemekler', 
    timestamps: true 
});

module.exports = Yemek;