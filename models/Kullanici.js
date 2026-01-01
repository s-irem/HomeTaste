const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Kullanici = sequelize.define('Kullanici', {
    ad_soyad:
    { 
        type: DataTypes.STRING,
        allowNull: false
    },
    email: { 
        type: DataTypes.STRING,
        unique: true,
        allowNull: false
    },
    telefon: { 
        type: DataTypes.STRING
     },
    sifre: {
         type: DataTypes.STRING, 
         allowNull: false 
        },
    rol: {
         type: DataTypes.ENUM('musteri', 'satici'),
          allowNull: false
         }
},
{ tableName: 'users', timestamps: false });

module.exports = Kullanici;