// const mysql = require('mysql2');

// const baglanti = mysql.createPool({
//     host: '127.0.0.1',
//     user: 'root',
//     password: 'root',
//     database: 'hometaste',
//     port: 3306,
//     waitForConnections: true,
//     connectionLimit: 10,
//     queueLimit: 0
// });

// baglanti.getConnection((hata, aktifBaglanti) => {
//     if (hata) {
//         console.error('Veritabanına bağlanılamadı', hata.message);
//     } else {
//         console.log('Veritabanı bağlantısı başarılı');
//         aktifBaglanti.release();
//     }
// });
const mysql = require('mysql2');

const { Sequelize } = require('sequelize');

const sequelize = new Sequelize('hometaste', 'root', 'root', {
    host: '127.0.0.1',
    dialect: 'mysql',
    logging: false 
});

module.exports = sequelize;