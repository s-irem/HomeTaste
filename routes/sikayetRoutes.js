const express = require('express');
const router = express.Router();
const Kullanici = require('../models/Kullanici'); // Email kontrolü için Kullanici modeli

// Şikayet Formu Gönderimi
router.post("/sikayet-gonder", async function (req, res) {
    const { email, mesaj } = req.body; // Formdan gelen veriler

    try {
        // 1. Detay: ID yerine e-posta ile benzersiz kontrol yapıyoruz
        const user = await Kullanici.findOne({ 
            where: { email: email } 
        });

        if (user) {
            // Kullanıcı bulundu: Başarılı yönlendirme ve Query String kullanımı
            // Hocanın Hafta 12 notundaki gibi değişkenleri URL üzerinden gönderiyoruz
            res.redirect("/sikayet?status=success&userName=" + encodeURIComponent(user.ad_soyad));
        } else {
            // Kullanıcı bulunamadı: Hata durumunu Query String ile bildiriyoruz
            res.redirect("/sikayet?status=error");
        }
    } catch (error) {
        console.error("Veritabanı Hatası:", error);
        res.redirect("/sikayet?status=db_error");
    }
});

module.exports = router;