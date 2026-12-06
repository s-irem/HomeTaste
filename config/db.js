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

const sequelize = new Sequelize('test', '26cBJDLW4jaUcJW.root', 'uLI8VVTuttWMecZh', {
    host: 'gateway01.eu-central-1.prod.aws.tidbcloud.com',
    port: 4000, 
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
