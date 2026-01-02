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
const { Sequelize } = require('sequelize');

const sequelize = new Sequelize('defaultdb', 'avnadmin', 'AVNS_IQrL8FkbfB6FSspW8CH', {
    host: 'mysql-27409e35-hometaste.g.aivencloud.com',
    port: 23064, 
    dialect: 'mysql',
    logging: false,
    dialectOptions: {
        ssl: {
           require: true,
            rejectUnauthorized: false
        }
    }
});

module.exports = sequelize;
