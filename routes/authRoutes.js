const express = require('express');
const router = express.Router();
const Kullanici = require('../models/Kullanici'); // Modelini dahil ettik

// 1. Şifre Yenileme Sayfasını Görüntüle (GET)
router.get("/sifre-yenile", (req, res) => {
    // Hafta 12: URL'den gelen status bilgisini yakalayıp EJS'ye gönderiyoruz
    res.render("sifre-yenile", { 
        status: req.query.status 
    });
});

// 2. Şifre Güncelleme İşlemi (POST) - Hafta 13 Sequelize Mantığı
router.post("/sifre-guncelle", async (req, res) => {
    const { email, telefon, yeniSifre } = req.body;

    try {
        // Hafta 13: Sequelize .update() kullanımı
        // Hem email hem telefon doğruysa şifreyi güncelle (Güvenlik önlemi)
        const [guncellenenAdet] = await Kullanici.update(
            { sifre: yeniSifre }, // Güncellenecek alan
            { 
                where: { 
                    email: email, 
                    telefon: telefon 
                } 
            }
        );

        if (guncellenenAdet > 0) {
            // Başarılıysa giriş sayfasına yönlendir (Hafta 12 Query String)
            res.redirect("/giris?status=reset_success");
        } else {
            // Kayıt bulunamadıysa hata döndür
            res.redirect("/sifre-yenile?status=error");
        }
    } catch (error) {
        console.error("Güncelleme Hatası:", error);
        res.redirect("/sifre-yenile?status=db_error");
    }
});

module.exports = router;